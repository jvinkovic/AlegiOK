# AlergiOK

Allergen barcode scanner for Android, iOS and the web, in English and Croatian.

- **Scan and report.** Scan or type a barcode. The product is looked up in [Open Food Facts](https://world.openfoodfacts.org) and checked against your alerts. The result is **safe**, **caution** (traces only, or not enough data) or **avoid**.
- **Alerts.** Pick from the 14 EU allergens that Open Food Facts tags, and add your own ingredients with English and Croatian names and synonyms.
- **My products.** Keep a list with a note, where to buy and the price. Products with a barcode can be rechecked with one tap.

## Privacy

There is no server, account, analytics or tracking. Everything is stored on the device: AsyncStorage on Android and iOS, `localStorage` in the browser. Android cloud backup is turned off. The only network requests go to Open Food Facts, for the barcode lookup and the product image. On the web, the barcode decoder (`public/zxing_reader.wasm`) is served by the app itself rather than a CDN.
The privacy policy is part of the app at `/privacy`. On the web build that is a public URL, which Google Play asks for.

## Publishing

Builds run in the cloud with EAS, so no Android Studio is needed. You need a free [Expo account](https://expo.dev/signup) and, for the store, a [Google Play developer account](https://play.google.com/console).

One-time setup:

```bash
npx eas-cli@latest login
npx eas-cli@latest init      # links the project and writes extra.eas.projectId into app.json
```

### Web

```bash
npm run build:web            # static site in dist/
npm run deploy:web           # optional: build and publish to EAS Hosting
```

`dist/` works on any static host that serves it from the domain root. The app is a single-page app, so unknown paths must return `index.html`. `public/_redirects` does that on Netlify and Cloudflare Pages. On Netlify, `netlify.toml` also sets the build command, the `dist` folder and Node 24, so connecting the GitHub repo is enough. Hosting under a subpath needs `experiments.baseUrl` in `app.json`. The camera needs HTTPS.

### Android

```bash
npm run build:android:preview   # APK to install directly on a phone for testing
npm run build:android           # signed app bundle (.aab) for Google Play
npm run submit:android          # upload the latest bundle to the internal testing track
```

EAS creates and stores the signing key on the first build and raises `versionCode` on every production build. Raise `version` in `app.json` for each public release. The first upload to Google Play must be done by hand in Play Console. After that `submit:android` works with a Google service account key. See [store/README.md](store/README.md) for the listing text, graphics and the Data safety answers.
