import { ALLERGENS } from './allergens';
import { isObj, str, strList } from './coerce';
import type { AppData, CheckResult, CustomAlert, Hit, Lang, SavedProduct } from './types';

export const STORAGE_KEY = 'alergiok:data:v1';
export const DEFAULT_CURRENCY = 'EUR';

export function emptyData(language: Lang): AppData {
  return { version: 1, settings: { language, enabledAllergens: [] }, customAlerts: [], products: [] };
}

export function newId(): string {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

export function newProduct(fields: Pick<SavedProduct, 'name' | 'barcode'> & Partial<SavedProduct>): SavedProduct {
  const now = new Date().toISOString();
  return {
    id: newId(),
    note: '',
    whereToBuy: '',
    price: null,
    currency: DEFAULT_CURRENCY,
    lastCheck: null,
    createdAt: now,
    updatedAt: now,
    ...fields,
  };
}

const KNOWN_ALLERGENS = new Set(ALLERGENS.map((a) => a.id));

function parseHit(v: unknown): Hit | null {
  if (!isObj(v) || !isObj(v.name)) return null;
  const source = v.source === 'custom' ? 'custom' : 'allergen';
  const id = str(v.id);
  if (!id) return null;
  return { source, id, name: { en: str(v.name.en), hr: str(v.name.hr) }, trace: v.trace === true };
}

function parseCheck(v: unknown): CheckResult | null {
  if (!isObj(v)) return null;
  if (v.verdict !== 'safe' && v.verdict !== 'caution' && v.verdict !== 'avoid') return null;
  return {
    verdict: v.verdict,
    hits: Array.isArray(v.hits) ? v.hits.map(parseHit).filter((h): h is Hit => h !== null) : [],
    noData: v.noData === true,
    noAlerts: v.noAlerts === true,
    checkedAt: str(v.checkedAt),
  };
}

function parseProduct(v: unknown): SavedProduct | null {
  if (!isObj(v)) return null;
  const id = str(v.id);
  const name = str(v.name);
  if (!id || !name) return null;
  const price = typeof v.price === 'number' && Number.isFinite(v.price) ? v.price : null;
  return {
    id,
    name,
    barcode: str(v.barcode),
    note: str(v.note),
    whereToBuy: str(v.whereToBuy),
    price,
    currency: typeof v.currency === 'string' ? v.currency.trim() : DEFAULT_CURRENCY,
    lastCheck: parseCheck(v.lastCheck),
    createdAt: str(v.createdAt),
    updatedAt: str(v.updatedAt),
  };
}

function parseCustomAlert(v: unknown): CustomAlert | null {
  if (!isObj(v)) return null;
  const id = str(v.id);
  const nameEn = str(v.nameEn);
  const nameHr = str(v.nameHr);
  if (!id || (!nameEn && !nameHr)) return null;
  return { id, nameEn, nameHr, terms: strList(v.terms) };
}

/** Reads stored JSON defensively: anything malformed is dropped instead of breaking the app. */
export function parseData(raw: string | null, fallbackLanguage: Lang): AppData {
  const data = emptyData(fallbackLanguage);
  if (!raw) return data;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return data;
  }
  if (!isObj(parsed)) return data;
  if (isObj(parsed.settings)) {
    const { language, enabledAllergens } = parsed.settings;
    if (language === 'en' || language === 'hr') data.settings.language = language;
    data.settings.enabledAllergens = strList(enabledAllergens).filter((id) => KNOWN_ALLERGENS.has(id));
  }
  if (Array.isArray(parsed.customAlerts)) {
    data.customAlerts = parsed.customAlerts.map(parseCustomAlert).filter((a): a is CustomAlert => a !== null);
  }
  if (Array.isArray(parsed.products)) {
    data.products = parsed.products.map(parseProduct).filter((p): p is SavedProduct => p !== null);
  }
  return data;
}

export function setLanguage(data: AppData, language: Lang): AppData {
  return { ...data, settings: { ...data.settings, language } };
}

export function toggleAllergen(data: AppData, id: string, on: boolean): AppData {
  const current = data.settings.enabledAllergens.filter((x) => x !== id);
  return { ...data, settings: { ...data.settings, enabledAllergens: on ? [...current, id] : current } };
}

function upsertById<T extends { id: string }>(list: T[], item: T): T[] {
  return list.some((x) => x.id === item.id) ? list.map((x) => (x.id === item.id ? item : x)) : [...list, item];
}

const removeById = <T extends { id: string }>(list: T[], id: string): T[] => list.filter((x) => x.id !== id);

export function upsertCustomAlert(data: AppData, alert: CustomAlert): AppData {
  return { ...data, customAlerts: upsertById(data.customAlerts, alert) };
}

export function removeCustomAlert(data: AppData, id: string): AppData {
  return { ...data, customAlerts: removeById(data.customAlerts, id) };
}

export function upsertProduct(data: AppData, product: SavedProduct): AppData {
  return { ...data, products: upsertById(data.products, product) };
}

export function removeProduct(data: AppData, id: string): AppData {
  return { ...data, products: removeById(data.products, id) };
}

export function parseTerms(input: string): string[] {
  return [...new Set(input.split(/[,;\n]/).map((t) => t.trim()).filter(Boolean))];
}

/** Accepts both "2.49" and "2,49". Returns null for empty input and NaN for invalid input. */
export function parsePrice(input: string): number | null {
  const trimmed = input.replace(/\s/g, '');
  if (!trimmed) return null;
  if (!/^\d+([.,]\d{1,2})?$/.test(trimmed)) return Number.NaN;
  return Number(trimmed.replace(',', '.'));
}

/** The editable text form of a price, with the decimal separator people type in that language. */
export function formatPriceInput(price: number | null, lang: Lang): string {
  if (price === null) return '';
  const text = price.toFixed(2);
  return lang === 'hr' ? text.replace('.', ',') : text;
}
