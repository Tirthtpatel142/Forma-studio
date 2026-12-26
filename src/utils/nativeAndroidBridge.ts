// Typed wrapper for FileWorks native Android bridge injected on Capacitor APK MainActivity.
// Gracefully falls back on standard Web/PWA browsers without requiring external plugins.

export interface NativeAndroidBridge {
  triggerHaptic?: (kind: string) => void;
  setStatusBarTheme?: (isDark: boolean) => void;
  saveToDownloads?: (base64Data: string, fileName: string, mimeType: string) => string;
  shareFile?: (base64Data: string, fileName: string, mimeType: string) => string;
  exitApp?: () => void;
}

declare global {
  interface Window {
    FileWorksNative?: NativeAndroidBridge;
    __fileworksHandleBack?: () => 'handled' | 'exit';
  }
}

function getBridge(): NativeAndroidBridge | null {
  if (typeof window === 'undefined') return null;
  return window.FileWorksNative || null;
}

export function isNativeAndroidBridgeAvailable(): boolean {
  return Boolean(getBridge());
}

export function uint8ArrayToBase64(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  const parts: string[] = [];
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    parts.push(String.fromCharCode.apply(null, Array.from(slice)));
  }
  return btoa(parts.join(''));
}

export function triggerNativeHaptic(kind: 'tap' | 'tick' | 'success' | 'warning' = 'tap'): void {
  try {
    const bridge = getBridge();
    if (bridge?.triggerHaptic) {
      bridge.triggerHaptic(kind);
    }
  } catch {
    // No-op on unsupported environments
  }
}

export function syncNativeSystemBars(isDark: boolean): void {
  if (typeof document !== 'undefined') {
    const themeColor = isDark ? '#0B1120' : '#F6F8FB';
    const metas = document.querySelectorAll('meta[name="theme-color"]');
    if (metas.length > 0) {
      metas.forEach((m) => {
        if (!m.getAttribute('media')) {
          m.setAttribute('content', themeColor);
        }
      });
    }
  }
  try {
    const bridge = getBridge();
    if (bridge?.setStatusBarTheme) {
      bridge.setStatusBarTheme(Boolean(isDark));
    }
  } catch {
    // Ignore on web
  }
}

export async function saveBytesNativelyOrDownload(
  fileName: string,
  mimeType: string,
  bytes: Uint8Array
): Promise<{ ok: boolean; savedLocation?: string; mode: 'android-downloads' | 'web-download' }> {
  const bridge = getBridge();
  if (bridge?.saveToDownloads) {
    try {
      const b64 = uint8ArrayToBase64(bytes);
      const rawRes = bridge.saveToDownloads(b64, fileName, mimeType);
      const parsed = JSON.parse(rawRes || '{}') as { ok?: boolean; location?: string };
      if (parsed.ok) {
        triggerNativeHaptic('success');
        return {
          ok: true,
          savedLocation: parsed.location || `Downloads/FileWorks/${fileName}`,
          mode: 'android-downloads',
        };
      }
    } catch {
      // Fall back to standard browser blob download below
    }
  }

  const blob = new Blob([bytes as unknown as BlobPart], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1200);
  return { ok: true, mode: 'web-download' };
}

export async function shareFileNativelyOrWeb(
  fileName: string,
  mimeType: string,
  bytes: Uint8Array,
  shareText: string
): Promise<'native-android' | 'web-files' | 'web-text' | 'unsupported' | 'aborted'> {
  const bridge = getBridge();
  if (bridge?.shareFile) {
    try {
      const b64 = uint8ArrayToBase64(bytes);
      const rawRes = bridge.shareFile(b64, fileName, mimeType);
      const parsed = JSON.parse(rawRes || '{}') as { ok?: boolean };
      if (parsed.ok) {
        triggerNativeHaptic('tap');
        return 'native-android';
      }
    } catch {
      // Fallback to Web Share API
    }
  }

  try {
    const file = new File([bytes as unknown as BlobPart], fileName, { type: mimeType });
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      const canShareFiles =
        typeof navigator.canShare === 'function' ? navigator.canShare({ files: [file] }) : false;
      if (canShareFiles) {
        await navigator.share({
          files: [file],
          title: `FileWorks — ${fileName}`,
          text: shareText,
        });
        return 'web-files';
      }
      await navigator.share({
        title: `FileWorks — ${fileName}`,
        text: shareText,
      });
      return 'web-text';
    }
  } catch (err: any) {
    if (err?.name === 'AbortError') return 'aborted';
  }
  return 'unsupported';
}
