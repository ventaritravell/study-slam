import { beforeEach, describe, expect, it } from 'vitest';
import type { HandState } from '../src/hands/types';
import { BUZZER, PracticeWorld, SLOT } from '../src/stage/layout';

const hand = (o: Partial<HandState>): HandState => ({ visible: true, x: 0.5, y: 0.5, curl: 0, grabbing: false, slam: null, ...o });

let w: PracticeWorld;
beforeEach(() => {
  w = new PracticeWorld();
  w.placeBlock('a', 0.2, 0.4);
});
const grabA = () => {
  w.update(hand({ x: 0.2, y: 0.4 }));
  return w.update(hand({ x: 0.2, y: 0.4, grabbing: true }));
};

describe('buzzer', () => {
  it('is pressed by a slam above it, at the time of the swing', () => {
    expect(w.update(hand({ slam: { t: 42, x: BUZZER.x + 0.05 } }))).toEqual([{ type: 'press', t: 42 }]);
  });
  it('ignores a slam to the side', () => {
    expect(w.update(hand({ slam: { t: 42, x: 0.85 } }))).toEqual([]);
  });
  it('ignores a slam while carrying a block', () => {
    grabA();
    expect(w.update(hand({ grabbing: true, slam: { t: 42, x: BUZZER.x } }))).toEqual([]);
  });
});

describe('blocks', () => {
  it('closing on a block grabs it and it follows the hand', () => {
    expect(grabA()).toEqual([{ type: 'grab', id: 'a' }]);
    w.update(hand({ x: 0.6, y: 0.3, grabbing: true }));
    expect(w.blocks.get('a')).toMatchObject({ x: 0.6, y: 0.3, held: true });
  });
  it('a hand already closed does not pick blocks up in passing', () => {
    w.update(hand({ x: 0.6, grabbing: true }));
    expect(w.update(hand({ x: 0.2, y: 0.4, grabbing: true }))).toEqual([]);
  });
  it('picks the nearest of two blocks', () => {
    w.placeBlock('b', 0.26, 0.4);
    w.update(hand({ x: 0.25, y: 0.4 }));
    expect(w.update(hand({ x: 0.25, y: 0.4, grabbing: true }))).toEqual([{ type: 'grab', id: 'b' }]);
  });
  it('opening over the slot drops it in and it stays there', () => {
    grabA();
    w.update(hand({ x: SLOT.x, y: SLOT.y, grabbing: true }));
    expect(w.update(hand({ x: SLOT.x, y: SLOT.y }))).toEqual([{ type: 'drop', id: 'a', inSlot: true }]);
    expect(w.blocks.get('a')).toMatchObject({ x: SLOT.x, y: SLOT.y, held: false });
  });
  it('opening elsewhere sends it home', () => {
    grabA();
    w.update(hand({ x: 0.5, y: 0.2, grabbing: true }));
    expect(w.update(hand({ x: 0.5, y: 0.2 }))).toEqual([{ type: 'drop', id: 'a', inSlot: false }]);
    expect(w.blocks.get('a')).toMatchObject({ x: 0.2, y: 0.4, held: false });
  });
  it('losing the hand sends it home, even over the slot', () => {
    grabA();
    w.update(hand({ x: SLOT.x, y: SLOT.y, grabbing: true }));
    expect(w.update(hand({ x: SLOT.x, y: SLOT.y, visible: false }))).toEqual([{ type: 'drop', id: 'a', inSlot: false }]);
    expect(w.blocks.get('a')).toMatchObject({ x: 0.2, y: 0.4 });
  });
  it('removing a held block leaves the hand empty', () => {
    grabA();
    w.removeBlock('a');
    expect(w.update(hand({ grabbing: true, slam: { t: 1, x: BUZZER.x } }))).toEqual([{ type: 'press', t: 1 }]);
  });
});
