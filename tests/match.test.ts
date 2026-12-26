import { beforeEach, describe, expect, it } from 'vitest';
import { Match, type Player } from '../src/match/match';
import { prepare } from '../src/quiz/prepare';
import type { Question } from '../src/quiz/types';

const same = (s: string) => ({ en: s, es: s });
const question = (id: string, kind: 'pick' | 'sort' = 'pick'): Question => ({
  id, kind, text: same('Q ' + id), why: same('because'), answers: ['1', '2', '3'].map(same),
  next: { kind, text: same('N ' + id), answers: ['4', '5', '6'].map(same) },
});
const A: Player = { id: 'a', name: 'Ana' };
const B: Player = { id: 'b', name: 'Bo' };
const C: Player = { id: 'c', name: 'Cy' };
const GHOST: Player = { id: 'g', name: 'Ghost', ghost: true };

let m: Match;
let t: number;
/** Lets time pass in small steps, stopping early when the phase changes. */
const until = (phase: string, max = 60000) => {
  const end = t + max;
  while (m.view.phase !== phase && t < end) m.tick((t += 20));
  expect(m.view.phase).toBe(phase);
};
const wait = (ms: number) => {
  for (const end = t + ms; t < end; ) m.tick((t += 20));
};
const begin = (players: Player[], n = 2, kind: 'pick' | 'sort' = 'pick') => {
  const rounds = prepare(Array.from({ length: n }, (_, i) => question('q' + i, kind)), n, () => 0.4);
  m = new Match(players, rounds);
  t = 1000;
  m.start(t);
};
const buzz = (id: string, reaction = 500) => m.buzz(id, m.view.openedAt + reaction, t);
const right = (id: string) => m.answer(id, m.view.task!.right, t);
const wrong = (id: string) => m.answer(id, [m.view.task!.options.find((o) => o.id !== m.view.task!.right[0])!.id], t);

describe('a question', () => {
  beforeEach(() => begin([A, B]));

  it('is read first, then buzzers open, and closes after 15 s without a buzz', () => {
    expect(m.view).toMatchObject({ phase: 'read', index: 0 });
    until('buzz');
    const opened = t;
    until('reveal');
    expect(t - opened).toBeGreaterThanOrEqual(14980);
    expect(t - opened).toBeLessThan(15100);
    expect(m.view.outcome).toBe('nobody');
  });
  it('a right answer is worth 100', () => {
    until('buzz');
    wait(500);
    buzz('a');
    until('answer');
    expect(m.view.askedTo).toBe('a');
    right('a');
    expect(m.view).toMatchObject({ phase: 'reveal', outcome: 'right', by: 'a' });
    expect(m.view.scores).toEqual({ a: 100, b: 0 });
  });
  it('the shortest reaction wins even when it arrives second', () => {
    until('buzz');
    wait(600);
    buzz('a', 550);
    wait(100);
    buzz('b', 480);
    until('answer');
    expect(m.view.askedTo).toBe('b');
  });
  it('an early slam is ignored and locks that player for half a second', () => {
    until('buzz');
    m.buzz('a', m.view.openedAt - 10, t);
    expect(m.view.early).toBe('a');
    wait(300);
    buzz('a', 300);
    wait(400);
    expect(m.view.phase).toBe('buzz');
    wait(200);
    buzz('a', 900);
    until('answer');
    expect(m.view.askedTo).toBe('a');
  });
  it('a slam while still reading is early too, and does not open anything', () => {
    m.buzz('a', t, t);
    expect(m.view).toMatchObject({ phase: 'read', early: 'a' });
  });
  it('gives 12 s to pick; running out counts as a miss and loses no points', () => {
    until('buzz');
    buzz('a');
    until('answer');
    const from = t;
    until('steal');
    expect(t - from).toBeGreaterThanOrEqual(11980);
    expect(t - from).toBeLessThan(12100);
    expect(m.view.scores.a).toBe(0);
  });
  it('answers from anyone else, or at any other time, do nothing', () => {
    until('buzz');
    right('a');
    expect(m.view.phase).toBe('buzz');
    buzz('a');
    until('answer');
    right('b');
    expect(m.view).toMatchObject({ phase: 'answer', scores: { a: 0, b: 0 } });
  });
});

describe('stealing', () => {
  it('one steal for 50, open to everyone except the player who missed', () => {
    begin([A, B, C]);
    until('buzz');
    buzz('a');
    until('answer');
    wrong('a');
    expect(m.view.phase).toBe('steal');
    buzz('a', 100);
    buzz('b', 900);
    buzz('c', 400);
    until('answer');
    expect(m.view.askedTo).toBe('c');
    right('c');
    expect(m.view.scores).toEqual({ a: 0, b: 0, c: 50 });
  });
  it('a failed steal ends the question without a teach moment', () => {
    begin([A, B, C]);
    until('buzz');
    buzz('a');
    until('answer');
    wrong('a');
    buzz('b');
    until('answer');
    wrong('b');
    expect(m.view).toMatchObject({ phase: 'reveal', outcome: 'wrong' });
    until('read');
    expect(m.view.index).toBe(1);
  });
});

describe('teach moment with friends', () => {
  const missAndSteal = () => {
    until('buzz');
    buzz('a');
    until('answer');
    wrong('a');
    buzz('b');
    until('answer');
    right('b');
    until('teach');
  };
  it('lasts 20 s, then the learner alone answers the follow-up and both get 50', () => {
    begin([A, B]);
    missAndSteal();
    expect(m.view).toMatchObject({ learner: 'a', teacher: 'b' });
    const from = t;
    until('followup');
    expect(t - from).toBeGreaterThanOrEqual(19980);
    expect(m.view.askedTo).toBe('a');
    expect(m.view.task!.text.en).toBe('N q0');
    right('a');
    expect(m.view.scores).toEqual({ a: 50, b: 100 });
    until('read');
  });
  it('can be skipped by teacher or learner, not by others', () => {
    begin([A, B, C]);
    missAndSteal();
    wait(1000);
    m.skip('c', t);
    expect(m.view.phase).toBe('teach');
    m.skip('b', t);
    expect(m.view.phase).toBe('followup');
  });
  it('happens at most three times a match', () => {
    begin([A, B], 5);
    for (let i = 0; i < 3; i++) {
      missAndSteal();
      until('followup');
      until('read');
    }
    until('buzz');
    buzz('a');
    until('answer');
    wrong('a');
    buzz('b');
    until('answer');
    right('b');
    until('read');
    expect(m.view.index).toBe(4);
  });
  it('does not happen when the first answer is right', () => {
    begin([A, B]);
    until('buzz');
    buzz('b');
    until('answer');
    right('b');
    until('read');
    expect(m.view.index).toBe(1);
  });
});

describe('playing alone', () => {
  it('a miss leads to the explanation and then the follow-up for 50, whatever the ghost does', () => {
    begin([A, GHOST]);
    until('buzz');
    buzz('a');
    until('answer');
    wrong('a');
    until('reveal');
    until('followup');
    right('a');
    expect(m.view.scores).toEqual({ a: 50, g: 0 });
  });
  it('the ghost never gets a follow-up', () => {
    begin([A, GHOST]);
    until('buzz');
    buzz('g');
    until('answer');
    wrong('g');
    until('reveal');
    until('read');
  });
  it('without anyone else there is no steal', () => {
    begin([A]);
    until('buzz');
    buzz('a');
    until('answer');
    wrong('a');
    expect(m.view.phase).toBe('reveal');
  });
});

it('questions the ghost took are worth another look too', () => {
  begin([A, GHOST], 2);
  until('buzz');
  buzz('g');
  until('answer');
  right('g');
  until('buzz');
  buzz('g');
  until('answer');
  wrong('g');
  until('end');
  expect(m.missed('a')).toHaveLength(2);
});

describe('sorting', () => {
  it('gives 15 s and needs the whole order right', () => {
    begin([A], 1, 'sort');
    until('buzz');
    buzz('a');
    until('answer');
    expect(m.view.endsAt - t).toBeGreaterThan(14900);
    m.answer('a', [...m.view.task!.right].reverse(), t);
    expect(m.view.outcome).toBe('wrong');
  });
});

describe('the end', () => {
  it('comes after the last question, with what each person missed and how they did', () => {
    begin([A, GHOST], 2);
    until('buzz');
    buzz('a', 700);
    until('answer');
    wrong('a');
    until('read');
    until('buzz');
    until('end', 60000);
    expect(m.missed('a').map((r) => r.id)).toEqual([m.rounds[0].id, m.rounds[1].id]);
    expect(m.records('a')).toEqual({ [m.rounds[0].id]: { ms: 700, right: false } });
  });
  it('explanations can be skipped with a slam, but not by the swing that just ended', () => {
    begin([A], 1);
    until('buzz');
    buzz('a');
    until('answer');
    right('a');
    m.skip('a', t);
    expect(m.view.phase).toBe('reveal');
    wait(1000);
    m.skip('a', t);
    expect(m.view.phase).toBe('end');
  });
});

describe('prepare', () => {
  it('shuffles questions and options, and keeps track of what is right', () => {
    const list = Array.from({ length: 16 }, (_, i) => question('q' + i, i % 2 ? 'sort' : 'pick'));
    const rounds = prepare(list, 8);
    expect(new Set(rounds.map((r) => r.id)).size).toBe(8);
    for (const r of rounds) {
      const label = (id: string) => r.main.options.find((o) => o.id === id)!.label.en;
      expect(r.main.right.map(label)).toEqual(r.main.kind === 'pick' ? ['1'] : ['1', '2', '3']);
    }
  });
  it('a sort never starts already in order', () => {
    for (let i = 0; i < 200; i++) {
      const [r] = prepare([question('q', 'sort')], 1);
      expect(r.main.options.map((o) => o.id)).not.toEqual(r.main.right);
      expect(r.next.options.map((o) => o.id)).not.toEqual(r.next.right);
    }
  });
});
