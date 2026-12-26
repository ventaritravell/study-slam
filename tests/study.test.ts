import { describe, expect, it } from 'vitest';
import { prepare } from '../src/quiz/prepare';
import { FEWEST, LONGEST, readReply, request, tidyDraft, toQuestions } from '../src/study/draft';
import { findPairs, languageOf, makeQuiz, sentencesOf } from '../src/study/make';
import { lines, tidy } from '../src/study/read';
import { loadChosen, loadQuizzes, saveChosen, saveQuizzes } from '../src/study/shelf';

const steady = () => {
  let s = 7;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

const ENGLISH = `The water cycle

Evaporation is the change of liquid water into an invisible gas. Condensation is the change of water vapour into small drops. Precipitation is the water that falls from clouds as rain or snow. Transpiration is the loss of water through the leaves of plants. An aquifer is a layer of rock that holds water underground.

In 1580, Bernard Palissy wrote that rivers come from rain alone. The Amazon carries more water than any other river. Glaciers hold about 69 percent of the fresh water. However, it takes a long time to melt them.

Most rain falls over the Pacific. Scientists in Brazil measure the Amazon every day. Ships cross the Atlantic with instruments from Norway. The rain in Brazil comes from the Atlantic. The snow in Norway feeds the rivers of the north.`;

const SPANISH = `La evaporación es el paso del agua líquida a un gas invisible. La condensación es el paso del vapor de agua a pequeñas gotas. La precipitación es el agua que cae de las nubes como lluvia o nieve. La transpiración es la pérdida de agua por las hojas de las plantas. Un acuífero es una capa de roca que guarda agua bajo tierra. En 1580, Bernard Palissy escribió que los ríos nacen solo de la lluvia.`;

const good = (drafts: ReturnType<typeof makeQuiz>) => {
  for (const d of drafts) {
    expect(new Set(d.answers.map((a) => a.toLowerCase())).size).toBe(4);
    expect(d.ask.length).toBeLessThanOrEqual(LONGEST.ask);
    for (const a of d.answers) expect(a.length).toBeLessThanOrEqual(LONGEST.answer);
    if (!d.sort) expect(d.ask.toLowerCase()).not.toContain(d.answers[0].toLowerCase());
    expect(tidyDraft(d)).toEqual(d);
  }
};

describe('questions from a text', () => {
  it('asks what something is, in English and in Spanish', () => {
    const en = makeQuiz(ENGLISH, 24, steady());
    good(en);
    expect(en.find((d) => d.answers[0] === 'Evaporation')?.ask).toBe('Which of these is the change of liquid water into an invisible gas?');
    expect(en.length).toBeGreaterThanOrEqual(FEWEST);
    const es = makeQuiz(SPANISH, 24, steady());
    good(es);
    expect(es.find((d) => d.answers[0] === 'Evaporación')?.ask).toBe('Es el paso del agua líquida a un gas invisible. ¿Qué es?');
  });

  it('takes the wrong answers from other words that the text explains', () => {
    const d = makeQuiz(ENGLISH, 24, steady()).find((q) => q.answers[0] === 'Evaporation')!;
    for (const wrong of d.answers.slice(1)) expect(['Condensation', 'Precipitation', 'Transpiration', 'Aquifer']).toContain(wrong);
  });

  it('shows the sentence it came from', () => {
    for (const d of makeQuiz(ENGLISH, 24, steady())) expect(ENGLISH).toContain(d.why.replace(/…$/, ''));
  });

  it('hides a year among years nearby', () => {
    const d = makeQuiz(ENGLISH, 24, steady()).find((q) => q.answers[0] === '1580' || q.answers[0] === 'Bernard Palissy')!;
    expect(d.ask).toContain('____');
  });

  it('never asks about a sentence that leans on the one before', () => {
    expect(makeQuiz(ENGLISH, 50, steady()).some((d) => /it takes a long time/.test(d.ask))).toBe(false);
  });

  it('turns lists into questions: words, meanings and things to put in order', () => {
    const list = 'France: Paris\nSpain: Madrid\nItaly: Rome\nPortugal: Lisbon\nGreece: Athens';
    expect(findPairs(list)).toHaveLength(5);
    const drafts = makeQuiz(list, 24, steady());
    good(drafts);
    expect(drafts.find((d) => d.answers[0] === 'Paris')?.ask).toBe('France: …?');
    const dated = makeQuiz('Telephone - 1876\nRadio - 1895\nTelevision - 1927\nSteam engine - 1712', 24, steady()).find((d) => d.sort)!;
    expect(dated.answers).toEqual(['Steam engine', 'Telephone', 'Radio', 'Television']);
  });

  it('reads ordinary writing with a few colons as writing', () => {
    expect(findPairs('Dear all: we meet at five.\nThe school is on the corner and has a garden\nPlease bring: pens and paper')).toHaveLength(0);
  });

  it('leaves out the list of books at the end', () => {
    const drafts = makeQuiz(`${ENGLISH}\n\nReferences\n\nSmith, John was a writer in London in 1999. The Book of Rain is the best book about rain ever made.`, 50, steady());
    expect(JSON.stringify(drafts)).not.toContain('1999');
  });

  it('gives up quietly when there is nothing to ask', () => {
    for (const text of ['', 'hello', '12 34 56\n\n!!!', 'lol '.repeat(4000), '😀'.repeat(500)]) expect(makeQuiz(text, 24, steady())).toEqual([]);
  });

  it('is quick with a whole book', () => {
    const book = Array.from({ length: 900 }, (_, i) => ENGLISH.replaceAll('Amazon', `Amazon${'abcdefghij'[i % 10]}`)).join('\n\n');
    const from = performance.now();
    makeQuiz(book, 24, steady());
    expect(performance.now() - from).toBeLessThan(6000);
  });

  it('tells the language', () => {
    expect([languageOf(ENGLISH), languageOf(SPANISH)]).toEqual(['en', 'es']);
  });
});

describe('text from a page', () => {
  it('joins lines and words that were cut by the edge of the page', () => {
    expect(sentencesOf('Plants make their own food with the en-\nergy that comes from the light of the sun.')).toEqual(['Plants make their own food with the energy that comes from the light of the sun.']);
  });
  it('drops headings, page numbers and titles that repeat', () => {
    const page = (n: number) => `Biology for everyone\nThe roots of a plant take water from the soil number ${'abc'[n]}.\n${n}\n`;
    expect(sentencesOf(page(0) + page(1) + page(2) + 'Biology for everyone')).toHaveLength(3);
  });
  it('is not fooled by short forms', () => {
    expect(sentencesOf('The doctor was called Dr. Smith and worked in London for years.')).toHaveLength(1);
  });
  it('leaves an empty line between paragraphs of a PDF', () => {
    const at = (str: string, y: number) => ({ str, hasEOL: true, height: 10, transform: [1, 0, 0, 1, 0, y] });
    expect(lines([at('one', 100), at('two', 88), at('three', 60)])).toBe('one\ntwo\n\nthree\n');
  });
  it('tidies strange spaces', () => expect(tidy('a\u00a0 b\r\n\r\n\r\n\r\nc\u00ad')).toBe('a b\n\nc'));
});

describe('drafts', () => {
  it('refuses what cannot be played', () => {
    for (const bad of [null, 5, 'x', {}, { ask: 'Why?', answers: [] }, { ask: 'Why?', answers: ['a', 'A'] }, { ask: '', answers: ['a', 'b'] }, { ask: 'Why?', answers: ['', 'b', 'c'] }]) expect(tidyDraft(bad)).toBeNull();
  });
  it('become rounds of a match', () => {
    const drafts = makeQuiz(ENGLISH, 24, steady());
    const rounds = prepare(toQuestions(drafts, 'mine'), 8, steady());
    expect(rounds.length).toBe(Math.min(8, drafts.length));
    for (const { main } of rounds) expect(main.options.map((o) => o.id)).toEqual(expect.arrayContaining(main.right));
  });
  it('are read from the answer of an AI chat, however it is decorated', () => {
    const reply = `Sure! Here you go:\n\n**Q: What is H2O?**\n- **RIGHT:** Water\n- WRONG: Salt\n- WRONG: Air\n- WRONG: Gold\nWHY: Two atoms of hydrogen and one of oxygen.\n\n2. Q: Broken one\nWRONG: a\n\nQ1: Where do fish live?\r\nRIGHT: In water\r\nWRONG: In trees`;
    const drafts = readReply(reply);
    expect(drafts.map((d) => d.answers[0])).toEqual(['Water', 'In water']);
    expect(drafts[0]).toEqual({ ask: 'What is H2O?', answers: ['Water', 'Salt', 'Air', 'Gold'], why: 'Two atoms of hydrogen and one of oxygen.' });
  });
  it('reads back its own example and keeps a long text short', () => {
    expect(readReply(request('x', 'en'))).toHaveLength(1);
    expect(readReply(request('x', 'es'))).toHaveLength(1);
    expect(request('word '.repeat(50000), 'en').length).toBeLessThan(27000);
  });
});

describe('the shelf', () => {
  const memory = () => {
    const kept = new Map<string, string>();
    return { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) };
  };
  const drafts = makeQuiz(ENGLISH, 24, steady());
  it('keeps quizzes and which one is chosen', () => {
    const store = memory();
    const quizzes = [{ id: 'a', name: 'Water', drafts }];
    expect(saveQuizzes(quizzes, store)).toBe(true);
    expect(loadQuizzes(store)).toEqual(quizzes);
    saveChosen('a', store);
    expect(loadChosen(quizzes, store)).toBe('a');
    expect(loadChosen([], store)).toBe('');
  });
  it('survives a broken store', () => {
    const store = memory();
    for (const bad of ['{', '5', 'null', '[1,null,{"id":"a"}]', '[{"id":"a","name":"x","drafts":[{}]}]']) {
      store.setItem('study-slam:quizzes', bad);
      expect(loadQuizzes(store)).toEqual([]);
    }
    expect(saveQuizzes([], { getItem: () => null, setItem: () => { throw new Error('full'); } })).toBe(false);
  });
});
