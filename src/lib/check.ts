import { ALLERGENS } from './allergens';
import { compileTerm, findTerm, normalize, segmentsContain, tokenize, type Term } from './normalize';
import type { CheckResult, CustomAlert, Hit, OffProduct, Verdict } from './types';

export interface CheckInput {
  allergenTags: string[];
  traceTags: string[];
  texts: string[];
}

const compileAll = (texts: string[], exact = false) =>
  texts.map((t) => compileTerm(t, exact)).filter((t): t is Term => t !== null);

// Phrases that start the "may contain" part of a label. Everything after one, up to the end
// of its sentence, counts as traces rather than ingredients.
const TRACE_MARKERS = compileAll([
  'may contain', 'may also contain', 'can contain', 'trace', 'facility', 'factory',
  'moze sadrz', 'mogu sadrz', 'moze takoder sadrz', 'moguc trag', 'tragov', 'u pogonu',
]);

interface Segments {
  contains: string[][];
  traces: string[][];
}

/**
 * Splits a label into list items. Sentences are split first, and within a sentence everything from
 * the first trace marker on counts as traces. Items are then split on commas, brackets and colons so
 * that look-alike exclusions such as "rice milk" cannot join neighbouring items ("Rice, milk").
 */
export function splitIngredients(text: string): Segments {
  const result: Segments = { contains: [], traces: [] };
  for (const sentence of text.split(/[.;\n\r]+/)) {
    let inTraces = false;
    for (const item of sentence.split(/[,:()[\]{}]+/)) {
      const words = tokenize(item);
      if (!words.length) continue;
      if (inTraces) {
        result.traces.push(words);
        continue;
      }
      let markerAt = words.length;
      for (const marker of TRACE_MARKERS) {
        const [first] = findTerm(words, marker);
        if (first !== undefined && first < markerAt) markerAt = first;
      }
      if (markerAt > 0) result.contains.push(words.slice(0, markerAt));
      if (markerAt < words.length) {
        result.traces.push(words.slice(markerAt));
        inTraces = true;
      }
    }
  }
  return result;
}

interface CompiledAllergen {
  id: string;
  offTag: string;
  name: Hit['name'];
  terms: Term[];
  exclude: Term[];
}

const COMPILED: CompiledAllergen[] = ALLERGENS.map((a) => ({
  id: a.id,
  offTag: a.offTag,
  name: a.name,
  terms: [...compileAll(a.stems), ...compileAll(a.words, true)],
  exclude: compileAll(a.exclude),
}));

/** Drops a final vowel on longer Croatian words so "ulje" also matches "ulja" and "ulju". */
function croatianStem(text: string): string {
  return tokenize(text)
    .map((w) => (w.length >= 4 && /[aeiou]$/.test(w) ? w.slice(0, -1) : w))
    .join(' ');
}

// Alerts are replaced, never mutated, when edited, so caching by object identity stays correct.
const customTermCache = new WeakMap<CustomAlert, Term[]>();

export function customAlertTerms(alert: CustomAlert): Term[] {
  const cached = customTermCache.get(alert);
  if (cached) return cached;
  const sources = [alert.nameEn, croatianStem(alert.nameHr), ...alert.terms];
  const seen = new Set<string>();
  const terms = compileAll(sources).filter((t) => {
    const key = t.tokens.join(' ');
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  customTermCache.set(alert, terms);
  return terms;
}

const hasTerms = (alert: CustomAlert) => customAlertTerms(alert).length > 0;

/** False when nothing is selected in Alerts, so no product can be judged. */
export function hasActiveAlerts(enabledAllergens: string[], customAlerts: CustomAlert[]): boolean {
  return enabledAllergens.length > 0 || customAlerts.some(hasTerms);
}

export function customAlertName(alert: CustomAlert): Hit['name'] {
  const en = alert.nameEn.trim() || alert.nameHr.trim();
  const hr = alert.nameHr.trim() || en;
  return { en, hr };
}

export function offCheckInput(product: OffProduct): CheckInput {
  const { hr, en, other } = product.ingredients;
  // The generic text is often a copy of one translation that differs only in spacing or punctuation.
  const byNormalized = new Map<string, string>();
  for (const text of [hr, en, other]) {
    const key = normalize(text);
    if (key && !byNormalized.has(key)) byNormalized.set(key, text);
  }
  return { allergenTags: product.allergenTags, traceTags: product.traceTags, texts: [...byNormalized.values()] };
}

export function checkProduct(
  input: CheckInput,
  enabledAllergens: string[],
  customAlerts: CustomAlert[],
  now: Date = new Date(),
): CheckResult {
  const contains: string[][] = [];
  const traces: string[][] = [];
  for (const text of input.texts) {
    const segments = splitIngredients(text);
    contains.push(...segments.contains);
    traces.push(...segments.traces);
  }

  const hits: Hit[] = [];
  const enabled = new Set(enabledAllergens);

  for (const allergen of COMPILED) {
    if (!enabled.has(allergen.id)) continue;
    const declared =
      input.allergenTags.includes(allergen.offTag) || segmentsContain(contains, allergen.terms, allergen.exclude);
    const trace =
      !declared &&
      (input.traceTags.includes(allergen.offTag) || segmentsContain(traces, allergen.terms, allergen.exclude));
    if (declared || trace) hits.push({ source: 'allergen', id: allergen.id, name: allergen.name, trace });
  }

  const activeCustom = customAlerts.filter(hasTerms);
  for (const alert of activeCustom) {
    const terms = customAlertTerms(alert);
    const declared = segmentsContain(contains, terms);
    const trace = !declared && segmentsContain(traces, terms);
    if (declared || trace) hits.push({ source: 'custom', id: alert.id, name: customAlertName(alert), trace });
  }

  // Tags alone cannot rule an allergen out, so without an ingredient list nothing is called safe.
  const noData = !input.texts.length;
  const noAlerts = !enabled.size && !activeCustom.length;
  let verdict: Verdict = 'safe';
  if (hits.some((h) => !h.trace)) verdict = 'avoid';
  else if (hits.length || noData || noAlerts) verdict = 'caution';

  return { verdict, hits, noData, noAlerts, checkedAt: now.toISOString() };
}
