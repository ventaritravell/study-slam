import type { Lang } from '../i18n';
import { LONGEST, type Draft } from './draft';

/**
 * Writes questions from a text, without any AI: it looks for lists of words with their meaning, sentences that say what
 * something is, years, amounts, and the names and ideas the text keeps coming back to. The wrong answers are other
 * words of the same kind from the same text, so they are never silly.
 */
export function makeQuiz(whole: string, most = 24, random = Math.random): Draft[] {
  const text = body(whole);
  const lang = languageOf(text);
  const pairs = findPairs(text);
  const sentences = sentencesOf(text, pairs.map((p) => p.line));
  const facts = sentences.map((s) => defines(s, lang)).filter((f) => f !== null);
  const ideas = keyTerms(sentences, lang);
  // Words that the text explains are the best company for each other.
  const defined = unique([...pairs.map((p) => p.term), ...facts.map((f) => f.term)]);
  const terms = [defined, unique([...defined, ...ideas.map((i) => i.text)])];
  const years = [...new Set(sentences.flatMap((s) => s.match(YEAR) ?? []))].map(Number);

  const found: Found[] = [];
  const add = (kind: string, worth: number, at: number, draft: Draft | null) => draft && found.push({ draft, at, worth, kind });
  add('order', 5, 0, inOrder(pairs, lang));
  pairs.forEach((p, i) => add('pair', 4, i / pairs.length, fromPair(p, pairs, terms, lang, random)));
  sentences.forEach((sentence, i) => {
    const at = i / sentences.length;
    const fact = defines(sentence, lang);
    // Only the best question of each sentence.
    const draft = fact && fromFact(fact, sentence, terms, lang, random);
    if (draft) return add('fact', 3, at, draft);
    if (!standsAlone(sentence, lang)) return;
    const said = capital(sentence.replace(OPENERS[lang], ''));
    const gap = withGap(said, ideas, lang, random);
    if (gap && isName(gap.answers[0])) return add('name', 2.4, at, gap);
    const year = withYear(said, years, random);
    if (year) return add('year', 2.2, at, year);
    if (gap) return add('idea', 2, at, gap);
    add('amount', 1, at, withAmount(said, random));
  });
  return choose(found, most);
}

/** The text without the lists of books and links at its end. */
function body(text: string) {
  const end = text.search(/\n[=#\s\d.]*(references|bibliography|further reading|external links|see also|works cited|notes and references|referencias|bibliografía|enlaces externos|véase también|notas y referencias)[=\s:]*\n/i);
  return end > text.length * 0.4 ? text.slice(0, end) : text;
}

// ---------- Which questions to keep

type Found = { draft: Draft; at: number; worth: number; kind: string };
/** A quiz that only asks for years is no fun. */
const AT_MOST: Record<string, number> = { year: 0.25, amount: 0.15 };

/** The best ones, from all over the text and never two with the same answer. */
function choose(found: Found[], most: number) {
  const picked: Found[] = [];
  const used = new Set<string>();
  const perStretch = new Map<number, number>();
  const perKind = new Map<string, number>();
  const STRETCHES = 6;
  const left = [...found].sort((a, b) => b.worth - a.worth || a.at - b.at);
  // First a fair share from each stretch of the text, then whatever is best.
  for (const share of [Math.ceil(most / STRETCHES), Infinity])
    for (const one of left) {
      const stretch = Math.min(STRETCHES - 1, Math.floor(one.at * STRETCHES));
      const answer = one.draft.sort ? '#' + one.draft.ask : fold(one.draft.answers[0]);
      const already = perKind.get(one.kind) ?? 0;
      if (picked.length >= most || used.has(answer) || (perStretch.get(stretch) ?? 0) >= share || already >= Math.ceil((AT_MOST[one.kind] ?? 1) * most)) continue;
      used.add(answer);
      perStretch.set(stretch, (perStretch.get(stretch) ?? 0) + 1);
      perKind.set(one.kind, already + 1);
      picked.push(one);
    }
  return picked.sort((a, b) => a.at - b.at).map((one) => one.draft);
}

// ---------- Words

const set = (words: string) => new Set(words.split(' '));
/** Small words that carry no meaning of their own. */
const SMALL: Record<Lang, Set<string>> = {
  en: set('a an the and or but nor so yet if then than that this these those which who whom whose what when where why how of in on at by for from to into onto over under between among through during before after above below with without within about against as is are was were be been being am do does did done has have had having can could may might must shall should will would not no it its he him his she her they them their we us our you your i me my there here also very more most much many some any each every both either neither other another such only own same too just even still again once ever never often while because until although though however therefore thus one two three first second new called known'),
  es: set('el la los las un una unos unas lo al del y e o u pero ni si que quien quienes cual cuales cuyo cuya cuando donde como por para de en a con sin sobre entre hasta desde hacia durante ante bajo tras según contra es son era eran fue fueron ser sido siendo está están estaba estaban estar ha han había habían haber hay hace puede pueden podía debe deben no sí se le les me te nos su sus mi tu este esta estos estas ese esa esos esas aquel aquella esto eso ello él ella ellos ellas yo nosotros usted ustedes más menos muy mucho mucha muchos muchas poco poca todo toda todos todas otro otra otros otras cada ambos mismo misma algunos algunas alguno alguna ningún ninguna también además sin embargo así entonces ya aún todavía siempre nunca porque aunque mientras pues uno dos tres primer primera primero nuevo nueva llamado llamada'),
};
const LEADS: Record<Lang, Set<string>> = { en: set('the a an of in by with between into from'), es: set('el la los las un una de del al en por con entre') };
/** A sentence that starts like this speaks about the one before it. */
const LEANING: Record<Lang, RegExp> = {
  en: /^(it|its|he|she|they|their|his|her|this|these|that|those|such|here|there|so|then|but|and|or|because|also|another|other|both|we|you|i|if|which|who|what|how|why|when|do|does|did|is|are|can|see|look|write|read|answer|explain|describe|complete|choose|remember)\b/i,
  es: /^(él|ella|ellos|ellas|esto|esta|este|estos|estas|eso|esa|ese|esos|esas|ello|su|sus|se|lo|así|entonces|pero|y|o|porque|también|además|otro|otra|otros|otras|ambos|ambas|aquí|allí|si|que|quien|qué|cómo|por qué|cuál|cuándo|es|son|fue|puede|pueden|mira|escribe|lee|responde|explica|describe|completa|elige|recuerda|observa)(?![\p{L}])/iu,
};
/** Words that point to another sentence. */
const POINTS: Record<Lang, RegExp> = {
  en: /\b(this|these|the latter|the former|the following|such an?|the same|as above|below)\b/i,
  es: /(?<!\p{L})(este|esta|estos|estas|esto|ese|esa|esos|esas|dich[oa]s?|siguientes?|anteriormente|posteriormente|mism[oa]s?|aquell?[oa]s?)(?!\p{L})/iu,
};
/** Months, days and roman numbers look like names, but they are not what a text is about. */
const CALENDAR = /^(january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|lunes|martes|miércoles|jueves|viernes|sábado|domingo|[ivxlc]+)$/i;
/** These add nothing at the start of a question. */
const OPENERS: Record<Lang, RegExp> = {
  en: /^(however|therefore|moreover|furthermore|in addition|for example|for instance|as a result|in fact|today|nowadays|finally|in general|generally|in short|of course|interestingly|similarly|in other words|on the other hand|in response|as such|nevertheless|likewise|traditionally|historically),\s+/i,
  es: /^(sin embargo|por (?:lo )?tanto|además|por ejemplo|por eso|en realidad|de hecho|hoy en día|actualmente|finalmente|por último|en general|en resumen|en cambio|así|es decir|por otro lado|por otra parte|asimismo|no obstante|de forma que|a su vez),\s+/i,
};

const fold = (text: string) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const wordsOf = (text: string) => text.match(/[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu) ?? [];
const has = (text: string, part: string) => ` ${fold(text)} `.includes(` ${fold(part)} `);
/** So that "volcano" and "volcanoes" count as one. */
const stem = (text: string) => fold(text).replace(/(es|s|e)$/, '');
function unique(list: string[]) {
  const seen = new Set<string>();
  return list.filter((text) => text && !seen.has(stem(text)) && seen.add(stem(text)));
}

export function languageOf(text: string): Lang {
  const words = wordsOf(text.slice(0, 20000).toLowerCase());
  const count = (lang: Lang) => words.filter((w) => SMALL[lang].has(w)).length;
  return count('es') > count('en') ? 'es' : 'en';
}

// ---------- Sentences

const DOT = '\u2024'; // stands in for a dot that does not end a sentence
const SHORT = /\b(Mr|Mrs|Ms|Dr|Prof|St|vs|etc|e\.g|i\.e|approx|Fig|No|Vol|Jr|Sr|Sra|Srta|Dra|Ud|Uds|pág|núm|p\. ej|a\. ?C|d\. ?C|[A-Z]|U\.S|U\.K|EE\. ?UU|[Aa]rt|[Aa]rts|[Pp]ágs|[Cc]ap|et al)\./gu;

/** Lines that say where something was printed. */
const SOURCE = /https?:|www\.|\bISBN|\bdoi\b|©|copyright|retrieved|archived from|archivado el|wayback|university press|editorial\b|\(ed(s|\.)|\bpp\. ?\d/i;

export function sentencesOf(text: string, without: string[] = []) {
  const skip = new Set(without);
  const all = text.split('\n').map((line) => line.trim());
  // The same short line on many pages is the title of the book at the top of them.
  const times = new Map<string, number>();
  for (const line of all) if (line) times.set(line, (times.get(line) ?? 0) + 1);
  const paragraphs = [''];
  for (const line of all) {
    if (!line || skip.has(line)) {
      paragraphs.push('');
      continue;
    }
    if (/^[\d\s.–-]+$/.test(line) || (line.length < 80 && times.get(line)! > 2)) continue;
    const now = paragraphs[paragraphs.length - 1];
    const bullet = /^[•●▪◦‣*–-]\s/.test(line);
    // A short line without a full stop, before one with a capital letter, is a heading.
    const heading = now.length < 60 && !/[.!?:,;]$/.test(now) && /^[\p{Lu}¿¡"“]/u.test(line) && now.split(' ').length < 8;
    if (!now) paragraphs[paragraphs.length - 1] = line.replace(/^[•●▪◦‣*–-]\s*/, '');
    else if (bullet || heading) paragraphs.push(line.replace(/^[•●▪◦‣*–-]\s*/, ''));
    else if (/[\p{Ll}]-$/u.test(now) && /^\p{Ll}/u.test(line)) paragraphs[paragraphs.length - 1] = now.slice(0, -1) + line; // a word cut in two
    else paragraphs[paragraphs.length - 1] = `${now} ${line}`;
  }
  return paragraphs.flatMap((p) =>
    p.replace(/\s*\[\d+(?:[,–-]\s*\d+)*\]/g, '').replace(SHORT, (s) => s.replaceAll('.', DOT)).split(/(?<=[.!?]["”»)]?)\s+(?=["“«(¿¡]?[\p{Lu}\d¿¡])/u),
  ).map((s) => s.replaceAll(DOT, '.').trim()).filter((s) => /[.!]["”»)]?$/.test(s) && s.length >= 25 && s.length <= 320 && wordsOf(s).length >= 5 && s.split('(').length === s.split(')').length && !SOURCE.test(s));
}

const standsAlone = (sentence: string, lang: Lang) => !LEANING[lang].test(sentence.replace(OPENERS[lang], '')) && !POINTS[lang].test(sentence) && !/^\p{Ll}/u.test(sentence) && !/[“”"«»:]/.test(sentence);

/** What is shown after the answer. A long sentence ends early, at a comma if there is one. */
function because(sentence: string) {
  if (sentence.length <= LONGEST.why) return sentence;
  const start = sentence.slice(0, LONGEST.why - 1);
  const comma = Math.max(start.lastIndexOf(', '), start.lastIndexOf('; '));
  return start.slice(0, comma > 80 ? comma : start.lastIndexOf(' ')) + '…';
}

// ---------- Lists: "word: meaning"

type Pair = { term: string; meaning: string; line: string };

export function findPairs(text: string): Pair[] {
  const runs: Pair[][] = [[]];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const pair = asPair(line);
    if (pair) runs[runs.length - 1].push(pair);
    else if (runs[runs.length - 1].length) runs.push([]);
  }
  // One or two lines with a colon are ordinary writing, not a list.
  return runs.filter((run) => run.length >= 3).flat();
}

function asPair(line: string): Pair | null {
  const match = line.replace(/^(?:[•●▪◦‣*-]|\d{1,3}[.)])\s+/, '').match(/^([^\t:=]{1,60}?)\s*(?:\t+\s*|:\s+|\s+[-–—=→]+\s+)(\S.*)$/u);
  if (!match || SOURCE.test(line)) return null;
  const [term, meaning] = [match[1].trim(), match[2].replace(/\t.*$/, '').replace(/\.$/, '').trim()];
  const good = /[\p{L}\d]/u.test(term) && /[\p{L}\d]/u.test(meaning) && wordsOf(term).length <= 8 && meaning.length <= 200 && !/[.!]$/.test(term);
  return good ? { term, meaning, line } : null;
}

const brief = (text: string) => text.length <= 32 && wordsOf(text).length <= 5;

function fromPair({ term, meaning }: Pair, pairs: Pair[], terms: string[][], lang: Lang, random: () => number): Draft | null {
  const why = `${capital(term)}: ${meaning}`;
  if (brief(meaning)) {
    // "Capital of France: Paris", or a word and its translation.
    const wrong = others(meaning, pairs.map((p) => p.meaning).filter(brief), [term], random);
    if (wrong.length === 3) return { ask: /\?$/.test(term) ? term : `${capital(term)}: …?`, answers: [meaning, ...wrong], why };
  }
  if (term.length > LONGEST.answer) return null;
  const said = shorter(meaning, 105);
  if (!said || has(said, term)) return null;
  const wrong = firstThree(terms, (pool) => others(term, pool, [said], random));
  if (wrong.length < 3) return null;
  return { ask: lang === 'es' ? `¿Qué es? ${capital(said)}` : `What is it? ${capital(said)}`, answers: [term, ...wrong].map(capital), why };
}

/** Four things to put in order, when a list gives each its year or its size. */
function inOrder(pairs: Pair[], lang: Lang): Draft | null {
  const measured = pairs.map(({ term, meaning }) => {
    const match = meaning.match(/^(\d[\d.,\s]*)\s*([\p{L}%°²³/]*)$/u);
    return match && term.length <= 24 ? { term: capital(term), size: amount(match[1], lang), unit: match[2] } : null;
  }).filter((m) => m !== null);
  const alike = measured.filter((m) => m.unit === measured[0].unit && !Number.isNaN(m.size));
  const sizes = new Map(alike.map((m) => [m.size, m]));
  if (sizes.size < 4) return null;
  const sorted = [...sizes.values()].sort((a, b) => a.size - b.size);
  const four = [0, 1, 2, 3].map((i) => sorted[Math.round((i * (sorted.length - 1)) / 3)]);
  const dated = !four[0].unit && four.every((m) => m.size >= 1000 && m.size <= 2100);
  const ask = lang === 'es' ? (dated ? 'Ponlos en orden, primero el más antiguo' : 'Ponlos en orden, de menor a mayor') : dated ? 'Put these in order, earliest first' : 'Put these in order, smallest first';
  return { ask, answers: four.map((m) => m.term), why: four.map((m) => `${m.term}: ${dated ? m.size : m.size.toLocaleString(lang)}${m.unit && ' ' + m.unit}`).join(' · '), sort: true };
}

// ---------- Sentences that say what something is

type Fact = { term: string; verb: string; meaning: string };
const TERM = "([\\p{L}][\\p{L}\\p{N}'’-]*(?: [\\p{L}\\p{N}][\\p{L}\\p{N}'’-]*){0,4})";
const ASIDE = '(?:\\s*\\([^)]*\\))?(?:,[^,.]{3,70},)?';
const DEFINES: Record<Lang, RegExp> = {
  en: new RegExp(`^(?:(?:The|A|An)\\s+)?${TERM}${ASIDE}\\s+(is|are|was|were|means|refers to|is called|are called)\\s+((?:the|a|an|any|when)\\s.+)$`, 'u'),
  es: new RegExp(`^(?:(?:El|La|Los|Las|Un|Una)\\s+)?${TERM}${ASIDE}\\s+(es|son|era|eran|fue|fueron|significa|consiste en)\\s+((?:el|la|los|las|un|una|unos|unas|aquel|aquella|cualquier|cuando)\\s.+)$`, 'u'),
};
/** Too general to be what a question is about. */
const VAGUE = new Set([...set('reason result example problem idea thing way name part kind type number difference question answer case fact aim goal purpose effect cause it something someone people everything nothing process series group place time year day month century end start beginning use return level amount degree rate size length height width diameter surface composition concept potential theory majority minority thousand million kilometre kilometer metre meter contact world detail addition absorption presence change event period stage step term word form set side point area region order range view work role value system model method area example largest smallest highest lowest greatest research decree'),
  ...set('razón resultado ejemplo problema idea cosa forma manera nombre parte tipo número diferencia pregunta respuesta caso hecho objetivo fin efecto causa algo alguien gente nada proceso serie grupo lugar tiempo año día mes siglo final inicio principio uso nivel cantidad grado tamaño longitud altura anchura diámetro superficie composición concepto teoría mayoría minoría millón kilómetro metro mundo detalle presencia cambio momento periodo período etapa paso término palabra conjunto lado punto zona región orden papel valor último igual actualidad medio torno señor mano sistema modelo método interior exterior tanto cerca centro crisis propuesta sesión hombre objeto partícula balance vista través partir izquierda derecha vida inglés español contenido')].map((w) => stem(w)));
const vague = (word: string) => VAGUE.has(stem(word));

function defines(sentence: string, lang: Lang): Fact | null {
  const clear = sentence.replace(OPENERS[lang], '');
  if (LEANING[lang].test(clear)) return null;
  const match = capital(clear).match(DEFINES[lang]);
  if (!match) return null;
  const [, term, verb, rest] = match;
  const words = term.toLowerCase().split(' ');
  // "The capital of France is…" is a name for something, "Water in the sea is…" is not.
  if (words.some((w) => SMALL[lang].has(w) && !['of', 'de', 'del', 'and', 'y', 'the', 'la', 'el', 'los', 'las'].includes(w)) || SMALL[lang].has(words[0]) || SMALL[lang].has(words[words.length - 1]) || vague(words[0]) || vague(words[words.length - 1])) return null;
  if (term.length > LONGEST.answer || POINTS[lang].test(sentence) || /^(la|el|los|las) (de|del|que|cual)(?!\p{L})/iu.test(rest) || CALENDAR.test(term)) return null;
  return { term: capital(term), verb, meaning: rest.replace(/[.!]["”»)]?$/, '') };
}

function fromFact({ term, verb, meaning }: Fact, sentence: string, terms: string[][], lang: Lang, random: () => number): Draft | null {
  const said = shorter(meaning, 100);
  // "Which of these is the volcano…?" gives a volcano away.
  if (!said || wordsOf(said).length < 4 || wordsOf(term).some((w) => w.length > 3 && wordsOf(said).some((m) => stem(m) === stem(w)))) return null;
  const wrong = firstThree(terms, (pool) => others(term, pool, [said, sentence], random));
  if (wrong.length < 3) return null;
  let ask: string;
  if (lang === 'es') ask = verb === 'significa' ? `¿Qué palabra significa ${said}?` : `${capital(verb)} ${said}. ¿Qué ${verb}?`;
  else ask = verb === 'means' || verb === 'refers to' ? `Which word means ${said}?` : verb.endsWith('called') ? `What ${verb} ${said}?` : `Which of these ${verb} ${said}?`;
  if (verb === 'consiste en') ask = `Consiste en ${said}. ¿Qué es?`;
  return { ask, answers: [term, ...wrong].map(capital), why: because(sentence) };
}

/** Cuts a long meaning where a new thought begins, or gives up. */
function shorter(text: string, most: number): string | null {
  // What comes after ", and it is…" is another story.
  const first = text.replace(/,? (?:and|but|y|pero) (?:it|they|he|she|is|are|was|were|has|have|es|son|fue|se|está|están|tiene|tienen)\s.*$/i, '');
  if (first.length <= most) return first;
  for (const mark of [/; /g, / [–—] /g, /: /g, /, (?=(?:which|who|where|whose|with|such|known|also|including|usually|que|quien|cuyo|cuya|donde|con|como|conocid|también|normalmente|formad)\p{L}*\s)/gu, / \(/g]) {
    const at = [...first.matchAll(mark)].map((m) => m.index).filter((i) => i >= 32 && i <= most).pop();
    // "…by which plants, such as" would lose its verb.
    if (at && !/\s(which|that|who|while|que|quienes?|mientras)\s\S+(\s\S+)?$/i.test(first.slice(0, at)) && !/ (by|in|through|por|en|con) (which|los? que|las? que|el cual|la cual)\s/i.test(first.slice(0, at))) return first.slice(0, at);
  }
  return null;
}

/** The longest sentence that is quick to read during a match. */
const COMFORTABLE = 130;

// ---------- The names and ideas of the text

export type Idea = { text: string; article: string; place: boolean };

/** The names and ideas that a text comes back to, with what gives them away: their article, and whether things happen in them. */
export function keyTerms(sentences: string[], lang: Lang): Idea[] {
  const small = SMALL[lang];
  type Seen = { times: number; noun: number; shown: string; articles: string[]; places: number };
  const [names, nouns] = [new Map<string, Seen>(), new Map<string, Seen>()];
  const see = (where: typeof names, key: string, shown: string, before: string, after: string, noun: boolean) => {
    const entry = where.get(key) ?? { times: 0, noun: 0, shown, articles: [], places: 0 };
    entry.times++;
    if (noun && ends(after, small)) entry.noun++;
    const article = articleOf(before, lang);
    if (article) entry.articles.push(article);
    if (/^(in|at|en)$/i.test(before)) entry.places++;
    where.set(key, entry);
  };
  for (const sentence of sentences) {
    // Names: words with a capital letter that does not come from the start of the sentence.
    for (const match of sentence.matchAll(NAME)) {
      const name = match[0].replace(/['’]s$/, '');
      if (small.has(name.toLowerCase()) || name.length < 3 || CALENDAR.test(name)) continue;
      const before = sentence.slice(0, match.index).trimEnd().split(' ').pop()!;
      see(names, name, name, before, sentence.slice(match.index + name.length), !/^\p{Lu}/u.test(before) || match.index < 5);
    }
    // Ideas: words used as nouns, after "the" or "of" and before a small word or the end.
    const tokens = [...sentence.matchAll(/[\p{L}\d]+(?:[-'’][\p{L}\d]+)*/gu)];
    tokens.forEach(({ 0: word, index }, i) => {
      if (word.length < 5 || !/^\p{Ll}+$/u.test(word) || small.has(word) || vague(word) || CALENDAR.test(word)) return;
      const before = tokens[i - 1]?.[0].toLowerCase() ?? '';
      see(nouns, stem(word), word, before, sentence.slice(index + word.length), LEADS[lang].has(before) && !(lang === 'en' && /(ly|ing|est)$/.test(word)) && !/mente$/.test(word));
    });
  }
  const often = (list: string[]) => [...new Set(list)].sort((a, b) => list.filter((x) => x === b).length - list.filter((x) => x === a).length)[0] ?? '';
  const idea = (s: Seen): Idea => ({ text: s.shown, article: often(s.articles), place: s.places > 0 && s.places >= s.times / 5 });
  const strong = [...nouns.values()].filter((n) => n.times >= 3 && n.noun >= 2 && n.noun / n.times >= 0.4).sort((a, b) => b.times - a.times).slice(0, 40);
  const named = [...names.values()].filter((n) => n.noun > 0).sort((a, b) => b.times - a.times || b.shown.length - a.shown.length).slice(0, 60);
  const all = new Map([...named, ...strong].map((s) => [s.shown, idea(s)]));
  return unique([...all.keys()]).map((text) => all.get(text)!);
}

const NAME = /(?<=[\p{L}\d,;)]\s(?:["“«(])?)\p{Lu}[\p{L}'’-]+(?:\s(?:(?:of|de|del|the|la|von|van)\s)?\p{Lu}[\p{L}'’-]+){0,3}/gu;
/** Whether a noun may end here: "the cell divides" yes, "the cell wall" cannot be told, so no. */
const ends = (after: string, small: Set<string>) => /^\s*([.,;:!?)]|$)/.test(after) || small.has(after.trim().split(/[^\p{L}]/u)[0].toLowerCase());

/** What the word before gives away: in English "a" or "an", in Spanish also he or she, one or many. */
function articleOf(before: string, lang: Lang) {
  const word = before.toLowerCase();
  if (lang === 'en') return '';
  return { el: 'el', del: 'el', al: 'el', un: 'el', la: 'la', una: 'la', los: 'los', unos: 'los', las: 'las', unas: 'las' }[word] ?? '';
}

const isName = (text: string) => /^\p{Lu}/u.test(text);

function withGap(sentence: string, ideas: Idea[], lang: Lang, random: () => number): Draft | null {
  if (sentence.length > COMFORTABLE) return null;
  for (const idea of ideas) {
    const at = sentence.indexOf(idea.text);
    // Not the first word: there every word has a capital letter.
    if (at < 1) continue;
    const [start, rest] = [sentence.slice(0, at), sentence.slice(at + idea.text.length)];
    if (/[\p{L}\d-]$/u.test(start) || /^['’\p{L}\d-]/u.test(rest) || has(start, idea.text) || has(rest, idea.text)) continue;
    const before = start.trimEnd().split(' ').pop()!;
    // Part of a longer name, or not a noun here.
    if ((isName(idea.text) && start.trim().includes(' ') && /^\p{Lu}/u.test(before)) || !ends(rest, SMALL[lang]) || /^\s\p{Lu}/u.test(rest)) continue;
    if (!isName(idea.text) && !LEADS[lang].has(before.toLowerCase())) continue;
    const article = articleOf(before, lang);
    const like = ideas.filter((other) => isName(other.text) === isName(idea.text) && (!article || !other.article || other.article === article) && (isName(idea.text) ? other.place === idea.place : /s$/.test(other.text) === /s$/.test(idea.text))
      && !(lang === 'en' && /^an?$/i.test(before) && /^[aeiou]/i.test(other.text) !== /^[aeiou]/i.test(idea.text)));
    const wrong = others(idea.text, like.map((i) => i.text), [sentence], random);
    if (wrong.length === 3) return { ask: gapped(sentence, at, idea.text), answers: [idea.text, ...wrong], why: because(sentence) };
  }
  return null;
}

const gapped = (sentence: string, at: number, word: string) => sentence.slice(0, at) + '____' + sentence.slice(at + word.length);

// ---------- Years and amounts

const YEAR = /(?<![\d.,-])(?:1[0-9]\d\d|20[0-4]\d)(?![\d%]|[.,]\d|[-–]\d|\s?(?:m|km|kg|g|years|años|metres|meters|metros|people|personas)\b)/g;

function withYear(sentence: string, years: number[], random: () => number): Draft | null {
  const found = sentence.match(YEAR);
  if (found?.length !== 1 || sentence.length > COMFORTABLE) return null;
  const year = Number(found[0]);
  const near = shuffled(years.filter((y) => y !== year && Math.abs(y - year) <= 40), random).slice(0, 2);
  for (const step of shuffled([-23, -14, -9, -5, 6, 11, 17, 26], random)) if (near.length < 3 && year + step <= 2030 && !near.includes(year + step)) near.push(year + step);
  return { ask: gapped(sentence, sentence.indexOf(found[0]), found[0]), answers: [year, ...near.slice(0, 3)].map(String), why: because(sentence) };
}

/** 1.234,5 in Spanish is 1,234.5 in English. */
function amount(text: string, lang: Lang) {
  const plain = text.trim().replace(/\s/g, '');
  const thousands = /^\d{1,3}([.,]\d{3})+$/.test(plain);
  return Number(thousands ? plain.replace(/[.,]/g, '') : lang === 'es' ? plain.replace(/\./g, '').replace(',', '.') : plain.replace(/,/g, ''));
}

function withAmount(sentence: string, random: () => number): Draft | null {
  if (sentence.length > COMFORTABLE) return null;
  const all = [...sentence.matchAll(/(?<![\p{L}\d.,–−-])\d+(?:[.,]\d+)*(?![\d–−-])/gu)];
  if (all.length !== 1) return null;
  const [text] = all[0];
  const at = all[0].index;
  if (/(figure|fig\.|chapter|page|unit|table|step|figura|capítulo|página|tema|unidad|tabla|paso)\s*$/i.test(sentence.slice(0, at))) return null;
  // The day of the month is not worth knowing.
  const near = [sentence.slice(0, at).trim().split(' ').pop()!, ...sentence.slice(at + text.length).trim().split(/[\s,]+/).slice(0, 2)];
  if (near.some((word) => CALENDAR.test(word) && word.length > 2)) return null;
  const mark = text.match(/[.,](\d+)$/);
  const grouped = mark !== null && mark[1].length === 3;
  const places = mark && !grouped ? mark[1].length : 0;
  const value = Number(grouped ? text.replace(/[.,]/g, '') : text.replace(',', '.'));
  if (!(value > 2)) return null;
  const percent = /^\s?(%|per ?cent|por ciento)/.test(sentence.slice(at + text.length));
  const write = (n: number) => {
    const plain = n.toFixed(places);
    if (grouped) return plain.replace(/\B(?=(\d{3})+$)/g, mark![0][0]);
    return places ? plain.replace('.', mark![0][0]) : plain;
  };
  // As round as the real one, so it does not stand out.
  const round = places ? 10 ** -places : 10 ** Math.max(0, String(Math.trunc(value)).match(/0*$/)![0].length);
  const wrong = new Set<string>();
  for (const times of shuffled([0.5, 0.7, 1.3, 1.5, 2, 3], random)) {
    const n = Math.max(round, Math.round((value * times) / round) * round);
    if (wrong.size < 3 && write(n) !== text && (!percent || n <= 100)) wrong.add(write(n));
  }
  return wrong.size === 3 ? { ask: gapped(sentence, at, text), answers: [text, ...wrong], why: because(sentence) } : null;
}

// ---------- Wrong answers

/** Three others of the same kind: names with names, plurals with plurals, and about as long. None of them may be in `not`. */
function others(right: string, pool: string[], not: string[], random: () => number): string[] {
  const shape = (text: string) => ({ words: wordsOf(text).length, plural: /s$/.test(text), name: isName(text), digits: /\d/.test(text) });
  const mine = shape(right);
  const distance = (text: string) => {
    const its = shape(text);
    return Math.abs(its.words - mine.words) * 1.2 + (its.plural === mine.plural ? 0 : 2.5) + (its.name === mine.name ? 0 : 1) + (its.digits === mine.digits ? 0 : 3) + Math.abs(text.length - right.length) / 12 + random();
  };
  return unique(pool)
    .filter((text) => text.length <= LONGEST.answer && !has(text, right) && !has(right, text) && stem(text) !== stem(right) && !not.some((n) => has(n, text) || has(n, stem(text))))
    .map((text) => ({ text, far: distance(text) }))
    .filter(({ far }) => far < 5)
    .sort((a, b) => a.far - b.far)
    .slice(0, 3)
    .map(({ text }) => text);
}

/** The first pool with enough in it. */
const firstThree = (pools: string[][], pick: (pool: string[]) => string[]) => pools.map(pick).find((wrong) => wrong.length === 3) ?? [];

function shuffled<T>(list: T[], random: () => number) {
  return list.map((value) => ({ value, key: random() })).sort((a, b) => a.key - b.key).map(({ value }) => value);
}
