import { describe, expect, it } from 'vitest';
import { Ghost, loadRecords, saveRecords } from '../src/match/ghost';
import { Match } from '../src/match/match';
import { prepare } from '../src/quiz/prepare';
import type { Question } from '../src/quiz/types';

const same = (s: string) => ({ en: s, es: s });
const q: Question = {
  id: 'q', kind: 'pick', text: same('?'), why: same('!'), answers: ['1', '2', '3'].map(same),
  next: { kind: 'pick', text: same('?'), answers: ['1', '2'].map(same) },
};
function run(record: Record<string, { ms: number; right: boolean }>, step?: (m: Match, t: number) => void) {
  const m = new Match([{ id: 'me', name: 'Me' }, { id: 'ghost', name: 'G', ghost: true }], prepare([q], 1));
  const ghost = new Ghost('ghost', record);
  let t = 0;
  m.start(0);
  const seen: string[] = [];
  for (; m.view.phase !== 'end' && t < 120000; t += 20) {
    m.tick(t);
    ghost.update(m, t);
    step?.(m, t);
    const now = m.view.phase + ':' + (m.view.askedTo ?? '') + ':' + (m.view.outcome ?? '');
    if (seen.at(-1) !== now) seen.push(now);
  }
  return { m, seen };
}

describe('ghost', () => {
  it('repeats a saved right answer', () => {
    const { m } = run({ q: { ms: 1500, right: true } });
    expect(m.view.scores).toEqual({ me: 0, ghost: 100 });
    expect(m.records('ghost')).toEqual({ q: { ms: 1500, right: true } });
  });
  it('repeats a saved miss, leaving a steal open', () => {
    const { m, seen } = run({ q: { ms: 1500, right: false } });
    expect(m.view.scores.ghost).toBe(0);
    expect(seen.some((s) => s.startsWith('steal'))).toBe(true);
  });
  it('steals after a miss only if it knew the answer', () => {
    const miss = (m: Match, t: number) => {
      if (m.view.phase === 'buzz') m.buzz('me', m.view.openedAt + 1, t);
      if (m.view.phase === 'answer' && m.view.askedTo === 'me') m.answer('me', [], t);
    };
    expect(run({ q: { ms: 3000, right: true } }, miss).m.view.scores.ghost).toBe(50);
    expect(run({ q: { ms: 3000, right: false } }, miss).m.view.scores.ghost).toBe(0);
  });
  it('has its own pace for questions nobody has played, the same each time', () => {
    const a = run({}).m.records('ghost');
    expect(a.q.ms).toBeGreaterThan(2000);
    expect(a.q.ms).toBeLessThan(9000);
    expect(run({}).m.records('ghost')).toEqual(a);
  });
});

describe('saved results', () => {
  const store = (value: string | null) => ({ value, getItem() { return this.value; }, setItem(_: string, v: string) { this.value = v; } });
  it('come back, keeping older questions', () => {
    const s = store(null);
    saveRecords('maths', { a: { ms: 900, right: true } }, s);
    saveRecords('maths', { b: { ms: 800, right: false } }, s);
    expect(loadRecords('maths', s)).toEqual({ a: { ms: 900, right: true }, b: { ms: 800, right: false } });
  });
  it.each([null, 'not json', '[]', '7', '{"a":{"ms":"x","right":true},"b":{"ms":-5,"right":true},"c":null}'])('damaged data %s is ignored', (v) => {
    expect(loadRecords('maths', store(v))).toEqual({});
  });
  it('a browser that blocks storage does not stop the game', () => {
    const broken = { getItem() { throw new Error('no'); }, setItem() { throw new Error('no'); } };
    expect(loadRecords('maths', broken as never)).toEqual({});
    expect(() => saveRecords('maths', {}, broken as never)).not.toThrow();
  });
});

it('a browser that refuses even to look at storage does not stop the game', () => {
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('blocked'); } });
  try {
    expect(() => loadRecords('maths')).not.toThrow();
  } finally {
    Reflect.deleteProperty(globalThis, 'localStorage');
  }
});
