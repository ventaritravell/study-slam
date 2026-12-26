import { beforeEach, describe, expect, it } from 'vitest';
import { WarmUp } from '../src/warmUp';
import type { StageEvent } from '../src/stage/layout';

let w: WarmUp;
beforeEach(() => void (w = new WarmUp()));
const choose = (id: string): StageEvent => ({ type: 'choose', id });
const press: StageEvent = { type: 'press', t: 0 };
const allColours = () => ['1', '2', '3', '4'].forEach((id) => w.see([choose(id)], false));

describe('the warm-up', () => {
  it('goes colours, red button, block, thumbs up', () => {
    expect(w.step).toBe('colours');
    allColours();
    expect(w.step).toBe('slam');
    w.see([press], false);
    expect(w.step).toBe('grab');
    w.see([{ type: 'drop', id: 'block', slot: 'ring' }], false);
    expect(w.step).toBe('sign');
    w.see([], true);
    expect(w.step).toBe('done');
  });
  it('every colour has to be found, and it remembers which ones were', () => {
    ['1', '1', '3', '1'].forEach((id) => w.see([choose(id)], false));
    expect(w.step).toBe('colours');
    expect([...w.found].sort()).toEqual(['1', '3']);
  });
  it('things done before their turn do not count', () => {
    w.see([press, { type: 'drop', id: 'block', slot: 'ring' }], true);
    allColours();
    expect(w.step).toBe('slam');
  });
  it('one hand movement finishes at most one step', () => {
    ['1', '2', '3'].forEach((id) => w.see([choose(id)], false));
    w.see([choose('4'), press], true);
    expect(w.step).toBe('slam');
  });
  it('a block that lands outside the ring does not count', () => {
    allColours();
    w.see([press], false);
    w.see([{ type: 'drop', id: 'block', slot: null }], false);
    expect(w.step).toBe('grab');
  });
  it('can be skipped', () => {
    w.skip();
    expect(w.step).toBe('done');
  });
});
