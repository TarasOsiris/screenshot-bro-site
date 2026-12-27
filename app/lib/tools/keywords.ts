// Checks of the App Store keyword field, from Apple's rules (see the sources on
// the page). The word checks are for English; the length checks are for all languages.
export const KEYWORD_LIMIT = 100;

export type KeywordIssue = { id: string; title: string; words: string[]; saves: number };
export type KeywordResult = {
  terms: string[];
  characters: number;
  bytes: number;
  issues: KeywordIssue[];
  cleaned: string;
  phrases: string[];
};

const FILLER = new Set(["a", "an", "the", "and", "or", "of", "to", "for", "in", "on", "with", "by", "is", "my", "your"]);
const GENERIC = new Set(["app", "apps", "game", "games", "iphone", "ipad", "ios"]);

const split = (text: string) => text.toLowerCase().normalize("NFC").split(/[^\p{L}\p{M}\p{N}+]+/u).filter(Boolean);

// Words that end in "s" but are not a plural.
const NOT_PLURAL = new Set(["news", "series", "species", "lens", "canvas", "atlas", "christmas", "yes"]);

// The possible English singular forms of a word, with the word itself. "movies"
// can be "movy" or "movie", so two words match when they share one form.
function forms(word: string): string[] {
  if (word.length < 4 || NOT_PLURAL.has(word) || /(ss|us|is)$/.test(word) || !word.endsWith("s")) return [word];
  const out = [word, word.slice(0, -1)];
  if (word.endsWith("ies")) out.push(`${word.slice(0, -3)}y`);
  if (/(ches|shes|xes|ses|zes)$/.test(word)) out.push(word.slice(0, -2));
  return out;
}
const sameWord = (a: string, b: string) => forms(a).some((form) => forms(b).includes(form));

// The words of a name, also with their hyphens: "Self-Care" gives self-care, self and care.
const nameWords = (text: string) => [
  ...split(text),
  ...text.toLowerCase().normalize("NFC").split(/\s+/).map((word) => word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}+]+$/gu, "")).filter(Boolean),
];

export function checkKeywords(field: string, listing: { name: string; subtitle: string; category: string }): KeywordResult {
  const raw = field.split(/[,\n]/);
  const terms = raw.map((term) => term.trim().replace(/\s+/g, " ")).filter(Boolean);
  const listed = new Set([listing.name, listing.subtitle].flatMap(nameWords));
  const category = new Set(nameWords(listing.category));

  const found: Record<string, Set<string>> = {};
  const note = (id: string, word: string) => (found[id] ??= new Set()).add(word);
  const kept: string[] = [];
  const seen = new Set<string>();

  for (const term of terms) {
    const key = term.toLowerCase();
    if (/[^\p{L}\p{M}\p{N}\s'’+.&-]/u.test(term)) note("special", term);
    // A space, so "habit;tracker" stays two words.
    const clean = term.replace(/[^\p{L}\p{M}\p{N}\s'’+.&-]+/gu, " ").trim();
    if (!clean) continue;
    if (seen.has(key)) {
      note("duplicate", term);
      continue;
    }
    seen.add(key);
    if (!/\s/.test(clean)) {
      const word = clean.toLowerCase();
      const other = [...seen].some((item) => item !== key && sameWord(item, word));
      if (listed.has(word)) { note("listed", term); continue; }
      if (category.has(word)) { note("category", term); continue; }
      if (FILLER.has(word)) { note("filler", term); continue; }
      if (GENERIC.has(word)) { note("generic", term); continue; }
      if (other || [...listed].some((item) => sameWord(item, word))) { note("plural", term); continue; }
      if (/^[\p{Script=Latin}\p{N}]{1,2}$/u.test(clean)) note("short", term);
    } else {
      note("phrase", term);
    }
    kept.push(clean);
  }

  // A phrase becomes single words: Apple combines the words of the field.
  const single: string[] = [];
  for (const word of kept.flatMap((term) => term.split(/\s+/))) {
    const lower = word.toLowerCase();
    if (single.some((item) => sameWord(item, lower)) || listed.has(lower) || category.has(lower) || FILLER.has(lower) || GENERIC.has(lower)) continue;
    single.push(lower);
  }

  const spaces = raw.reduce((sum, term, i) => sum + (i > 0 ? term.length - term.trimStart().length : 0) + (term.length - term.trimEnd().length), 0);
  const list = (id: string) => [...(found[id] ?? [])];
  const cost = (words: string[]) => words.reduce((sum, word) => sum + word.length + 1, 0);
  const issue = (id: string, title: string, words = list(id), saves = cost(words)): KeywordIssue => ({ id, title, words, saves });

  const issues = [
    issue("spaces", "Spaces around the commas", spaces ? [`${spaces} ${spaces === 1 ? "space" : "spaces"}`] : [], spaces),
    issue("duplicate", "Repeated keywords"),
    issue("listed", "Words that are in the name or the subtitle"),
    issue("category", "Words of the category name"),
    issue("plural", "Singular and plural of the same word"),
    issue("filler", "Filler words"),
    issue("generic", "Words such as “app” and “game”"),
    issue("special", "Special characters", list("special"), 0),
    issue("short", "Keywords with one or two characters", list("short"), 0),
    issue("phrase", "Phrases with spaces", list("phrase"), 0),
  ].filter((item) => item.words.length > 0);

  const cleaned = single.join(",");
  const pool = [...split(listing.name).filter((word) => !FILLER.has(word)), ...single].slice(0, 14);
  const phrases = pool.flatMap((a, i) => pool.slice(i + 1).map((b) => `${a} ${b}`)).filter((phrase, i, all) => all.indexOf(phrase) === i);

  return { terms, characters: [...field].length, bytes: new TextEncoder().encode(field).length, issues, cleaned, phrases };
}
