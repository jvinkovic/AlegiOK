export type Lang = 'en' | 'hr';

export type Verdict = 'safe' | 'caution' | 'avoid';

export type Localized = Record<Lang, string>;

export interface AllergenDef {
  id: string;
  offTag: string;
  name: Localized;
  /** Normalized prefixes, matched at the start of a word. Multi-word entries match consecutive words. */
  stems: string[];
  /** Normalized words that must match exactly, for short words that would over-match as prefixes. */
  words: string[];
  /** Normalized prefix phrases that look like this allergen but are not, such as "cocoa butter" for milk. */
  exclude: string[];
}

export interface CustomAlert {
  id: string;
  nameEn: string;
  nameHr: string;
  terms: string[];
}

export interface Hit {
  source: 'allergen' | 'custom';
  id: string;
  name: Localized;
  trace: boolean;
}

export interface CheckResult {
  verdict: Verdict;
  hits: Hit[];
  /** No ingredient list, so only the label tags could be checked. */
  noData: boolean;
  /** Nothing was selected in Alerts, so the product could not be judged. */
  noAlerts: boolean;
  checkedAt: string;
}

export interface OffProduct {
  barcode: string;
  name: string;
  brands: string;
  ingredients: { hr: string; en: string; other: string };
  allergenTags: string[];
  traceTags: string[];
  imageUrl: string;
  lastModified: number | null;
}

export interface SavedProduct {
  id: string;
  name: string;
  barcode: string;
  note: string;
  whereToBuy: string;
  price: number | null;
  /** Free text, whatever the user typed (EUR, HUF, KM...). */
  currency: string;
  lastCheck: CheckResult | null;
  createdAt: string;
  updatedAt: string;
}

export interface Settings {
  language: Lang;
  enabledAllergens: string[];
}

export interface AppData {
  version: 1;
  settings: Settings;
  customAlerts: CustomAlert[];
  products: SavedProduct[];
}
