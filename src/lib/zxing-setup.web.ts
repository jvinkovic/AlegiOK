// expo-camera uses globalThis.BarcodeDetector when the browser has one and otherwise loads
// barcode-detector, whose WebAssembly file comes from a CDN by default. Installing our own instance,
// configured to load the copy in public/, keeps scanning working without third-party requests.
// It is loaded only when a scanner opens and only in browsers without a native detector.

let pending: Promise<void> | null = null;

// Files in public/ are served from the app root, which is a subpath when experiments.baseUrl is set.
const BASE_URL = (process.env.EXPO_BASE_URL ?? '').replace(/\/+$/, '');

export function barcodeDetectorReady(): boolean {
  return 'BarcodeDetector' in globalThis;
}

export function prepareBarcodeDetector(): Promise<void> {
  if (barcodeDetectorReady()) return Promise.resolve();
  pending ??= import('barcode-detector/pure')
    .then(({ BarcodeDetector, prepareZXingModule }) => {
      prepareZXingModule({
        overrides: {
          locateFile: (path: string, prefix: string) =>
            path.endsWith('.wasm') ? new URL(`${BASE_URL}/${path}`, window.location.origin).href : prefix + path,
        },
      });
      Object.assign(globalThis, { BarcodeDetector });
    })
    .catch((error: unknown) => {
      pending = null;
      throw error;
    });
  return pending;
}
