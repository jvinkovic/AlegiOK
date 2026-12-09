# AlergiOK

Allergen barcode scanner for Android, iOS and the web, in English and Croatian.

- **Scan and report.** Scan or type a barcode. The product is looked up in [Open Food Facts](https://world.openfoodfacts.org) and checked against your alerts. The result is **safe**, **caution** (traces only, or not enough data) or **avoid**.
- **Alerts.** Pick from the 14 EU allergens that Open Food Facts tags, and add your own ingredients with English and Croatian names and synonyms.
- **My products.** Keep a list with a note, where to buy and the price. Products with a barcode can be rechecked with one tap.

## Privacy

There is no server, account, analytics or tracking. Everything is stored on the device: AsyncStorage on Android and iOS, `localStorage` in the browser. Android cloud backup is turned off. The only network requests go to Open Food Facts, for the barcode lookup and the product image. On the web, the barcode decoder (`public/zxing_reader.wasm`) is served by the app itself rather than a CDN.