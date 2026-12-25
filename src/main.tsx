import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { detectCapacitorNative } from './utils/platformRuntime';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator && !detectCapacitorNative()) {
  window.addEventListener('load', () => {
    const emitUpdateAvailable = (waitingWorker: ServiceWorker) => {
      window.dispatchEvent(
        new CustomEvent('forma-sw-update-available', { detail: { waitingWorker } })
      );
    };

    navigator.serviceWorker
      .register('./sw.js')
      .then((registration) => {
        if (registration.waiting) {
          emitUpdateAvailable(registration.waiting);
        }
        registration.addEventListener('updatefound', () => {
          const installing = registration.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed' && navigator.serviceWorker.controller) {
              emitUpdateAvailable(installing);
            }
          });
        });
        registration.update().catch(() => {});
      })
      .catch(() => {
        // Non-fatal in non-HTTPS or sandboxed preview contexts
      });
  });
}

createRoot(document.getElementById('root')!).render(<App />);
