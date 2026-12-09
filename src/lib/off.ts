import { str as rawStr, strList } from './coerce';
import type { OffProduct } from './types';

export const OFF_HOME = 'https://world.openfoodfacts.org';
const API = `${OFF_HOME}/api/v2/product/`;

const FIELDS = [
  'code',
  'product_name',
  'product_name_hr',
  'product_name_en',
  'generic_name',
  'brands',
  'ingredients_text',
  'ingredients_text_hr',
  'ingredients_text_en',
  'allergens_tags',
  'traces_tags',
  'image_front_url',
  'last_modified_t',
].join(',');

export class OffError extends Error {}

export function offProductPage(barcode: string): string {
  return `${OFF_HOME}/product/${encodeURIComponent(barcode)}`;
}

const str = (v: unknown): string => rawStr(v).trim();

export function parseOffProduct(barcode: string, raw: Record<string, unknown>): OffProduct {
  return {
    barcode: str(raw.code) || barcode,
    name:
      str(raw.product_name_hr) || str(raw.product_name) || str(raw.product_name_en) || str(raw.generic_name),
    brands: str(raw.brands),
    ingredients: {
      hr: str(raw.ingredients_text_hr),
      en: str(raw.ingredients_text_en),
      other: str(raw.ingredients_text),
    },
    allergenTags: strList(raw.allergens_tags),
    traceTags: strList(raw.traces_tags),
    imageUrl: str(raw.image_front_url),
    lastModified: typeof raw.last_modified_t === 'number' ? raw.last_modified_t : null,
  };
}

/**
 * Looks a barcode up in Open Food Facts. Only the barcode leaves the device.
 * Returns null when the product is not in the database and throws OffError on network or server errors.
 * Browsers do not allow setting User-Agent, so callers pass it on native only.
 */
export async function fetchProduct(
  barcode: string,
  options: { signal?: AbortSignal; userAgent?: string } = {},
): Promise<OffProduct | null> {
  let response: Response;
  try {
    response = await fetch(`${API}${encodeURIComponent(barcode)}?fields=${FIELDS}`, {
      signal: options.signal,
      headers: options.userAgent ? { 'User-Agent': options.userAgent } : undefined,
    });
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') throw error;
    throw new OffError('network');
  }
  if (response.status === 404) return null;
  if (!response.ok) throw new OffError(`http ${response.status}`);

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new OffError('invalid response');
  }
  const record = body as { status?: unknown; product?: unknown };
  if (record.status !== 1 || !record.product || typeof record.product !== 'object') return null;
  return parseOffProduct(barcode, record.product as Record<string, unknown>);
}
