import { beforeEach, describe, expect, it } from 'vitest';
import { NO_HAND, type HandState } from '../src/hands/types';
import { BUZZER, HOLD_LIFT, World, SLOT } from '../src/stage/layout';

const hand = (o: Partial<HandState>): HandState => ({ ...NO_HAND, visible: true, ...o });

let w: World;
beforeEach(() => {
  w = new World();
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
    expect(w.blocks.get('a')).toMatchObject({ x: 0.6, y: 0.3 - HOLD_LIFT, held: true });
  });
  it('a hand already closed picks up the block it reaches', () => {
    w.update(hand({ x: 0.6, grabbing: true }));
    expect(w.update(hand({ x: 0.2, y: 0.4, grabbing: true }))).toEqual([{ type: 'grab', id: 'a' }]);
  });
  it('picks the nearest of two blocks', () => {
    w.placeBlock('b', 0.26, 0.4);
    w.update(hand({ x: 0.25, y: 0.4 }));
    expect(w.update(hand({ x: 0.25, y: 0.4, grabbing: true }))).toEqual([{ type: 'grab', id: 'b' }]);
  });
  it('opening over the slot drops it in and it stays there', () => {
    grabA();
    w.update(hand({ x: SLOT.x, y: SLOT.y + HOLD_LIFT, grabbing: true }));
    expect(w.update(hand({ x: SLOT.x, y: SLOT.y + HOLD_LIFT }))).toEqual([{ type: 'drop', id: 'a', slot: 'ring' }]);
    expect(w.blocks.get('a')).toMatchObject({ x: SLOT.x, y: SLOT.y, held: false });
  });
  it('opening elsewhere sends it home', () => {
    grabA();
    w.update(hand({ x: 0.5, y: 0.2, grabbing: true }));
    expect(w.update(hand({ x: 0.5, y: 0.2 }))).toEqual([{ type: 'drop', id: 'a', slot: null }]);
    expect(w.blocks.get('a')).toMatchObject({ x: 0.2, y: 0.4, held: false });
  });
  it('losing the hand sends it home, even over the slot', () => {
    grabA();
    w.update(hand({ x: SLOT.x, y: SLOT.y + HOLD_LIFT, grabbing: true }));
    expect(w.update(hand({ x: SLOT.x, y: SLOT.y + HOLD_LIFT, visible: false }))).toEqual([{ type: 'drop', id: 'a', slot: null }]);
    expect(w.blocks.get('a')).toMatchObject({ x: 0.2, y: 0.4 });
  });
  it('removing a held block leaves the hand empty', () => {
    grabA();
    w.removeBlock('a');
    expect(w.update(hand({ grabbing: true, slam: { t: 1, x: BUZZER.x } }))).toEqual([{ type: 'press', t: 1 }]);
  });
});

describe('several answer places', () => {
  const carry = (id: string, slot: string) => {
    const b = w.blocks.get(id)!;
    const to = w.slots.find((s) => s.id === slot)!;
    w.update(hand({ x: b.x, y: b.y }));
    w.update(hand({ x: b.x, y: b.y, grabbing: true }));
    w.update(hand({ x: to.x, y: to.y + HOLD_LIFT, grabbing: true }));
    return w.update(hand({ x: to.x, y: to.y + HOLD_LIFT }));
  };
  beforeEach(() => {
    w.slots = [{ id: '1', x: 0.3, y: 0.75 }, { id: '2', x: 0.7, y: 0.75 }];
    w.placeBlock('b', 0.6, 0.4);
  });
  it('reads the blocks in the order of the places', () => {
    carry('a', '2');
    expect(w.inSlots()).toEqual([null, 'a']);
    carry('b', '1');
    expect(w.inSlots()).toEqual(['b', 'a']);
  });
  it('a block put on a taken place sends the other one home', () => {
    carry('a', '1');
    expect(carry('b', '1')).toEqual([{ type: 'drop', id: 'b', slot: '1' }]);
    expect(w.inSlots()).toEqual(['b', null]);
    expect(w.blocks.get('a')).toMatchObject({ x: 0.2, y: 0.4 });
  });
  it('a placed block can be taken out again', () => {
    carry('a', '1');
    carry('a', '2');
    expect(w.inSlots()).toEqual([null, 'a']);
  });
  it('locked blocks cannot be taken, and locking drops what is held', () => {
    w.locked = true;
    expect(grabA()).toEqual([]);
    w.locked = false;
    grabA();
    w.locked = true;
    expect(w.update(hand({ x: 0.3, y: 0.75 + HOLD_LIFT, grabbing: true }))).toEqual([{ type: 'drop', id: 'a', slot: null }]);
    expect(w.blocks.get('a')).toMatchObject({ x: 0.2, y: 0.4, held: false });
  });
});

describe('two hands at once', () => {
  it('each carries its own block, and neither can take the other one', () => {
    w.placeBlock('b', 0.7, 0.4);
    const left = hand({ x: 0.2, y: 0.4 });
    const right = hand({ x: 0.7, y: 0.4 });
    w.update(left, 0);
    w.update(right, 1);
    expect(w.update({ ...left, grabbing: true }, 0)).toEqual([{ type: 'grab', id: 'a' }]);
    expect(w.update({ ...right, grabbing: true }, 1)).toEqual([{ type: 'grab', id: 'b' }]);
    w.update({ ...left, x: 0.3, grabbing: true }, 0);
    expect(w.blocks.get('a')!.x).toBeCloseTo(0.3);
    expect(w.blocks.get('b')!.x).toBeCloseTo(0.7);
    expect(w.update({ ...left, x: 0.3 }, 0)).toEqual([{ type: 'drop', id: 'a', slot: null }]);
    expect(w.blocks.get('b')!.held).toBe(true);
  });
  it('a block in one hand is never grabbed by the other from far away', () => {
    w.update(hand({ x: 0.2, y: 0.4 }), 0);
    w.update(hand({ x: 0.2, y: 0.4, grabbing: true }), 0);
    w.update(hand({ x: 0.6, y: 0.4 }), 1);
    expect(w.update(hand({ x: 0.6, y: 0.4, grabbing: true }), 1)).toEqual([]);
    expect(w.blocks.get('a')!.x).toBeCloseTo(0.2);
  });
});
