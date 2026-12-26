import { describe, expect, it } from 'vitest';
import { MATHS } from '../src/quiz/maths';
import type { Task } from '../src/quiz/types';

/** The value of an answer such as 3/4, 25%, 0.5, 0,5, €30 or 30 €. */
function value(label: string) {
  const s = label.replace('€', '').replace(',', '.').trim();
  if (s.includes('/')) return Number(s.split('/')[0]) / Number(s.split('/')[1]);
  return s.endsWith('%') ? Number(s.slice(0, -1)) / 100 : Number(s);
}
/** Works out the answer from the English question, without looking at the answers. */
function solve(text: string): number {
  const n = (s: string) => value(s);
  let m;
  if ((m = text.match(/^What is ([\d/%]+) of (\d+)\?$/))) return n(m[1]) * n(m[2]);
  if ((m = text.match(/^Which fraction is equal to ([\d/]+)\?$/))) return n(m[1]);
  if ((m = text.match(/^What is ([\d/]+) \+ ([\d/]+)\?$/))) return n(m[1]) + n(m[2]);
  if ((m = text.match(/^What is ([\d/]+) × ([\d/]+)\?$/))) return n(m[1]) * n(m[2]);
  if ((m = text.match(/^What is ([\d./]+) as a (percentage|fraction)\?$/))) return n(m[1]);
  if ((m = text.match(/costs €(\d+)\. It is now (\d+)% off/))) return Number(m[1]) * (1 - Number(m[2]) / 100);
  if ((m = text.match(/^(\d+) out of (\d+) /))) return Number(m[1]) / Number(m[2]);
  throw new Error('Cannot check: ' + text);
}
const tasks: [string, Task][] = MATHS.flatMap((q) => [[q.id, q], [q.id + ' follow-up', q.next]] as [string, Task][]);

it('has 16 different questions, 4 of them to sort', () => {
  expect(new Set(MATHS.map((q) => q.id)).size).toBe(16);
  expect(MATHS.filter((q) => q.kind === 'sort')).toHaveLength(4);
});

describe.each(tasks)('%s', (_, task) => {
  it.each(['en', 'es'] as const)('has the right answer in %s', (lang) => {
    const values = task.answers.map((a) => value(a[lang]));
    expect(values.every(Number.isFinite)).toBe(true);
    if (task.kind === 'sort') {
      for (let i = 1; i < values.length; i++) expect(values[i]).toBeGreaterThan(values[i - 1]);
    } else {
      expect(values[0]).toBeCloseTo(solve(task.text.en), 9);
      for (const other of values.slice(1)) expect(Math.abs(other - values[0])).toBeGreaterThan(1e-9);
      expect(new Set(values).size).toBe(values.length);
    }
  });
  it('has 3 or 4 short answers and the same numbers in both languages', () => {
    expect([3, 4]).toContain(task.answers.length);
    for (const a of task.answers) {
      expect(a.en.length).toBeLessThanOrEqual(8);
      expect(value(a.en)).toBe(value(a.es));
    }
    const numbers = (s: string) => (s.match(/\d+/g) ?? []).sort().join();
    expect(numbers(task.text.es)).toBe(numbers(task.text.en));
  });
});
