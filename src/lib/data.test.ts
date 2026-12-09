import { describe, expect, it } from 'vitest';

import { cleanBarcode, isPlausibleBarcode, sameBarcode } from './barcode';
import { emptyData, parseData, parsePrice, parseTerms, toggleAllergen } from './data';
import { formatPrice, languageFromLocale, translate } from './i18n';
import { normalize } from './normalize';
import { parseOffProduct } from './off';

describe('normalize', () => {
  it('strips diacritics, đ and punctuation and joins E-numbers', () => {
    expect(normalize('Đumbir, ŠEĆER (čokolada) E-220')).toBe('dumbir secer cokolada e220');
  });
});

describe('barcode', () => {
  it('keeps digits only and checks the length', () => {
    expect(cleanBarcode(' 3017 6204-22003 ')).toBe('3017620422003');
    expect(isPlausibleBarcode('3017620422003')).toBe(true);
    expect(isPlausibleBarcode('12345')).toBe(false);
  });

  it('treats UPC-A and its EAN-13 form as the same product', () => {
    expect(sameBarcode('012345678905', '0012345678905')).toBe(true);
    expect(sameBarcode('3017620422003', '3017620422004')).toBe(false);
    expect(sameBarcode('', '')).toBe(false);
  });
});

describe('parseData', () => {
  it('falls back to empty data for missing or broken JSON', () => {
    expect(parseData(null, 'hr')).toEqual(emptyData('hr'));
    expect(parseData('{oops', 'en')).toEqual(emptyData('en'));
  });

  it('keeps valid entries and drops malformed ones', () => {
    const raw = JSON.stringify({
      settings: { language: 'hr', enabledAllergens: ['milk', 'unknown', 3] },
      customAlerts: [{ id: 'a', nameEn: 'Carmine', nameHr: '', terms: ['E120', 5] }, { id: 'b' }],
      products: [
        { id: 'p', name: 'Keks', barcode: '123456', price: 1.5, lastCheck: { verdict: 'avoid', hits: [] } },
        { id: 'r', name: 'Paprika', price: 990, currency: ' HUF ' },
        { id: 'q' },
      ],
    });
    const data = parseData(raw, 'en');
    expect(data.settings).toEqual({ language: 'hr', enabledAllergens: ['milk'] });
    expect(data.customAlerts).toEqual([{ id: 'a', nameEn: 'Carmine', nameHr: '', terms: ['E120'] }]);
    expect(data.products).toHaveLength(2);
    expect(data.products[0].lastCheck?.verdict).toBe('avoid');
    expect(data.products[0].currency).toBe('EUR');
    expect(data.products[1].currency).toBe('HUF');
  });

  it('toggles allergens without duplicates', () => {
    let data = emptyData('en');
    data = toggleAllergen(data, 'milk', true);
    data = toggleAllergen(data, 'milk', true);
    expect(data.settings.enabledAllergens).toEqual(['milk']);
    expect(toggleAllergen(data, 'milk', false).settings.enabledAllergens).toEqual([]);
  });
});

describe('form parsing', () => {
  it('parses prices with comma or dot', () => {
    expect(parsePrice('2,49')).toBe(2.49);
    expect(parsePrice(' 3.5 ')).toBe(3.5);
    expect(parsePrice('3.5 €')).toBeNaN();
    expect(parsePrice('')).toBeNull();
    expect(parsePrice('abc')).toBeNaN();
  });

  it('shows the price with whatever currency was typed', () => {
    expect(formatPrice(2.5, 'EUR', 'hr')).toBe('2,50 EUR');
    expect(formatPrice(990, 'asohsa', 'en')).toBe('990.00 asohsa');
    expect(formatPrice(1, '', 'en')).toBe('1.00');
  });

  it('splits synonyms', () => {
    expect(parseTerms('E120, karmin,,  E120 ')).toEqual(['E120', 'karmin']);
  });
});

describe('i18n', () => {
  it('picks Croatian for related locales and fills placeholders', () => {
    expect(languageFromLocale('hr')).toBe('hr');
    expect(languageFromLocale('bs')).toBe('hr');
    expect(languageFromLocale('de')).toBe('en');
    expect(translate('hr', 'products.checkedOn', { date: '1. 1. 2026.' })).toBe('Provjereno 1. 1. 2026.');
  });
});

describe('parseOffProduct', () => {
  it('prefers the Croatian name and keeps all ingredient texts', () => {
    const product = parseOffProduct('3017620422003', {
      product_name: 'Nutella',
      product_name_hr: 'Nutella HR',
      ingredients_text: 'Sugar, palm oil',
      ingredients_text_hr: 'Šećer, palmino ulje',
      allergens_tags: ['en:milk', 'en:nuts', 7],
      last_modified_t: 1700000000,
    });
    expect(product.name).toBe('Nutella HR');
    expect(product.ingredients).toEqual({ hr: 'Šećer, palmino ulje', en: '', other: 'Sugar, palm oil' });
    expect(product.allergenTags).toEqual(['en:milk', 'en:nuts']);
    expect(product.lastModified).toBe(1700000000);
  });
});
