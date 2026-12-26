import { describe, expect, it } from 'vitest';
import { FLAGS, GEOGRAPHY } from '../src/quiz/geography';
import { prepare } from '../src/quiz/prepare';
import type { Task } from '../src/quiz/types';
import { hasFlag } from '../src/stage/flags';

/** Facts written down apart from the questions. */
const CODES: Record<string, string> = {
  Japan: 'jp', 'South Korea': 'kr', Canada: 'ca', Lebanon: 'lb', Brazil: 'br', Argentina: 'ar', Italy: 'it', Mexico: 'mx', 'South Africa': 'za',
  Kenya: 'ke', Greece: 'gr', Finland: 'fi', Turkey: 'tr', Morocco: 'ma', Germany: 'de', Belgium: 'be', Spain: 'es', Netherlands: 'nl',
  Sweden: 'se', Norway: 'no', Denmark: 'dk', Iceland: 'is', Australia: 'au', 'New Zealand': 'nz', 'United Kingdom': 'gb',
  'United States': 'us', Nepal: 'np', India: 'in', Bhutan: 'bt', Switzerland: 'ch', Austria: 'at', Ireland: 'ie', Hungary: 'hu', France: 'fr',
};
const CAPITALS: Record<string, string> = {
  Australia: 'Canberra', 'New Zealand': 'Wellington', Brazil: 'Brasília', Argentina: 'Buenos Aires', Canada: 'Ottawa',
  'the United States': 'Washington', Turkey: 'Ankara', Morocco: 'Rabat',
};
const OTHER: Record<string, string> = {
  'How many stars are on the flag of the United States?': '50',
  'How many stripes are on the flag of the United States?': '13',
  'In which country does the river Nile reach the sea?': 'Egypt',
  'Which country has most of the Amazon rainforest?': 'Brazil',
  'Which is the biggest ocean?': 'Pacific',
  'Which ocean is between Europe and North America?': 'Atlantic',
  'Which country looks like a boot on the map?': 'Italy',
  'Which island is next to the toe of Italy?': 'Sicily',
  'Which language do most people speak in Brazil?': 'Portuguese',
  'Which language do most people speak in Argentina?': 'Spanish',
  'Which of these countries is next to Spain?': 'Portugal',
  'Which of these countries is next to France?': 'Spain',
};
/** Thousands of km², metres, millions of people, and degrees south. */
const ORDER: Record<string, Record<string, number>> = {
  'smallest country': { Malta: 0.3, Portugal: 92, Italy: 302, Spain: 506, Argentina: 2780, China: 9597, Russia: 17098 },
  'lowest first': { Vesuvius: 1281, Teide: 3715, 'Mount Fuji': 3776, 'Mont Blanc': 4806, Kilimanjaro: 5895, Aconcagua: 6961, Everest: 8849 },
  'fewest people': { Iceland: 0.4, Malta: 0.5, Portugal: 10, Spain: 49, Japan: 123, 'United States': 340, India: 1450 },
  'north to south': { Oslo: -59.9, London: -51.5, Paris: -48.9, Madrid: -40.4, Cairo: -30, Lima: 12, Sydney: 33.9 },
};
const tasks: [string, Task][] = GEOGRAPHY.flatMap((q) => [[q.id, q], [q.id + ' follow-up', q.next]] as [string, Task][]);

describe('the geography questions', () => {
  it.each(tasks)('%s has the right answer', (_, { kind, text, flag, answers }) => {
    const said = answers.map((a) => a.en);
    if (kind === 'sort') {
      const facts = Object.entries(ORDER).find(([about]) => text.en.includes(about))![1];
      const values = said.map((name) => facts[name]);
      expect(values.every(Number.isFinite)).toBe(true);
      expect(values).toEqual([...values].sort((a, b) => a - b));
      return;
    }
    const country = text.en.match(/^Which is the flag of (.+)\?$/)?.[1];
    const capitalOf = text.en.match(/^What is the capital of (.+)\?$/)?.[1];
    if (flag) expect(CODES[said[0]]).toBe(flag);
    else if (country) {
      expect(said[0]).toBe(country);
      for (const a of answers) expect(a.flag).toBe(CODES[a.en]);
    } else expect(said[0]).toBe(capitalOf ? CAPITALS[capitalOf] : OTHER[text.en]);
  });
  it.each(tasks)('%s has 3 or 4 different answers that fit on a button, in both languages', (_, { answers }) => {
    expect([3, 4]).toContain(answers.length);
    for (const lang of ['en', 'es'] as const) {
      expect(new Set(answers.map((a) => a[lang])).size).toBe(answers.length);
      for (const a of answers) if (!a.flag) for (const word of a[lang].split(' ')) expect(word.length).toBeLessThanOrEqual(11);
    }
  });
  it('explanations are short enough for the big screen', () => {
    for (const q of GEOGRAPHY) for (const lang of ['en', 'es'] as const) expect(q.why[lang].length).toBeLessThanOrEqual(82);
  });
  it('has 26 different questions, about half of them with flags, and 4 to sort', () => {
    expect(new Set(GEOGRAPHY.map((q) => q.id)).size).toBe(26);
    expect(GEOGRAPHY.filter((q) => q.kind === 'sort')).toHaveLength(4);
    expect(GEOGRAPHY.filter((q) => q.flag || q.answers[0].flag)).toHaveLength(12);
  });
  it('there is a picture of every flag', () => {
    expect(FLAGS.length).toBeGreaterThan(25);
    for (const code of FLAGS) expect(hasFlag(code), code).toBe(true);
  });
  it('flags stay with their question and answers when shuffled', () => {
    for (const round of prepare(GEOGRAPHY, 26)) {
      const q = GEOGRAPHY.find((o) => o.id === round.id)!;
      expect(round.main.flag).toBe(q.flag);
      expect(round.main.options.map((o) => o.label.flag).sort()).toEqual(q.answers.map((a) => a.flag).sort());
    }
  });
});
