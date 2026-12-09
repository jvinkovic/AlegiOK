// Native platforms scan with the system barcode scanner. See zxing-setup.web.ts for the browser.

export function barcodeDetectorReady(): boolean {
  return true;
}

export function prepareBarcodeDetector(): Promise<void> {
  return Promise.resolve();
}
