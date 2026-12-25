#!/usr/bin/env python3
"""Configure generated Capacitor Android project with FileWorks metadata, manifest flags, icons & splash assets."""

import os
import re
import shutil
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
BG_COLOR_PATH = RES_DIR / "values" / "ic_launcher_background.xml"
BUILD_GRADLE_PATH = APP_DIR / "build.gradle"
PUBLIC_ASSETS_INDEX = MAIN_DIR / "assets" / "public" / "index.html"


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
    # Adaptive icon safe zone: center 66% inside 108dp canvas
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

    # Remove unused default template vector drawables that could confuse icon lookup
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

    # Replace Capacitor default splash screens cleanly with FileWorks dark backdrop + emblem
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
    png_count = len(list(RES_DIR.rglob("ic_launcher*.png")))
    assert png_count >= 15, f"Expected 15+ launcher PNGs, found {png_count}"
    print(f"Configured Capacitor Android cleanly: {png_count} PNG launcher assets, manifest & offline bundle verified.")


def main() -> int:
    if not ANDROID_DIR.is_dir():
        print("ERROR: android/ directory not found. Run `npx cap add android` first.", file=sys.stderr)
        return 1
    patch_manifest()
    patch_strings()
    patch_gradle()
    generate_icons_and_splash()
    verify_output()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
