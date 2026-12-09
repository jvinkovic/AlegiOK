/**
 * Lowercases, strips diacritics (đ is mapped by hand because it has no decomposition),
 * turns everything that is not a letter or digit into single spaces and joins
 * E-numbers written as "E 220" or "E-220" into "e220".
 */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\be (\d{3,4})\b/g, 'e$1')
    .trim();
}

export function tokenize(text: string): string[] {
  const normalized = normalize(text);
  return normalized ? normalized.split(' ') : [];
}

export interface Term {
  tokens: string[];
  exact: boolean;
}

export function compileTerm(text: string, exact = false): Term | null {
  const tokens = tokenize(text);
  return tokens.length ? { tokens, exact } : null;
}

// Prefix matching on one- and two-letter tokens would hit almost any word ("u", "a", "in").
function tokenMatches(word: string, token: string, exact: boolean): boolean {
  return exact || token.length <= 2 ? word === token : word.startsWith(token);
}

export function termMatchesAt(words: string[], index: number, term: Term): boolean {
  if (index + term.tokens.length > words.length) return false;
  return term.tokens.every((token, offset) => tokenMatches(words[index + offset], token, term.exact));
}

export function findTerm(words: string[], term: Term): number[] {
  const starts: number[] = [];
  for (let i = 0; i < words.length; i++) {
    if (termMatchesAt(words, i, term)) starts.push(i);
  }
  return starts;
}

/**
 * Word positions a negation rules out: the word after "bez", "without" or "free from",
 * and the word before "free" as in "gluten free" or "gluten-free".
 */
function negatedPositions(words: string[]): number[] {
  const positions: number[] = [];
  words.forEach((word, i) => {
    if (word === 'bez' || word === 'without') positions.push(i + 1);
    else if (word === 'free') positions.push(words[i + 1] === 'from' ? i + 2 : i - 1);
  });
  return positions;
}

/** True when any term matches in any segment, ignoring matches that overlap an excluded or negated word. */
export function segmentsContain(segments: string[][], terms: Term[], exclude: Term[] = []): boolean {
  return segments.some((words) => {
    const blocked = new Set<number>(negatedPositions(words));
    for (const term of exclude) {
      for (const start of findTerm(words, term)) {
        term.tokens.forEach((_, offset) => blocked.add(start + offset));
      }
    }
    return terms.some((term) =>
      findTerm(words, term).some((start) =>
        term.tokens.every((_, offset) => !blocked.has(start + offset)),
      ),
    );
  });
}
