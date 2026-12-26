import { beforeEach, describe, expect, it } from 'vitest';
import { BothHands } from '../src/hands/both';
import { NO_HAND, type HandState } from '../src/hands/types';
import { STAGE_ASPECT, World, type StageEvent } from '../src/stage/layout';
import { FRAME, fakeHand, frame } from './fakeHand';

const hand = (x: number, y: number, grabbing: boolean, visible = true): HandState => ({ ...NO_HAND, visible, x, y, grabbing });
const OPEN = false;
const FIST = true;

describe('passing a block from one hand to the other', () => {
  let world: World;
  let events: StageEvent[];
  const both = (a: HandState, b: HandState, times = 1) => {
    events = [];
    for (let i = 0; i < times; i++) events.push(...world.update(a, 0), ...world.update(b, 1));
  };
  const block = () => world.blocks.get('b')!;
  const heldNear = (x: number) => block().held && Math.abs(block().x - x) < 1e-9;
  beforeEach(() => {
    world = new World();
    world.placeBlock('b', 0.2, 0.3);
    both(hand(0.2, 0.3, OPEN), hand(0.7, 0.4, OPEN));
    both(hand(0.2, 0.3, FIST), hand(0.7, 0.4, OPEN));
    both(hand(0.45, 0.4, FIST), hand(0.55, 0.4, OPEN));
    expect(heldNear(0.45)).toBe(true);
  });
  const carriedOnByTheOther = () => {
    both(hand(0.2, 0.4, OPEN), hand(0.7, 0.45, FIST));
    expect(heldNear(0.7)).toBe(true);
    both(hand(0.2, 0.4, OPEN), hand(0.82, 0.6, FIST));
    both(hand(0.2, 0.4, OPEN), hand(0.82, 0.6, OPEN));
    expect(block().slot).toBe('ring');
  };

  it('the other hand closes on it and takes it', () => {
    both(hand(0.45, 0.4, FIST), hand(0.55, 0.4, FIST));
    expect(heldNear(0.55)).toBe(true);
    expect(events).toEqual([{ type: 'grab', id: 'b' }]);
    both(hand(0.45, 0.4, FIST), hand(0.6, 0.4, FIST), 5); // the first hand has not opened yet
    expect(heldNear(0.6)).toBe(true);
    carriedOnByTheOther();
  });
  it('the first hand lets go a moment too early', () => {
    both(hand(0.45, 0.4, OPEN), hand(0.55, 0.4, OPEN), 8);
    expect(events).toEqual([]);
    both(hand(0.45, 0.4, OPEN), hand(0.55, 0.4, FIST));
    carriedOnByTheOther();
  });
  it('the other hand was closed already', () => {
    both(hand(0.45, 0.4, FIST), hand(0.9, 0.4, FIST));
    both(hand(0.45, 0.4, FIST), hand(0.55, 0.4, FIST));
    expect(heldNear(0.45)).toBe(true);
    both(hand(0.45, 0.4, OPEN), hand(0.55, 0.4, FIST));
    carriedOnByTheOther();
  });
  it('the first hand disappears behind the other', () => {
    both(hand(0.45, 0.4, OPEN, false), hand(0.55, 0.4, FIST));
    carriedOnByTheOther();
  });
  it('a hand that is hidden for a moment and comes back closed still has it', () => {
    both(hand(0.45, 0.4, OPEN, false), hand(0.55, 0.4, OPEN), 30);
    both(hand(0.35, 0.7, FIST), hand(0.8, 0.4, OPEN)); // far from the block's own place, too
    expect(heldNear(0.35)).toBe(true);
  });
  it('and back again', () => {
    both(hand(0.45, 0.4, FIST), hand(0.55, 0.4, FIST));
    both(hand(0.45, 0.4, OPEN), hand(0.55, 0.4, FIST));
    both(hand(0.45, 0.4, FIST), hand(0.55, 0.4, FIST));
    expect(heldNear(0.45)).toBe(true);
  });
  it('an open hand that never closes does not keep it', () => {
    both(hand(0.45, 0.4, OPEN), hand(0.55, 0.4, OPEN), 60);
    expect(block()).toMatchObject({ held: false, slot: null, x: 0.2, y: 0.3 });
    expect(events).toEqual([{ type: 'drop', id: 'b', slot: null }]);
  });
  it('hands side by side are near enough', () => {
    both(hand(0.38, 0.4, FIST), hand(0.62, 0.4, FIST)); // as measured with the real tracker
    expect(heldNear(0.62)).toBe(true);
  });
  it('a hand far away gets nothing', () => {
    both(hand(0.45, 0.4, FIST), hand(0.8, 0.4, FIST));
    expect(heldNear(0.45)).toBe(true);
    both(hand(0.45, 0.4, OPEN), hand(0.8, 0.4, FIST));
    expect(block().held).toBe(false);
  });
  it('a free block that is nearer comes first', () => {
    world.placeBlock('c', 0.56, 0.4);
    both(hand(0.45, 0.4, FIST), hand(0.55, 0.4, FIST));
    expect(heldNear(0.45)).toBe(true);
    expect(world.blocks.get('c')!.held).toBe(true);
  });
  it('over the ring it still goes into the ring', () => {
    both(hand(0.82, 0.6, FIST), hand(0.9, 0.6, OPEN));
    both(hand(0.82, 0.6, OPEN), hand(0.9, 0.6, OPEN));
    expect(block().slot).toBe('ring');
  });
  it('nothing is passed while blocks are locked', () => {
    world.locked = true;
    both(hand(0.45, 0.4, FIST), hand(0.55, 0.4, FIST));
    expect(block().held).toBe(false);
  });
});

describe('hands that meet in front of the camera', () => {
  /** How far apart they are in the game, in stage heights, for hands `apart` hand lengths from each other. */
  const gap = (apart: number, size: number) => {
    const both = new BothHands();
    let hands: HandState[] = [];
    const dx = (apart * size) / (4 / 3) / 2;
    for (let i = 0; i < 20; i++) hands = both.update(frame(i * FRAME, fakeHand({ x: 0.5 - dx, size }), fakeHand({ x: 0.5 + dx, size })));
    expect(hands.every((h) => h.visible)).toBe(true);
    return Math.abs(hands[0].x - hands[1].x) * STAGE_ASPECT;
  };
  it.each([0.12, 0.2, 0.28])('meet in the game too, sitting far or near (hand size %s)', (size) => {
    expect(gap(1.1, size)).toBeLessThan(0.24);
  });
  it('do not jump when one goes out of sight behind the other', () => {
    const both = new BothHands();
    let hands: HandState[] = [];
    const pair = [fakeHand({ x: 0.42, size: 0.2 }), fakeHand({ x: 0.6, size: 0.2 })];
    for (let i = 0; i < 20; i++) hands = both.update(frame(i * FRAME, ...pair));
    for (let i = 20; i < 50; i++) {
      const before = hands[1].x;
      hands = both.update(frame(i * FRAME, pair[1]));
      expect(Math.abs(hands[1].x - before)).toBeLessThan(0.03);
    }
    expect(hands[0].visible).toBe(false);
  });
  it('still reach the whole stage when apart, and get there smoothly', () => {
    expect(gap(3.2, 0.2)).toBeGreaterThan(0.95);
    const gaps = [1, 1.4, 1.8, 2.2, 2.6, 3, 3.4].map((a) => gap(a, 0.2));
    gaps.slice(1).forEach((g, i) => {
      expect(g).toBeGreaterThan(gaps[i]);
      expect(g - gaps[i]).toBeLessThan(0.45);
    });
  });
});
