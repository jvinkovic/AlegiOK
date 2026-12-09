// Browsers without a native BarcodeDetector decode barcodes with the zxing WebAssembly module.
// Its default loader fetches the .wasm file from the jsDelivr CDN, which would send every visitor's
// IP address to a third party. Serving our own copy from public/ keeps the web app self-contained.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'node_modules', 'zxing-wasm', 'dist', 'reader', 'zxing_reader.wasm');
const target = join(root, 'public', 'zxing_reader.wasm');

if (!existsSync(source)) {
  console.warn('zxing_reader.wasm not found, web barcode scanning will need a browser with BarcodeDetector.');
  process.exit(0);
}
mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
