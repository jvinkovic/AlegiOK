import type { Lang } from './types';

export const PRIVACY_UPDATED = '2026-12-09';
export const PRIVACY_CONTACT = 'https://github.com/jvinkovic/AlegiOK/issues';
const OFF_PRIVACY = 'https://world.openfoodfacts.org/privacy';

export interface PolicySection {
  heading: string;
  body: string;
}

/** The privacy policy shown at /privacy. On the web this is the public URL for store listings. */
export const PRIVACY_POLICY: Record<Lang, PolicySection[]> = {
  en: [
    {
      heading: 'Summary',
      body: 'AlergiOK does not collect, store or share your personal data. Everything you enter stays on your device. There are no accounts, analytics, advertising or tracking.',
    },
    {
      heading: 'Data stored on your device',
      body: 'Your selected allergens, your own ingredients, your product list (name, barcode, note, where to buy, price, currency and the last check result) and your language. The app keeps this in its storage on your phone. The web version keeps it in this browser\'s local storage. It never leaves your device and the developer cannot see it. Android cloud backup is turned off for this app.',
    },
    {
      heading: 'Camera',
      body: 'The camera is used only to read barcodes. Images are processed on your device and are never saved or sent anywhere. You can deny camera access and type barcodes instead.',
    },
    {
      heading: 'Open Food Facts',
      body: `To look up a product, the app sends its barcode to Open Food Facts (openfoodfacts.org), a free food database run by a non-profit association in France. Product pictures are loaded from its servers too. Like any website, Open Food Facts receives your IP address with these requests. AlergiOK does not link the barcode to you. Open Food Facts privacy policy: ${OFF_PRIVACY}`,
    },
    {
      heading: 'Website hosting',
      body: 'If you use the web version, the provider that hosts the website may keep standard technical logs, such as IP addresses, to deliver the site and keep it secure. AlergiOK sets no cookies.',
    },
    {
      heading: 'Deleting your data',
      body: 'Use "Clear my data" in the Alerts tab, clear the site data in your browser, or uninstall the app. Each of these removes everything at once.',
    },
    {
      heading: 'Children',
      body: 'AlergiOK collects no data from anyone, including children.',
    },
    {
      heading: 'Changes',
      body: 'If this policy changes, the new version will be published here with a new date.',
    },
  ],
  hr: [
    {
      heading: 'Sažetak',
      body: 'AlergiOK ne prikuplja, ne pohranjuje i ne dijeli tvoje osobne podatke. Sve što uneseš ostaje na tvom uređaju. Nema korisničkih računa, analitike, oglasa ni praćenja.',
    },
    {
      heading: 'Podaci na tvom uređaju',
      body: 'Odabrani alergeni, vlastiti sastojci, popis proizvoda (naziv, barkod, bilješka, gdje kupiti, cijena, valuta i rezultat zadnje provjere) i odabrani jezik. Aplikacija ih čuva u svom spremištu na mobitelu, a web inačica u lokalnom spremištu ovog preglednika. Nikad ne napuštaju tvoj uređaj i autor aplikacije ih ne može vidjeti. Sigurnosna kopija u oblaku na Androidu isključena je za ovu aplikaciju.',
    },
    {
      heading: 'Kamera',
      body: 'Kamera se koristi samo za očitavanje barkodova. Slika se obrađuje na uređaju i nikad se ne sprema niti šalje. Pristup kameri možeš odbiti i barkod upisati ručno.',
    },
    {
      heading: 'Open Food Facts',
      body: `Za pretragu proizvoda aplikacija šalje barkod servisu Open Food Facts (openfoodfacts.org), besplatnoj bazi podataka o hrani koju vodi neprofitna udruga iz Francuske. Slike proizvoda također se učitavaju s njihovih poslužitelja. Kao i svaka web stranica, Open Food Facts uz te zahtjeve vidi tvoju IP adresu. AlergiOK barkod ne povezuje s tobom. Pravila privatnosti Open Food Facts: ${OFF_PRIVACY}`,
    },
    {
      heading: 'Web poslužitelj',
      body: 'Ako koristiš web inačicu, pružatelj usluge koji poslužuje stranicu može voditi uobičajene tehničke zapise, poput IP adresa, radi isporuke i sigurnosti stranice. AlergiOK ne postavlja kolačiće.',
    },
    {
      heading: 'Brisanje podataka',
      body: 'Upotrijebi "Obriši moje podatke" na kartici Upozorenja, obriši podatke stranice u pregledniku ili deinstaliraj aplikaciju. Svaki od tih koraka briše sve odjednom.',
    },
    {
      heading: 'Djeca',
      body: 'AlergiOK ne prikuplja podatke ni od koga, pa tako ni od djece.',
    },
    {
      heading: 'Izmjene',
      body: 'Ako se ova pravila promijene, nova inačica bit će objavljena ovdje s novim datumom.',
    },
  ],
};
