import { describe, expect, it } from 'vitest';
import { DWELL_MS, Dwell } from '../src/input/dwell';

/** Points at each target for some ms, a picture every 33 ms, and returns what was picked. */
const run = (...steps: [string | null, number][]) => {
  const dwell = new Dwell<string>();
  const picked: string[] = [];
  let t = 1000;
  for (const [target, ms] of steps)
    for (const end = t + ms; t < end; t += 33) {
      const got = dwell.update(target, t);
      if (got) picked.push(got);
    }
  return picked;
};

describe('Dwell', () => {
  it('picks what you hold on, once', () => expect(run(['a', DWELL_MS * 4])).toEqual(['a']));
  it('does not pick what you only pass over', () => expect(run(['a', DWELL_MS / 2], ['b', DWELL_MS / 2], ['c', DWELL_MS / 2])).toEqual([]));
  it('forgives a short wobble off the button', () => expect(run(['a', DWELL_MS * 0.6], [null, 100], ['a', DWELL_MS * 0.6])).toEqual(['a']));
  it('starts again after a real break', () => expect(run(['a', DWELL_MS * 0.6], [null, 500], ['a', DWELL_MS * 0.6])).toEqual([]));
  it('a wobble does not pick the same thing twice', () => expect(run(['a', DWELL_MS * 1.5], [null, 100], ['a', DWELL_MS * 1.5])).toEqual(['a']));
  it('can pick the same thing again after leaving it', () => expect(run(['a', DWELL_MS * 1.5], [null, 500], ['a', DWELL_MS * 1.5])).toEqual(['a', 'a']));
  it('a frozen camera does not count as holding', () => {
    const dwell = new Dwell<string>();
    dwell.update('a', 0);
    expect(dwell.update('a', 5000)).toBeNull();
  });
  it('shows how far along it is', () => {
    const dwell = new Dwell<string>();
    for (let t = 0; t <= DWELL_MS / 2; t += 10) dwell.update('a', t);
    expect(dwell.progress).toBeCloseTo(0.5, 1);
    expect(dwell.target).toBe('a');
  });
});
