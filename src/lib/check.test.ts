import { describe, expect, it } from 'vitest';

import { checkProduct, splitIngredients, type CheckInput } from './check';
import type { CustomAlert } from './types';

const input = (texts: string[], allergenTags: string[] = [], traceTags: string[] = []): CheckInput => ({
  texts,
  allergenTags,
  traceTags,
});

const ids = (result: ReturnType<typeof checkProduct>) =>
  result.hits.map((h) => `${h.id}${h.trace ? ':trace' : ''}`).sort();

describe('splitIngredients', () => {
  it('separates the may-contain sentence from the ingredients', () => {
    const { contains, traces } = splitIngredients(
      'Šećer, kakao maslac, lješnjaci 13%. Može sadržavati tragove kikirikija i sezama.',
    );
    expect(contains.flat()).toContain('ljesnjaci');
    expect(traces.flat()).toEqual(['moze', 'sadrzavati', 'tragove', 'kikirikija', 'i', 'sezama']);
  });

  it('splits inside a sentence at an English marker', () => {
    const { contains, traces } = splitIngredients('Wheat flour, sugar, may contain milk');
    expect(contains).toEqual([['wheat', 'flour'], ['sugar']]);
    expect(traces).toEqual([['may', 'contain', 'milk']]);
  });

  it('keeps every item after a marker in the same sentence as traces', () => {
    const { contains, traces } = splitIngredients('Sugar (cane), salt. May contain milk, nuts (hazelnut). Water');
    expect(contains).toEqual([['sugar'], ['cane'], ['salt'], ['water']]);
    expect(traces).toEqual([['may', 'contain', 'milk'], ['nuts'], ['hazelnut']]);
  });

  it('does not treat "Proizvedeno u Hrvatskoj" as a trace marker', () => {
    const { traces } = splitIngredients('Mlijeko. Proizvedeno u Hrvatskoj');
    expect(traces).toEqual([]);
  });
});

describe('checkProduct', () => {
  it('uses Open Food Facts tags when there is no text', () => {
    const result = checkProduct(input([], ['en:milk', 'en:nuts'], ['en:gluten']), ['milk', 'gluten', 'eggs'], []);
    expect(result.verdict).toBe('avoid');
    expect(ids(result)).toEqual(['gluten:trace', 'milk']);
  });

  it('finds Croatian word forms in the ingredient text', () => {
    const result = checkProduct(
      input(['Pšenično brašno, punomasno mlijeko u prahu, jaja, sol.']),
      ['gluten', 'milk', 'eggs', 'fish'],
      [],
    );
    expect(ids(result)).toEqual(['eggs', 'gluten', 'milk']);
  });

  it('marks allergens that appear only in the trace sentence as caution', () => {
    const result = checkProduct(
      input(['Šećer, kakao maslac. Može sadržavati tragove mlijeka i lješnjaka.']),
      ['milk', 'nuts'],
      [],
    );
    expect(result.verdict).toBe('caution');
    expect(ids(result)).toEqual(['milk:trace', 'nuts:trace']);
  });

  it('ignores look-alikes such as cocoa butter, coconut milk and lactic acid', () => {
    const result = checkProduct(
      input(['Kakao maslac, kokosovo mlijeko, mliječna kiselina, cocoa butter, šećerni sirup.']),
      ['milk', 'nuts'],
      [],
    );
    expect(result.verdict).toBe('safe');
  });

  it('does not let a look-alike exclusion join two list items', () => {
    expect(ids(checkProduct(input(['Rice, milk, sugar.']), ['milk'], []))).toEqual(['milk']);
    expect(ids(checkProduct(input(['Šećer, kakao, maslac.']), ['milk'], []))).toEqual(['milk']);
    expect(ids(checkProduct(input(['Kokos, orah.']), ['nuts'], []))).toEqual(['nuts']);
    expect(ids(checkProduct(input(['Sugar. May contain milk, nuts.']), ['milk', 'nuts'], []))).toEqual([
      'milk:trace',
      'nuts:trace',
    ]);
  });

  it('does not read butternut as butter', () => {
    expect(checkProduct(input(['Butternut squash, water.']), ['milk'], []).hits).toEqual([]);
    expect(ids(checkProduct(input(['Buttermilk.']), ['milk'], []))).toEqual(['milk']);
  });

  it('skips negated allergens but still finds the rest', () => {
    const result = checkProduct(
      input(['Gluten-free rice flour, sugar free syrup, mlijeko bez laktoze, free from eggs.']),
      ['gluten', 'milk', 'eggs'],
      [],
    );
    expect(ids(result)).toEqual(['milk']);
    expect(checkProduct(input(['Bez glutena.']), ['gluten'], []).hits).toEqual([]);
  });

  it('does not match short words inside longer ones', () => {
    const result = checkProduct(input(['Glukozni sirup, razni začini, ribiz.']), ['milk', 'gluten', 'fish'], []);
    expect(result.hits).toEqual([]);
  });

  it('recognises sulphites written as E-numbers', () => {
    const result = checkProduct(input(['Grožđe, konzervans: E 220.']), ['sulphites'], []);
    expect(ids(result)).toEqual(['sulphites']);
  });

  it('matches custom alerts by English name, Croatian stem and synonyms', () => {
    const custom: CustomAlert[] = [
      { id: 'c1', nameEn: 'Palm oil', nameHr: 'Palmino ulje', terms: [] },
      { id: 'c2', nameEn: 'Carmine', nameHr: 'Karmin', terms: ['E120', 'košenil'] },
    ];
    const result = checkProduct(input(['Šećer, palminog ulja 20%, boja: e120.']), [], custom);
    expect(result.verdict).toBe('avoid');
    expect(ids(result)).toEqual(['c1', 'c2']);
    expect(result.hits.find((h) => h.id === 'c1')?.name).toEqual({ en: 'Palm oil', hr: 'Palmino ulje' });
  });

  it('only reports allergens the user enabled', () => {
    const result = checkProduct(input(['Mlijeko, soja.']), ['soybeans'], []);
    expect(ids(result)).toEqual(['soybeans']);
  });

  it('returns caution when only tags exist and none of them match', () => {
    const result = checkProduct(input([], ['en:soybeans']), ['milk'], []);
    expect(result.verdict).toBe('caution');
    expect(result.noData).toBe(true);
  });

  it('returns caution, not safe, when no allergens are selected', () => {
    const result = checkProduct(input(['Voda, šećer.']), [], [{ id: 'c', nameEn: ' ', nameHr: '', terms: [] }]);
    expect(result.verdict).toBe('caution');
    expect(result.noAlerts).toBe(true);
  });

  it('returns caution when there is no data at all', () => {
    const result = checkProduct(input([]), ['milk'], []);
    expect(result.verdict).toBe('caution');
    expect(result.noData).toBe(true);
  });

  it('returns safe when nothing matches', () => {
    const result = checkProduct(input(['Voda, šećer, limunska kiselina.']), ['milk', 'gluten'], []);
    expect(result.verdict).toBe('safe');
  });
});
