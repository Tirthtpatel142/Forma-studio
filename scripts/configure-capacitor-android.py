#!/usr/bin/env python3
"""Configure generated Capacitor Android project with FileWorks metadata, edge-to-edge insets, native bridge, icons & splash assets."""

import os
import re
import sys
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
ANDROID_DIR = ROOT / "android"
APP_DIR = ANDROID_DIR / "app"
MAIN_DIR = APP_DIR / "src" / "main"
RES_DIR = MAIN_DIR / "res"
ICONS_DIR = ROOT / "public" / "icons"

MANIFEST_PATH = MAIN_DIR / "AndroidManifest.xml"
STRINGS_PATH = RES_DIR / "values" / "strings.xml"
STYLES_PATH = RES_DIR / "values" / "styles.xml"
STYLES_V28_PATH = RES_DIR / "values-v28" / "styles.xml"
BG_COLOR_PATH = RES_DIR / "values" / "ic_launcher_background.xml"
BUILD_GRADLE_PATH = APP_DIR / "build.gradle"
MAIN_ACTIVITY_PATH = MAIN_DIR / "java" / "app" / "fileworks" / "twa" / "MainActivity.java"
PUBLIC_ASSETS_INDEX = MAIN_DIR / "assets" / "public" / "index.html"


MAIN_ACTIVITY_JAVA = r"""package app.fileworks.twa;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.HapticFeedbackConstants;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import androidx.activity.OnBackPressedCallback;
import androidx.core.content.FileProvider;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;

import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

public class MainActivity extends BridgeActivity {
    private volatile int lastTopCssPx = 0;
    private volatile int lastBottomCssPx = 0;
    private volatile int lastLeftCssPx = 0;
    private volatile int lastRightCssPx = 0;
    private volatile boolean currentIsDark = true;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            android.view.WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode =
                android.view.WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        if (Build.VERSION.SDK_INT < 35) {
            getWindow().setStatusBarColor(android.graphics.Color.TRANSPARENT);
            getWindow().setNavigationBarColor(android.graphics.Color.TRANSPARENT);
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            getWindow().setNavigationBarContrastEnforced(false);
            getWindow().setStatusBarContrastEnforced(false);
        }
        applySystemBarAppearance(currentIsDark);

        View contentView = findViewById(android.R.id.content);
        ViewCompat.setOnApplyWindowInsetsListener(contentView, (v, windowInsets) -> {
            Insets sysBars = windowInsets.getInsets(WindowInsetsCompat.Type.systemBars());
            Insets cutout = windowInsets.getInsets(WindowInsetsCompat.Type.displayCutout());
            Insets ime = windowInsets.getInsets(WindowInsetsCompat.Type.ime());

            int topPx = Math.max(sysBars.top, cutout.top);
            int navBottomPx = Math.max(sysBars.bottom, cutout.bottom);
            int leftPx = Math.max(sysBars.left, cutout.left);
            int rightPx = Math.max(sysBars.right, cutout.right);

            float density = Math.max(1.0f, getResources().getDisplayMetrics().density);
            lastTopCssPx = (int) Math.ceil(topPx / density);
            lastBottomCssPx = (int) Math.ceil(navBottomPx / density);
            lastLeftCssPx = (int) Math.ceil(leftPx / density);
            lastRightCssPx = (int) Math.ceil(rightPx / density);

            if (bridge != null && bridge.getWebView() != null) {
                View webParent = (View) bridge.getWebView().getParent();
                if (webParent != null) {
                    int imeExtra = Math.max(0, ime.bottom - navBottomPx);
                    webParent.setPadding(0, 0, 0, imeExtra);
                }
            }

            injectSafeAreaCssVariables();
            return WindowInsetsCompat.CONSUMED;
        });

        if (bridge != null && bridge.getWebView() != null) {
            bridge.getWebView().addJavascriptInterface(new FileWorksNativeBridge(), "FileWorksNative");
            bridge.addWebViewListener(new WebViewListener() {
                @Override
                public void onPageLoaded(WebView webView) {
                    injectSafeAreaCssVariables();
                    applySystemBarAppearance(currentIsDark);
                }
            });
        }

        ViewCompat.requestApplyInsets(contentView);

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView webView = bridge != null ? bridge.getWebView() : null;
                if (webView == null) {
                    moveTaskToBack(true);
                    return;
                }
                webView.evaluateJavascript(
                    "(function(){ return window.__fileworksHandleBack ? window.__fileworksHandleBack() : 'exit'; })();",
                    result -> {
                        if (!"\"handled\"".equals(result)) {
                            runOnUiThread(() -> moveTaskToBack(true));
                        }
                    }
                );
            }
        });
    }

    @Override
    public void onConfigurationChanged(android.content.res.Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        View contentView = findViewById(android.R.id.content);
        if (contentView != null) {
            ViewCompat.requestApplyInsets(contentView);
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        View contentView = findViewById(android.R.id.content);
        if (contentView != null) {
            ViewCompat.requestApplyInsets(contentView);
        }
        injectSafeAreaCssVariables();
    }

    private void applySystemBarAppearance(boolean isDark) {
        currentIsDark = isDark;
        runOnUiThread(() -> {
            WindowInsetsControllerCompat controller =
                WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
            if (controller != null) {
                controller.setAppearanceLightStatusBars(!isDark);
                controller.setAppearanceLightNavigationBars(!isDark);
            }
        });
    }

    private void injectSafeAreaCssVariables() {
        if (bridge == null || bridge.getWebView() == null) return;
        final String js = String.format(
            java.util.Locale.US,
            "try{var r=document.documentElement.style;" +
            "r.setProperty('--android-status-bar-height','%dpx');" +
            "r.setProperty('--android-nav-bar-height','%dpx');" +
            "r.setProperty('--android-inset-left','%dpx');" +
            "r.setProperty('--android-inset-right','%dpx');" +
            "}catch(e){}",
            lastTopCssPx, lastBottomCssPx, lastLeftCssPx, lastRightCssPx
        );
        runOnUiThread(() -> {
            if (bridge != null && bridge.getWebView() != null) {
                bridge.getWebView().evaluateJavascript(js, null);
            }
        });
    }

    private static String sanitizeFileName(String raw) {
        if (raw == null || raw.trim().isEmpty()) return "fileworks_output.bin";
        String cleaned = raw.replaceAll("[\\\\/:*?\"<>|]", "_").trim();
        return cleaned.isEmpty() ? "fileworks_output.bin" : cleaned;
    }

    public class FileWorksNativeBridge {
        @JavascriptInterface
        public void setStatusBarTheme(boolean isDark) {
            applySystemBarAppearance(isDark);
        }

        @JavascriptInterface
        public void triggerHaptic(String kind) {
            runOnUiThread(() -> {
                View target = bridge != null ? bridge.getWebView() : getWindow().getDecorView();
                if (target == null) return;
                int constant = HapticFeedbackConstants.KEYBOARD_TAP;
                if ("success".equals(kind) && Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                    constant = HapticFeedbackConstants.CONFIRM;
                } else if ("tick".equals(kind)) {
                    constant = HapticFeedbackConstants.CLOCK_TICK;
                }
                target.performHapticFeedback(constant, HapticFeedbackConstants.FLAG_IGNORE_VIEW_SETTING);
            });
        }

        @JavascriptInterface
        public void exitApp() {
            runOnUiThread(() -> moveTaskToBack(true));
        }

        @JavascriptInterface
        public String saveToDownloads(String base64Data, String fileName, String mimeType) {
            JSONObject out = new JSONObject();
            try {
                byte[] bytes = Base64.decode(base64Data, Base64.DEFAULT);
                String safeName = sanitizeFileName(fileName);
                String resolvedMime = (mimeType != null && !mimeType.isEmpty())
                    ? mimeType
                    : "application/octet-stream";

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentResolver resolver = getContentResolver();
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                    values.put(MediaStore.Downloads.MIME_TYPE, resolvedMime);
                    values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/FileWorks");
                    values.put(MediaStore.Downloads.IS_PENDING, 1);

                    Uri collection = MediaStore.Downloads.EXTERNAL_CONTENT_URI;
                    Uri itemUri = resolver.insert(collection, values);
                    if (itemUri != null) {
                        try (OutputStream os = resolver.openOutputStream(itemUri)) {
                            if (os != null) {
                                os.write(bytes);
                                os.flush();
                            }
                        }
                        values.clear();
                        values.put(MediaStore.Downloads.IS_PENDING, 0);
                        resolver.update(itemUri, values, null, null);
                        out.put("ok", true);
                        out.put("location", "Downloads/FileWorks/" + safeName);
                        return out.toString();
                    }
                }

                File baseDir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                if (baseDir == null) baseDir = getFilesDir();
                File fwDir = new File(baseDir, "FileWorks");
                if (!fwDir.exists()) fwDir.mkdirs();
                File target = new File(fwDir, safeName);
                try (FileOutputStream fos = new FileOutputStream(target)) {
                    fos.write(bytes);
                    fos.flush();
                }
                out.put("ok", true);
                out.put("location", "Downloads/FileWorks/" + safeName);
                return out.toString();
            } catch (Exception e) {
                try {
                    out.put("ok", false);
                    out.put("error", String.valueOf(e.getMessage()));
                } catch (Exception ignored) {}
                return out.toString();
            }
        }

        @JavascriptInterface
        public String shareFile(String base64Data, String fileName, String mimeType) {
            JSONObject out = new JSONObject();
            try {
                byte[] bytes = Base64.decode(base64Data, Base64.DEFAULT);
                String safeName = sanitizeFileName(fileName);
                String resolvedMime = (mimeType != null && !mimeType.isEmpty())
                    ? mimeType
                    : "*/*";

                File sharedDir = new File(getCacheDir(), "shared");
                if (!sharedDir.exists()) sharedDir.mkdirs();
                File outFile = new File(sharedDir, safeName);
                try (FileOutputStream fos = new FileOutputStream(outFile)) {
                    fos.write(bytes);
                    fos.flush();
                }

                Uri contentUri = FileProvider.getUriForFile(
                    MainActivity.this,
                    getPackageName() + ".fileprovider",
                    outFile
                );

                Intent shareIntent = new Intent(Intent.ACTION_SEND);
                shareIntent.setType(resolvedMime);
                shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
                shareIntent.putExtra(Intent.EXTRA_SUBJECT, "FileWorks — " + safeName);
                shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);

                Intent chooser = Intent.createChooser(shareIntent, "Share via FileWorks");
                runOnUiThread(() -> startActivity(chooser));
                out.put("ok", true);
                return out.toString();
            } catch (Exception e) {
                try {
                    out.put("ok", false);
                    out.put("error", String.valueOf(e.getMessage()));
                } catch (Exception ignored) {}
                return out.toString();
            }
        }
    }
}
"""


def patch_manifest() -> None:
    text = MANIFEST_PATH.read_text(encoding="utf-8")
    if 'android:hardwareAccelerated="true"' not in text:
        text = text.replace(
            "<application",
            '<application\n        android:hardwareAccelerated="true"',
            1,
        )
    if 'android:exported="true"' not in text:
        text = text.replace(
            "<activity",
            '<activity\n            android:exported="true"',
            1,
        )
    if 'android:windowSoftInputMode="adjustResize"' not in text:
        text = text.replace(
            "<activity",
            '<activity\n            android:windowSoftInputMode="adjustResize"',
            1,
        )
    MANIFEST_PATH.write_text(text, encoding="utf-8")


def patch_strings() -> None:
    xml = (
        "<?xml version='1.0' encoding='utf-8'?>\n"
        "<resources>\n"
        '    <string name="app_name">FileWorks</string>\n'
        '    <string name="title_activity_main">FileWorks</string>\n'
        '    <string name="package_name">app.fileworks.twa</string>\n'
        '    <string name="custom_url_scheme">app.fileworks.twa</string>\n'
        "</resources>\n"
    )
    STRINGS_PATH.write_text(xml, encoding="utf-8")


def patch_styles_and_main_activity() -> None:
    styles_xml = (
        '<?xml version="1.0" encoding="utf-8"?>\n'
        "<resources>\n"
        '    <style name="AppTheme" parent="Theme.AppCompat.Light.DarkActionBar">\n'
        '        <item name="colorPrimary">@color/colorPrimary</item>\n'
        '        <item name="colorPrimaryDark">@color/colorPrimaryDark</item>\n'
        '        <item name="colorAccent">@color/colorAccent</item>\n'
        "    </style>\n"
        "\n"
        '    <style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">\n'
        '        <item name="windowActionBar">false</item>\n'
        '        <item name="windowNoTitle">true</item>\n'
        '        <item name="android:background">@null</item>\n'
        '        <item name="android:statusBarColor">@android:color/transparent</item>\n'
        '        <item name="android:navigationBarColor">@android:color/transparent</item>\n'
        "    </style>\n"
        "\n"
        '    <style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">\n'
        '        <item name="android:background">@drawable/splash</item>\n'
        '        <item name="android:statusBarColor">@android:color/transparent</item>\n'
        '        <item name="android:navigationBarColor">@android:color/transparent</item>\n'
        "    </style>\n"
        "</resources>\n"
    )
    STYLES_PATH.write_text(styles_xml, encoding="utf-8")

    styles_v28_xml = (
        '<?xml version="1.0" encoding="utf-8"?>\n'
        "<resources>\n"
        '    <style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">\n'
        '        <item name="windowActionBar">false</item>\n'
        '        <item name="windowNoTitle">true</item>\n'
        '        <item name="android:background">@null</item>\n'
        '        <item name="android:statusBarColor">@android:color/transparent</item>\n'
        '        <item name="android:navigationBarColor">@android:color/transparent</item>\n'
        '        <item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>\n'
        "    </style>\n"
        "\n"
        '    <style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">\n'
        '        <item name="android:background">@drawable/splash</item>\n'
        '        <item name="android:statusBarColor">@android:color/transparent</item>\n'
        '        <item name="android:navigationBarColor">@android:color/transparent</item>\n'
        '        <item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>\n'
        "    </style>\n"
        "</resources>\n"
    )
    STYLES_V28_PATH.parent.mkdir(parents=True, exist_ok=True)
    STYLES_V28_PATH.write_text(styles_v28_xml, encoding="utf-8")

    MAIN_ACTIVITY_PATH.parent.mkdir(parents=True, exist_ok=True)
    MAIN_ACTIVITY_PATH.write_text(MAIN_ACTIVITY_JAVA, encoding="utf-8")


def patch_gradle() -> None:
    run_number = int(os.environ.get("GITHUB_RUN_NUMBER", "1") or "1")
    version_code = max(10, run_number + 10)
    version_name = f"4.0.{run_number}"

    gradle = BUILD_GRADLE_PATH.read_text(encoding="utf-8")
    gradle = re.sub(r"versionCode\s+\d+", f"versionCode {version_code}", gradle, count=1)
    gradle = re.sub(r'versionName\s+"[^"]+"', f'versionName "{version_name}"', gradle, count=1)
    BUILD_GRADLE_PATH.write_text(gradle, encoding="utf-8")


def generate_round_icon(src_img: Image.Image, size: int) -> Image.Image:
    resized = src_img.resize((size, size), Image.Resampling.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((0, 0, size - 1, size - 1), fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(resized, (0, 0), mask)
    return out


def generate_foreground(src_img: Image.Image, canvas_size: int) -> Image.Image:
    inner_size = max(16, int(round(canvas_size * 0.64)))
    fg = Image.new("RGBA", (canvas_size, canvas_size), (0, 0, 0, 0))
    icon = src_img.resize((inner_size, inner_size), Image.Resampling.LANCZOS)
    offset = ((canvas_size - inner_size) // 2, (canvas_size - inner_size) // 2)
    fg.paste(icon, offset, icon)
    return fg


def generate_icons_and_splash() -> None:
    icon_512 = Image.open(ICONS_DIR / "icon-512.png").convert("RGBA")
    maskable_path = ICONS_DIR / "icon-maskable-512.png"
    maskable_512 = (
        Image.open(maskable_path).convert("RGBA") if maskable_path.exists() else icon_512
    )

    BG_COLOR_PATH.write_text(
        '<?xml version="1.0" encoding="utf-8"?>\n'
        "<resources>\n"
        '    <color name="ic_launcher_background">#070B14</color>\n'
        "</resources>\n",
        encoding="utf-8",
    )

    for stale_rel in [
        "drawable/ic_launcher_background.xml",
        "drawable-v24/ic_launcher_foreground.xml",
    ]:
        p = RES_DIR / stale_rel
        if p.exists():
            p.unlink()

    densities = {
        "mipmap-mdpi": (48, 108),
        "mipmap-hdpi": (72, 162),
        "mipmap-xhdpi": (96, 216),
        "mipmap-xxhdpi": (144, 324),
        "mipmap-xxxhdpi": (192, 432),
    }

    for folder, (legacy_px, fg_px) in densities.items():
        d = RES_DIR / folder
        d.mkdir(parents=True, exist_ok=True)
        legacy = icon_512.resize((legacy_px, legacy_px), Image.Resampling.LANCZOS)
        legacy.save(d / "ic_launcher.png", "PNG")
        generate_round_icon(icon_512, legacy_px).save(d / "ic_launcher_round.png", "PNG")
        generate_foreground(maskable_512, fg_px).save(d / "ic_launcher_foreground.png", "PNG")

    splash_bg = (7, 11, 20, 255)
    for splash_path in sorted(RES_DIR.glob("drawable*/splash.png")):
        with Image.open(splash_path) as existing:
            w, h = existing.size
        canvas = Image.new("RGBA", (w, h), splash_bg)
        emblem_dim = max(64, int(min(w, h) * 0.24))
        emblem = icon_512.resize((emblem_dim, emblem_dim), Image.Resampling.LANCZOS)
        canvas.paste(emblem, ((w - emblem_dim) // 2, (h - emblem_dim) // 2), emblem)
        canvas.convert("RGB").save(splash_path, "PNG")


def verify_output() -> None:
    if not PUBLIC_ASSETS_INDEX.is_file():
        raise RuntimeError(f"Offline bundle missing: {PUBLIC_ASSETS_INDEX}")
    svgs = list(RES_DIR.rglob("*.svg"))
    if svgs:
        raise RuntimeError(f"Disallowed SVG files found in res/: {svgs}")
    manifest_text = MANIFEST_PATH.read_text(encoding="utf-8")
    assert 'android:exported="true"' in manifest_text, "Launcher activity must have android:exported=true"
    assert 'android:hardwareAccelerated="true"' in manifest_text, "Hardware acceleration missing"
    assert MAIN_ACTIVITY_PATH.is_file(), "MainActivity.java missing"
    ma_text = MAIN_ACTIVITY_PATH.read_text(encoding="utf-8")
    assert "setOnApplyWindowInsetsListener" in ma_text, "WindowInsets listener missing"
    assert "--android-status-bar-height" in ma_text, "Status bar CSS var injector missing"
    assert "FileWorksNativeBridge" in ma_text, "FileWorksNative bridge missing"
    assert STYLES_V28_PATH.is_file(), "styles-v28.xml cutout mode missing"
    png_count = len(list(RES_DIR.rglob("ic_launcher*.png")))
    assert png_count >= 15, f"Expected 15+ launcher PNGs, found {png_count}"
    print(f"Configured Capacitor Android cleanly: {png_count} PNG launcher assets, edge-to-edge MainActivity & offline bundle verified.")


def main() -> int:
    if not ANDROID_DIR.is_dir():
        print("ERROR: android/ directory not found. Run `npx cap add android` first.", file=sys.stderr)
        return 1
    patch_manifest()
    patch_strings()
    patch_styles_and_main_activity()
    patch_gradle()
    generate_icons_and_splash()
    verify_output()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
