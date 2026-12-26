import { useState, useEffect, useCallback } from 'react';

export type StudioPlatformMode = 'apk' | 'twa' | 'pwa' | 'web';
export type ThemeMode = 'light' | 'dark' | 'system';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

const TWA_SESSION_KEY = 'forma_twa_context_v1';
const AUTH_SYNC_CHANNEL = 'forma_studio_auth_sync_v1';
const AUTH_SYNC_STORAGE_KEY = 'forma_studio_auth_pulse_v1';

export const CANONICAL_WEB_URL = 'https://tirthtpatel142.github.io/Forma-studio/';
export const ANDROID_APK_DOWNLOAD_URL =
  'https://github.com/Tirthtpatel142/Forma-studio/releases/latest/download/forma-studio.apk';
export const GITHUB_RELEASES_PAGE_URL =
  'https://github.com/Tirthtpatel142/Forma-studio/releases';
export const GITHUB_APK_WORKFLOW_URL =
  'https://github.com/Tirthtpatel142/Forma-studio/actions/workflows/build-apk.yml';

export interface ApkReleaseResolution {
  available: boolean;
  downloadUrl: string;
  versionTag?: string;
  sizeBytes?: number;
  fallbackPageUrl: string;
  workflowUrl: string;
  message: string;
}

export function detectCapacitorNative(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const cap = (
      window as unknown as {
        Capacitor?: { isNativePlatform?: () => boolean; getPlatform?: () => string };
      }
    ).Capacitor;
    if (cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform()) {
      return true;
    }
    if (typeof window.location !== 'undefined' && window.location.protocol === 'capacitor:') {
      return true;
    }
  } catch {
    // ignore Capacitor detection errors
  }
  return false;
}

export function formatExecutionBadge(mode: string, isNativeApk: boolean): string {
  if (!isNativeApk) return mode;
  return mode
    .replace('Client-Side (Browser)', 'On-Device · Offline')
    .replace('Client-Side (Web Crypto)', 'On-Device · Offline (Web Crypto)')
    .replace('Client-Side', 'On-Device · Offline');
}

export function detectPlatformMode(): StudioPlatformMode {
  if (typeof window === 'undefined') return 'web';

  if (detectCapacitorNative()) {
    return 'apk';
  }

  let isStandalone = false;
  try {
    const isStandaloneMedia = window.matchMedia?.('(display-mode: standalone)')?.matches;
    const isNavigatorStandalone = Boolean((window.navigator as { standalone?: boolean }).standalone);
    isStandalone = Boolean(isStandaloneMedia || isNavigatorStandalone);
  } catch {
    // ignore matchMedia errors
  }

  try {
    const params = new URLSearchParams(window.location.search);
    const source = params.get('source');
    if (source === 'twa') {
      try {
        window.sessionStorage?.setItem(TWA_SESSION_KEY, '1');
      } catch {
        // ignore sessionStorage failure
      }
      return 'twa';
    }
    if (source === 'web') {
      try {
        window.sessionStorage?.removeItem(TWA_SESSION_KEY);
      } catch {
        // ignore
      }
    }
    if (typeof document !== 'undefined' && document.referrer.startsWith('android-app://')) {
      try {
        window.sessionStorage?.setItem(TWA_SESSION_KEY, '1');
      } catch {
        // ignore
      }
      return 'twa';
    }
    if (isStandalone && window.sessionStorage?.getItem(TWA_SESSION_KEY) === '1') {
      return 'twa';
    }
    if (!isStandalone) {
      try {
        window.sessionStorage?.removeItem(TWA_SESSION_KEY);
      } catch {
        // ignore
      }
    }
    if (isStandalone || params.get('source') === 'pwa') {
      return 'pwa';
    }
  } catch {
    // ignore URL parsing issues
  }

  return 'web';
}

export function getCanonicalBrowserLoginUrl(): string {
  if (typeof window === 'undefined') return CANONICAL_WEB_URL;
  try {
    const u = new URL(window.location.href);
    u.searchParams.delete('source');
    u.searchParams.set('twa_login', '1');
    return u.toString();
  } catch {
    return CANONICAL_WEB_URL;
  }
}

export function detectIosSafari(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /iPad|iPhone|iPod/.test(ua) || (ua.includes('Mac') && 'ontouchend' in document);
}

export function broadcastAuthStateSync(uid: string | null): void {
  if (typeof window === 'undefined') return;
  const payload = { uid: uid || null, ts: Date.now() };
  try {
    if ('BroadcastChannel' in window) {
      const ch = new BroadcastChannel(AUTH_SYNC_CHANNEL);
      ch.postMessage(payload);
      ch.close();
    }
  } catch {
    // ignore BroadcastChannel errors
  }
  try {
    window.localStorage?.setItem(AUTH_SYNC_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage quota errors
  }
}

export function subscribeAuthStateSync(onPulse: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  let ch: BroadcastChannel | null = null;
  try {
    if ('BroadcastChannel' in window) {
      ch = new BroadcastChannel(AUTH_SYNC_CHANNEL);
      ch.onmessage = () => onPulse();
    }
  } catch {
    ch = null;
  }

  const onStorage = (e: StorageEvent) => {
    if (
      e.key === AUTH_SYNC_STORAGE_KEY ||
      e.key === 'forma_studio_active_session_v1'
    ) {
      onPulse();
    }
  };
  const onFocusOrVisibility = () => {
    if (document.visibilityState === 'visible') {
      onPulse();
    }
  };

  window.addEventListener('storage', onStorage);
  window.addEventListener('focus', onFocusOrVisibility);
  document.addEventListener('visibilitychange', onFocusOrVisibility);

  return () => {
    ch?.close();
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('focus', onFocusOrVisibility);
    document.removeEventListener('visibilitychange', onFocusOrVisibility);
  };
}

export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [platformMode, setPlatformMode] = useState<StudioPlatformMode>(() => detectPlatformMode());
  const [isIos, setIsIos] = useState<boolean>(false);

  useEffect(() => {
    setIsIos(detectIosSafari());
    setPlatformMode(detectPlatformMode());

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setDeferredPrompt(null);
      const current = detectPlatformMode();
      setPlatformMode(current === 'apk' || current === 'twa' ? current : 'pwa');
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const triggerInstall = useCallback(async (): Promise<'accepted' | 'dismissed' | 'manual-ios' | 'unavailable'> => {
    if (platformMode === 'apk' || platformMode === 'pwa' || platformMode === 'twa') {
      return 'unavailable';
    }
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setDeferredPrompt(null);
        return 'accepted';
      }
      return 'dismissed';
    }
    if (isIos) {
      return 'manual-ios';
    }
    return 'unavailable';
  }, [deferredPrompt, isIos, platformMode]);

  return {
    platformMode,
    isApk: platformMode === 'apk',
    isTwa: platformMode === 'twa',
    isPwaInstalled: platformMode === 'apk' || platformMode === 'pwa' || platformMode === 'twa',
    canPromptNativeInstall: Boolean(deferredPrompt),
    isIos,
    triggerInstall,
  };
}

export async function resolveLatestAndroidApkRelease(): Promise<ApkReleaseResolution> {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeout = controller ? window.setTimeout(() => controller.abort(), 3800) : null;
  try {
    const resp = await fetch(
      'https://api.github.com/repos/Tirthtpatel142/Forma-studio/releases/latest',
      {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller?.signal,
      }
    );
    if (timeout) window.clearTimeout(timeout);

    if (!resp.ok) {
      return {
        available: false,
        downloadUrl: ANDROID_APK_DOWNLOAD_URL,
        fallbackPageUrl: GITHUB_RELEASES_PAGE_URL,
        workflowUrl: GITHUB_APK_WORKFLOW_URL,
        message:
          resp.status === 404
            ? 'No published Android APK release exists on GitHub yet. Push to main or trigger the Build APK workflow once to publish forma-studio.apk.'
            : `GitHub Releases returned HTTP ${resp.status}. You can check Releases or build status directly below.`,
      };
    }

    const data = await resp.json();
    const assets = Array.isArray(data?.assets) ? data.assets : [];
    const preferredApk =
      assets.find((a: { name?: string }) => a?.name === 'forma-studio.apk') ||
      assets.find((a: { name?: string }) => String(a?.name || '').endsWith('.apk'));

    if (!preferredApk?.browser_download_url) {
      return {
        available: false,
        downloadUrl: ANDROID_APK_DOWNLOAD_URL,
        versionTag: data?.tag_name,
        fallbackPageUrl: GITHUB_RELEASES_PAGE_URL,
        workflowUrl: GITHUB_APK_WORKFLOW_URL,
        message:
          'A GitHub Release was found, but the .apk binary asset has not finished uploading yet. Check GitHub Releases or Actions below.',
      };
    }

    return {
      available: true,
      downloadUrl: String(preferredApk.browser_download_url),
      versionTag: String(data?.tag_name || 'latest'),
      sizeBytes: Number(preferredApk.size || 0),
      fallbackPageUrl: GITHUB_RELEASES_PAGE_URL,
      workflowUrl: GITHUB_APK_WORKFLOW_URL,
      message: `Verified release ${data?.tag_name || 'latest'} (${preferredApk.name}) ready to download.`,
    };
  } catch {
    if (timeout) window.clearTimeout(timeout);
    return {
      available: false,
      downloadUrl: ANDROID_APK_DOWNLOAD_URL,
      fallbackPageUrl: GITHUB_RELEASES_PAGE_URL,
      workflowUrl: GITHUB_APK_WORKFLOW_URL,
      message:
        'Unable to reach GitHub Releases from this network/sandbox right now. Use the direct links below or push main to publish the initial APK release.',
    };
  }
}

