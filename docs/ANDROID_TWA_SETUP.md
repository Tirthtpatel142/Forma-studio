# Forma Studio — Android APK (True TWA) & PWA Deployment Guide

Forma Studio runs 100% client-side (on-device PDF, Image, Data/Art & Calculator engines) and ships both as an **Installable PWA** and as a **True Trusted Web Activity (TWA) Android APK** backed by Chrome's shared session.

---

## 1. Why True TWA (Not WebView)?
- **Shared Chrome Login & Full User Profile:** Chrome manages authentication, IndexedDB (`FormaStudioUserDB_v1`), `localStorage` presets, and Firebase sessions. Signing in on the Forma Studio website in Chrome automatically logs you into the Android APK with your exact profile avatar (`photoURL`), name, email, pinned favorites, recent tools, saved presets, and workspace history.
- **Browser-First Login Gate inside the APK:** If the APK launches (`?source=twa` or `android-app://`) before Chrome is signed in, Forma Studio presents the **Login via Website Browser** gate. Tapping it opens the website login flow in Chrome; as soon as sign-in finishes there, returning to the APK automatically unlocks via Firebase `onAuthStateChanged` + `visibilitychange` + `storage` / `BroadcastChannel` sync.
- **Always Up To Date:** Because the TWA renders the live deployed Forma Studio site (`https://tirthtpatel142.github.io/Forma-studio/`) backed by `public/sw.js` for fast offline launch, every website update lands in installed APKs automatically, while `.github/workflows/build-apk.yml` continuously publishes `forma-studio.apk` to GitHub Releases (`latest`).

---

## 2. Signing, SHA-256 Fingerprint & `assetlinks.json` Setup (Removes Chrome URL Bar)

To make Android verify ownership of `https://tirthtpatel142.github.io/Forma-studio/` and hide the Custom Tab URL bar cleanly:

### Step A — Generate or Use Your Release Keystore
```bash
keytool -genkey -v \
  -keystore android.keystore \
  -alias forma-studio \
  -keyalg RSA -keysize 2048 -validity 10000
```

Extract its uppercase **SHA-256** fingerprint:
```bash
keytool -list -v -keystore android.keystore -alias forma-studio | grep SHA256
```
Example format:
`AB:CD:12:34:...` (32 colon-separated hex pairs)

### Step B — Update `public/.well-known/assetlinks.json`
Replace `REPLACE_WITH_YOUR_RELEASE_OR_DEBUG_SIGNING_SHA256_FINGERPRINT` in `public/.well-known/assetlinks.json` with your exact SHA-256 fingerprint (keep `"package_name": "studio.forma.app"`). You may list multiple fingerprints (e.g., both upload key and Play App Signing / debug key) in `sha256_cert_fingerprints`.

After pushing to `main`, verify live reachability:
```bash
curl -I https://tirthtpatel142.github.io/Forma-studio/.well-known/assetlinks.json
# Also recommended at domain root if using a custom domain:
# https://YOUR_DOMAIN/.well-known/assetlinks.json
```

> **GitHub Pages Note:** If hosting on `tirthtpatel142.github.io/Forma-studio/`, Android TWA Digital Asset Links checks `https://tirthtpatel142.github.io/.well-known/assetlinks.json` at the origin root! Keep a copy of `assetlinks.json` in `https://tirthtpatel142.github.io/.well-known/assetlinks.json` (in your `Tirthtpatel142.github.io` user Pages repo) AS WELL AS `public/.well-known/assetlinks.json` in this repository so Digital Asset Links verification passes cleanly at domain root!

### Step C — Add Signing Secrets to GitHub Repository (for Automated Release APKs)
In **GitHub Repo -> Settings -> Secrets and variables -> Actions**, add:
- `ANDROID_KEYSTORE_BASE64`: `base64 -w 0 android.keystore`
- `ANDROID_KEY_ALIAS`: `forma-studio`
- `ANDROID_KEYSTORE_PASSWORD`: `<keystore password>`
- `ANDROID_KEY_PASSWORD`: `<key password>`

*(If secrets are omitted, `.github/workflows/android-apk.yml` automatically falls back to generating an ephemeral keystore, builds & signs `forma-studio-latest.apk`, prints its SHA-256 in workflow logs, and uploads it to GitHub Releases `latest-apk`.)*

---

## 3. Firebase Authorized Domains Setup (Critical for Google Sign-In)
In **Firebase Console -> Authentication -> Settings -> Authorized domains**, confirm these domains are listed:
1. `tirthtpatel142.github.io` (GitHub Pages host used by Web, PWA, and TWA APK)
2. `localhost` (local development & Vite preview)
3. Any custom domain you attach in the future

Because TWA runs directly in Chrome using the web domain `tirthtpatel142.github.io`, you do **not** need a separate native Android OAuth client ID—Google Sign-In uses the authorized web domain directly via Chrome's shared session!

---

## 4. `server.ts` Note (Static Hosting & Standalone APK)
GitHub Pages and standalone APKs are static client bundles and cannot run the Express backend (`server.ts`). Forma Studio automatically runs all core PDF, Image, Data Art, Calculator, and Pipeline engines in on-device Web Workers / Canvas APIs, and all optional `/api/*` helpers (`/api/v1/currency-rates`, `/api/ai/ocr`, `/api/ai/auto-redact`, `/api/ai/auto-rename`, `/api/pdf/fetch-url`) gracefully fall back locally without throwing runtime errors.
