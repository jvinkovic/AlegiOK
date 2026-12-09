import type { Lang } from './types';

const en = {
  'tab.scan': 'Scan',
  'tab.products': 'My products',
  'tab.alerts': 'Alerts',

  'scan.title': 'Scan a barcode',
  'scan.hint': 'Point the camera at the barcode on the package.',
  'scan.typeLabel': 'Or type the barcode',
  'scan.lookup': 'Check',
  'scan.invalid': 'Enter 6 to 14 digits.',
  'scan.noAlerts': 'No allergens are selected yet, so nothing will be flagged.',
  'scan.pickAlerts': 'Choose allergens',

  'camera.permission': 'Camera access is needed to scan barcodes.',
  'camera.allow': 'Allow camera',
  'camera.denied': 'Camera access is off. Type the barcode instead, or allow the camera in the settings.',
  'camera.unavailable': 'The camera could not start. Type the barcode instead.',
  'camera.close': 'Close camera',

  'report.title': 'Allergen report',
  'report.loading': 'Looking up the product...',
  'report.notFound': 'This product is not in Open Food Facts yet. You can still save it to your list.',
  'report.error': 'Could not reach Open Food Facts. Check your connection and try again.',
  'report.retry': 'Try again',
  'report.contains': 'Contains',
  'report.mayContain': 'May contain',
  'report.labelAllergens': 'Allergens on the label',
  'report.labelTraces': 'Traces on the label',
  'report.none': 'None listed',
  'report.ingredients': 'Ingredients',
  'report.noIngredients': 'No ingredient list available.',
  'report.updated': 'Data last updated {date}',
  'report.viewOnOff': 'Open in Open Food Facts',
  'report.save': 'Save to My products',
  'report.openSaved': 'Open in My products',
  'report.scanAgain': 'Scan another',
  'report.unnamed': 'Unnamed product',

  'verdict.safe': 'Safe',
  'verdict.caution': 'Caution',
  'verdict.avoid': 'Avoid',
  'verdict.safeInfo': 'None of your allergens were found.',
  'verdict.cautionInfo': 'Some of your allergens may be present as traces.',
  'verdict.noDataInfo': 'Not enough data to check this product.',
  'verdict.noAlertsInfo': 'No allergens selected. Choose them in Alerts.',
  'verdict.avoidInfo': 'Contains your allergens.',
  'verdict.notChecked': 'Not checked',

  disclaimer:
    'Based on Open Food Facts data, which can be incomplete or out of date. The app cannot detect cross-contact or undeclared allergens. Always read the label on the package.',

  'products.empty': 'No saved products yet. Scan a product and save it, or add one by hand.',
  'products.add': 'Add product',
  'products.search': 'Search by name or store',
  'products.noMatches': 'No products match your search.',
  'products.recheck': 'Recheck',
  'products.checking': 'Checking...',
  'products.checkedOn': 'Checked {date}',
  'products.notFound': 'Not found in Open Food Facts.',
  'products.recheckError': 'Recheck failed. Check your connection.',

  'form.newTitle': 'New product',
  'form.editTitle': 'Product',
  'form.name': 'Name',
  'form.barcode': 'Barcode',
  'form.scan': 'Scan',
  'form.note': 'Note',
  'form.notePlaceholder': 'Why you like it, taste, size...',
  'form.whereToBuy': 'Where to buy',
  'form.wherePlaceholder': 'Store, market, city...',
  'form.price': 'Price',
  'form.currency': 'Currency',
  'form.save': 'Save',
  'form.delete': 'Delete',
  'form.deleteConfirm': 'Delete this product?',
  'form.nameRequired': 'Name is required.',
  'form.priceInvalid': 'Enter a valid price, for example 2.49.',
  'form.barcodeInvalid': 'A barcode has 6 to 14 digits.',
  'form.openReport': 'Show allergen report',
  'form.missing': 'This product no longer exists.',

  'alerts.allergensTitle': 'Allergens to alert about',
  'alerts.allergensHint':
    'The 14 allergens that food labels in the EU must declare. Open Food Facts tags products with these.',
  'alerts.customTitle': 'Your own ingredients',
  'alerts.customHint':
    'Add anything else to watch for, such as carmine or palm oil. Ingredient lists are searched for the names and synonyms. Type the start of a word to match all its forms, for example "mlijek" matches mlijeko and mlijeka.',
  'alerts.nameEn': 'Name in English',
  'alerts.nameHr': 'Name in Croatian',
  'alerts.terms': 'Synonyms, separated by commas',
  'alerts.add': 'Add ingredient',
  'alerts.update': 'Save changes',
  'alerts.cancelEdit': 'Cancel',
  'alerts.edit': 'Edit',
  'alerts.remove': 'Remove',
  'alerts.removeConfirm': 'Remove this ingredient?',
  'alerts.nameRequired': 'Enter a name in at least one language.',
  'alerts.noCustom': 'No custom ingredients yet.',

  'settings.language': 'Language',
  'settings.privacyTitle': 'Privacy',
  'privacy.title': 'Privacy policy',
  'privacy.updated': 'Last updated {date}',
  'privacy.contact': 'Contact',
  'settings.privacy':
    'Your allergens and products are stored only on this device. Barcodes are sent to Open Food Facts to look up products, and like any website it sees your IP address. AlergiOK has no server and collects no data.',
  'settings.privacyWeb': 'In a web browser, your data is kept only in this browser on this device.',
  'settings.clear': 'Clear my data',
  'settings.clearConfirm': 'Delete all your allergens, ingredients and products from this device?',
  'settings.credit': 'Product data: Open Food Facts, available under the Open Database License (ODbL).',

  'common.cancel': 'Cancel',
  'common.delete': 'Delete',
};

export type StringKey = keyof typeof en;

const hr: Record<StringKey, string> = {
  'tab.scan': 'Skeniraj',
  'tab.products': 'Moji proizvodi',
  'tab.alerts': 'Upozorenja',

  'scan.title': 'Skeniraj barkod',
  'scan.hint': 'Usmjeri kameru prema barkodu na pakiranju.',
  'scan.typeLabel': 'Ili upiši barkod',
  'scan.lookup': 'Provjeri',
  'scan.invalid': 'Upiši 6 do 14 znamenki.',
  'scan.noAlerts': 'Još nema odabranih alergena pa ništa neće biti označeno.',
  'scan.pickAlerts': 'Odaberi alergene',

  'camera.permission': 'Za skeniranje barkodova potreban je pristup kameri.',
  'camera.allow': 'Dopusti kameru',
  'camera.denied': 'Pristup kameri je isključen. Upiši barkod ili dopusti kameru u postavkama.',
  'camera.unavailable': 'Kamera se nije mogla pokrenuti. Upiši barkod.',
  'camera.close': 'Zatvori kameru',

  'report.title': 'Izvještaj o alergenima',
  'report.loading': 'Tražim proizvod...',
  'report.notFound': 'Ovaj proizvod još nije u bazi Open Food Facts. Svejedno ga možeš spremiti na svoj popis.',
  'report.error': 'Nije moguće dohvatiti Open Food Facts. Provjeri vezu i pokušaj ponovno.',
  'report.retry': 'Pokušaj ponovno',
  'report.contains': 'Sadrži',
  'report.mayContain': 'Može sadržavati',
  'report.labelAllergens': 'Alergeni na deklaraciji',
  'report.labelTraces': 'Tragovi na deklaraciji',
  'report.none': 'Nisu navedeni',
  'report.ingredients': 'Sastojci',
  'report.noIngredients': 'Popis sastojaka nije dostupan.',
  'report.updated': 'Podaci zadnji put ažurirani {date}',
  'report.viewOnOff': 'Otvori na Open Food Facts',
  'report.save': 'Spremi u Moje proizvode',
  'report.openSaved': 'Otvori u Mojim proizvodima',
  'report.scanAgain': 'Skeniraj drugi',
  'report.unnamed': 'Proizvod bez naziva',

  'verdict.safe': 'Sigurno',
  'verdict.caution': 'Oprez',
  'verdict.avoid': 'Izbjegavaj',
  'verdict.safeInfo': 'Nijedan od tvojih alergena nije pronađen.',
  'verdict.cautionInfo': 'Neki od tvojih alergena mogu biti prisutni u tragovima.',
  'verdict.noDataInfo': 'Nema dovoljno podataka za provjeru ovog proizvoda.',
  'verdict.noAlertsInfo': 'Nisu odabrani alergeni. Odaberi ih u Upozorenjima.',
  'verdict.avoidInfo': 'Sadrži tvoje alergene.',
  'verdict.notChecked': 'Nije provjereno',

  disclaimer:
    'Temelji se na podacima Open Food Facts koji mogu biti nepotpuni ili zastarjeli. Aplikacija ne može otkriti unakrsnu kontaminaciju ni nedeklarirane alergene. Uvijek pročitaj deklaraciju na pakiranju.',

  'products.empty': 'Još nema spremljenih proizvoda. Skeniraj proizvod i spremi ga ili ga dodaj ručno.',
  'products.add': 'Dodaj proizvod',
  'products.search': 'Traži po nazivu ili trgovini',
  'products.noMatches': 'Nijedan proizvod ne odgovara pretrazi.',
  'products.recheck': 'Provjeri ponovno',
  'products.checking': 'Provjeravam...',
  'products.checkedOn': 'Provjereno {date}',
  'products.notFound': 'Nije pronađen u Open Food Facts.',
  'products.recheckError': 'Provjera nije uspjela. Provjeri vezu.',

  'form.newTitle': 'Novi proizvod',
  'form.editTitle': 'Proizvod',
  'form.name': 'Naziv',
  'form.barcode': 'Barkod',
  'form.scan': 'Skeniraj',
  'form.note': 'Bilješka',
  'form.notePlaceholder': 'Zašto ti se sviđa, okus, veličina...',
  'form.whereToBuy': 'Gdje kupiti',
  'form.wherePlaceholder': 'Trgovina, tržnica, grad...',
  'form.price': 'Cijena',
  'form.currency': 'Valuta',
  'form.save': 'Spremi',
  'form.delete': 'Obriši',
  'form.deleteConfirm': 'Obrisati ovaj proizvod?',
  'form.nameRequired': 'Naziv je obavezan.',
  'form.priceInvalid': 'Upiši ispravnu cijenu, npr. 2,49.',
  'form.barcodeInvalid': 'Barkod ima 6 do 14 znamenki.',
  'form.openReport': 'Prikaži izvještaj o alergenima',
  'form.missing': 'Ovaj proizvod više ne postoji.',

  'alerts.allergensTitle': 'Alergeni za upozorenje',
  'alerts.allergensHint':
    '14 alergena koje deklaracije hrane u EU moraju navesti. Open Food Facts njima označava proizvode.',
  'alerts.customTitle': 'Vlastiti sastojci',
  'alerts.customHint':
    'Dodaj sve ostalo na što želiš paziti, npr. karmin ili palmino ulje. Popis sastojaka pretražuje se po nazivima i sinonimima. Upiši početak riječi da obuhvatiš sve oblike, npr. "mlijek" pronalazi mlijeko i mlijeka.',
  'alerts.nameEn': 'Naziv na engleskom',
  'alerts.nameHr': 'Naziv na hrvatskom',
  'alerts.terms': 'Sinonimi, odvojeni zarezom',
  'alerts.add': 'Dodaj sastojak',
  'alerts.update': 'Spremi promjene',
  'alerts.cancelEdit': 'Odustani',
  'alerts.edit': 'Uredi',
  'alerts.remove': 'Ukloni',
  'alerts.removeConfirm': 'Ukloniti ovaj sastojak?',
  'alerts.nameRequired': 'Upiši naziv na barem jednom jeziku.',
  'alerts.noCustom': 'Još nema vlastitih sastojaka.',

  'settings.language': 'Jezik',
  'settings.privacyTitle': 'Privatnost',
  'privacy.title': 'Pravila privatnosti',
  'privacy.updated': 'Zadnja izmjena {date}',
  'privacy.contact': 'Kontakt',
  'settings.privacy':
    'Tvoji alergeni i proizvodi spremljeni su samo na ovom uređaju. Barkodovi se šalju servisu Open Food Facts radi pretrage proizvoda, koji kao i svaka web stranica vidi tvoju IP adresu. AlergiOK nema poslužitelj i ne prikuplja podatke.',
  'settings.privacyWeb': 'U web pregledniku podaci se čuvaju samo u ovom pregledniku na ovom uređaju.',
  'settings.clear': 'Obriši moje podatke',
  'settings.clearConfirm': 'Obrisati sve tvoje alergene, sastojke i proizvode s ovog uređaja?',
  'settings.credit': 'Podaci o proizvodima: Open Food Facts, dostupni pod licencom Open Database License (ODbL).',

  'common.cancel': 'Odustani',
  'common.delete': 'Obriši',
};

const STRINGS: Record<Lang, Record<StringKey, string>> = { en, hr };

export function translate(lang: Lang, key: StringKey, vars?: Record<string, string>): string {
  let text = STRINGS[lang][key] ?? en[key];
  if (vars) {
    for (const [name, value] of Object.entries(vars)) text = text.replace(`{${name}}`, value);
  }
  return text;
}

const SOUTH_SLAVIC = new Set(['hr', 'bs', 'sr', 'sh', 'cnr']);

/** Croatian for Croatian and closely related system languages, English otherwise. */
export function languageFromLocale(languageCode: string | null | undefined): Lang {
  return languageCode && SOUTH_SLAVIC.has(languageCode.toLowerCase()) ? 'hr' : 'en';
}

export function localeTag(lang: Lang): string {
  return lang === 'hr' ? 'hr-HR' : 'en-GB';
}

// Building Intl formatters is the slow part of formatting, so one per language is kept.
const perLang = <T,>(make: (locale: string) => T) => {
  const cache = new Map<Lang, T>();
  return (lang: Lang): T => {
    let value = cache.get(lang);
    if (!value) cache.set(lang, (value = make(localeTag(lang))));
    return value;
  };
};

const dateFormat = perLang((l) => new Intl.DateTimeFormat(l, { year: 'numeric', month: 'short', day: 'numeric' }));
const priceFormat = perLang((l) => new Intl.NumberFormat(l, { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
export const collator = perLang((l) => new Intl.Collator(l));

export function formatDate(iso: string | number, lang: Lang): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? '' : dateFormat(lang).format(date);
}

/** The currency is free text the user typed, so it is appended as is instead of going through Intl. */
export function formatPrice(price: number, currency: string, lang: Lang): string {
  const amount = priceFormat(lang).format(price);
  return currency ? `${amount} ${currency}` : amount;
}
