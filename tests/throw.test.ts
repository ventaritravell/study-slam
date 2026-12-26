import { beforeEach, describe, expect, it } from 'vitest';
import { NO_HAND, type HandState } from '../src/hands/types';
import { STAGE_ASPECT, World, type StageEvent } from '../src/stage/layout';
import { FRAME } from './fakeHand';

const hand = (x: number, y: number, grabbing: boolean, visible = true): HandState => ({ ...NO_HAND, visible, x, y, grabbing });
let world: World;
let t: number;
let events: StageEvent[];
let away: HandState;
const block = () => world.blocks.get('b')!;
const step = (a: HandState, b = away) => {
  t += FRAME;
  events.push(...world.update(a, 0, t), ...world.update(b, 1, t), ...world.fly(t));
};
/** Swings a held block at this speed, in stage heights per second, and lets go. The hand slows down while it opens. */
const toss = (fromX: number, fromY: number, vx: number, vy: number, ms = 200) => {
  step(hand(0.2, 0.3, false));
  step(hand(0.2, 0.3, true));
  for (let i = 0; i < 12; i++) step(hand(fromX, fromY, true));
  let [x, y] = [fromX, fromY];
  const move = (share: number, open: boolean) => {
    x += ((vx / STAGE_ASPECT) * share * FRAME) / 1000;
    y += (vy * share * FRAME) / 1000;
    step(hand(x, y, !open));
  };
  for (let i = 0; i < ms / FRAME; i++) move(1, false);
  move(0.5, false);
  move(0.2, false);
  events = [];
  move(0, true);
  return hand(x, y, false);
};
const wait = (ms: number, a: HandState, b?: HandState) => {
  for (let i = 0; i < ms / FRAME; i++) step(a, b);
};
beforeEach(() => {
  world = new World();
  world.placeBlock('b', 0.2, 0.2);
  t = 1000;
  events = [];
  away = NO_HAND;
});

describe('throwing a block', () => {
  it('towards the ring, it flies there in an arc and drops in', () => {
    const mine = toss(0.25, 0.6, 2.2, -0.9);
    expect(events).toEqual([]);
    expect(block()).toMatchObject({ held: false, slot: null });
    expect(block().flying).not.toBeNull();
    const from = block().x;
    wait(150, mine);
    expect(block().x).toBeGreaterThan(from + 0.05);
    expect(block().slot).toBeNull();
    wait(1200, mine);
    expect(block()).toMatchObject({ slot: 'ring', x: 0.82, y: 0.5, flying: null });
    expect(events).toEqual([{ type: 'drop', id: 'b', slot: 'ring' }]);
  });
  it('moves without jumps on the way', () => {
    const mine = toss(0.25, 0.6, 2.2, -0.9);
    for (let i = 0; i < 40; i++) {
      const { x, y } = block();
      step(mine);
      expect(Math.hypot((block().x - x) * STAGE_ASPECT, block().y - y)).toBeLessThan(0.2);
    }
  });
  it('the wrong way, it falls and goes back to its place', () => {
    const mine = toss(0.6, 0.5, -2.2, -0.6);
    wait(400, mine);
    expect(block().flying).not.toBeNull();
    wait(1600, mine);
    expect(block()).toMatchObject({ slot: null, x: 0.2, y: 0.2, flying: null });
    expect(events).toEqual([{ type: 'drop', id: 'b', slot: null }]);
  });
  it('never leaves the picture', () => {
    for (const [vx, vy] of [[4, 0], [-4, -3], [0, -4], [1, 4]]) {
      world.placeBlock('b', 0.2, 0.2);
      const mine = toss(0.5, 0.5, vx, vy, 100);
      for (let i = 0; i < 60; i++) {
        step(mine);
        expect(block().x).toBeGreaterThanOrEqual(0);
        expect(block().x).toBeLessThanOrEqual(1);
        expect(block().y).toBeLessThanOrEqual(0.95);
        expect(block().y).toBeGreaterThanOrEqual(0);
      }
    }
  });
  it('opening a slow hand still just lets go', () => {
    toss(0.4, 0.5, 0.5, 0);
    expect(events).toEqual([{ type: 'drop', id: 'b', slot: null }]);
  });
  it('several frames: it takes the one it was thrown at', () => {
    world.slots = [0.265, 0.5, 0.735].map((x, i) => ({ id: 's' + i, x, y: 0.75 }));
    const mine = toss(0.5, 0.4, 0, 1.6, 100);
    wait(1200, mine);
    expect(block().slot).toBe('s1');
  });
  it('it goes with the last swing, not with a quicker one back before it', () => {
    step(hand(0.2, 0.3, false));
    step(hand(0.2, 0.3, true));
    for (let i = 0; i < 12; i++) step(hand(0.5, 0.5, true));
    for (let i = 1; i <= 4; i++) step(hand(0.5 - i * 0.055, 0.5, true));
    for (let i = 1; i <= 4; i++) step(hand(0.28 + i * 0.045, 0.5 - i * 0.02, true));
    const mine = hand(0.46, 0.42, false);
    events = [];
    wait(1500, mine);
    expect(block().slot).toBe('ring');
  });
  it('a hand that blurs away while throwing still throws', () => {
    step(hand(0.2, 0.3, false));
    step(hand(0.2, 0.3, true));
    for (let i = 0; i < 8; i++) step(hand(0.25 + i * 0.04, 0.6 - i * 0.03, true));
    for (let i = 0; i < 9; i++) step(hand(0.53, 0.39, true)); // the tracker waits before it gives a hand up
    wait(1500, hand(0.53, 0.39, false, false));
    expect(block().slot).toBe('ring');
  });
});

describe('throwing to the other hand', () => {
  beforeEach(() => {
    away = hand(0.8, 0.4, false);
    world.slots = [];
  });
  it('it lands in the open hand, which can close on it', () => {
    const mine = toss(0.2, 0.5, 2.4, -0.8);
    for (let i = 0; i < 50 && !block().held; i++) step(mine);
    expect(block().held).toBe(true);
    step(mine);
    away = hand(0.8, 0.4, true);
    wait(1500, mine);
    expect(block()).toMatchObject({ held: true, x: 0.8 });
  });
  it('it follows a hand that moves', () => {
    const mine = toss(0.2, 0.5, 2.4, -0.8);
    for (let i = 0; i < 50 && !block().held; i++) {
      away = hand(0.8 - i * 0.004, 0.4 + i * 0.004, false);
      step(mine);
    }
    expect(block().held).toBe(true);
  });
  it('it can be snatched out of the air', () => {
    away = hand(0.5, 0.95, false);
    const mine = toss(0.2, 0.5, 2.4, -0.8);
    wait(100, mine);
    const { x, y } = block();
    step(mine, hand(x + 0.03, y, false));
    step(mine, hand(x + 0.05, y, true));
    expect(block()).toMatchObject({ held: true, flying: null });
  });
});

it('a flying block goes home when the turn is over, and can be taken away', () => {
  const mine = toss(0.25, 0.6, 2.2, -0.9);
  world.locked = true;
  step(mine);
  expect(block()).toMatchObject({ flying: null, slot: null, x: 0.2 });
  world.locked = false;
  toss(0.25, 0.6, 2.2, -0.9);
  world.clear();
  wait(1000, mine);
  expect(world.blocks.size).toBe(0);
});
