import { beforeEach, describe, expect, it } from 'vitest';
import { NO_HAND, type HandState } from '../src/hands/types';
import { World, type StageEvent } from '../src/stage/layout';
import { FRAME } from './fakeHand';

let world: World;
let t: number;
let events: StageEvent[];
const at = (x: number, y: number, o: Partial<HandState> = {}): HandState => ({ ...NO_HAND, visible: true, x, y, ...o });
const show = (hand: HandState, ms = FRAME, which = 0) => {
  for (const end = t + ms; t < end - 1; ) events.push(...world.update(hand, which, (t += FRAME)));
};
/** Moves in a straight line, one picture at a time. */
const glide = (from: [number, number], to: [number, number], ms: number, wobble = 0) => {
  const n = Math.round(ms / FRAME);
  for (let i = 1; i <= n; i++) {
    const k = i / n;
    show(at(from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k + wobble * Math.sin(i * 1.7)));
  }
};
const chosen = () => events.filter((e) => e.type === 'choose').map((e) => (e as { id: string }).id);
const pads = () => [0.12, 0.29, 0.71, 0.88].map((x, i) => ({ id: 'p' + i, x, y: 0.82, number: i + 1 }));

beforeEach(() => {
  world = new World();
  world.pads = pads();
  t = 1000;
  events = [];
});

describe('pressing a button on the table', () => {
  it('a raised hand that comes down presses the one below it', () => {
    show(at(0.71, 0.4), 600);
    show(at(0.71, 0.6));
    show(at(0.72, 0.8), 1000);
    expect(new Set(chosen())).toEqual(new Set(['p2']));
  });
  it('an open hand, a fist and a pointing finger all work', () => {
    for (const o of [{ grabbing: false }, { grabbing: true }, { sign: { name: 'one' as const, ms: 900 } }]) {
      world.pads = pads();
      events = [];
      show(at(0.12, 0.4, o), 600);
      show(at(0.12, 0.85, o), 100);
      expect(new Set(chosen())).toEqual(new Set(['p0']));
    }
  });
  it('the hand that has just hit the buzzer is not an answer', () => {
    show(at(0.5, 0.5), 60);
    show(at(0.5, 0.9), 2000);
    expect(chosen()).toEqual([]);
    show(at(0.29, 0.4), 100);
    show(at(0.29, 0.9), 100);
    expect(chosen()).toEqual(['p1']);
  });
  it('passing over the buttons presses none, high or low, fast or slow, shaking a little', () => {
    for (const y of [0.4, 0.6, 0.75, 0.85])
      for (const ms of [250, 600, 1500]) {
        world.pads = pads();
        show(at(0.02, y), 600);
        glide([0.02, y], [0.98, y], ms, 0.012);
        glide([0.98, y], [0.02, y + 0.06], ms, 0.012);
      }
    expect(events).toEqual([]);
  });
  it('resting on a button, however long, does not press it', () => {
    glide([0.5, 0.75], [0.71, 0.75], 300);
    show(at(0.71, 0.75), 4000);
    glide([0.71, 0.75], [0.71, 0.8], 2000); // an arm that slowly sinks
    expect(events).toEqual([]);
  });
  it('a small push down on a button presses it, without lifting the hand first', () => {
    glide([0.5, 0.65], [0.29, 0.65], 400);
    show(at(0.29, 0.65), 300);
    glide([0.29, 0.65], [0.29, 0.76], 170);
    show(at(0.29, 0.76), 1000);
    expect(chosen()).toEqual(['p1']);
  });
  it('bending only the wrist is enough', () => {
    show(at(0.71, 0.7, { knuckles: 0.55 }), 500);
    show(at(0.71, 0.71, { knuckles: 0.6 }));
    show(at(0.72, 0.72, { knuckles: 0.66 }), 500);
    expect(chosen()).toEqual(['p2']);
  });
  it('sliding on after a press does not press the next one; another push does', () => {
    show(at(0.12, 0.6), 600);
    glide([0.12, 0.6], [0.12, 0.78], 170);
    glide([0.12, 0.78], [0.29, 0.8], 300);
    show(at(0.29, 0.8), 300);
    expect(chosen()).toEqual(['p0']);
    glide([0.29, 0.8], [0.29, 0.68], 200);
    glide([0.29, 0.68], [0.29, 0.8], 170);
    expect(chosen()).toEqual(['p0', 'p1']);
  });
  it('a push high above the table presses nothing', () => {
    show(at(0.29, 0.1), 300);
    glide([0.29, 0.1], [0.29, 0.3], 170);
    expect(events).toEqual([]);
  });
  it('the red button also needs a push', () => {
    world.pads[1].chosen = true;
    glide([0.29, 0.75], [0.5, 0.75], 300);
    show(at(0.5, 0.75), 2000);
    expect(events).toEqual([]);
    glide([0.5, 0.75], [0.5, 0.87], 170);
    expect(events.map((e) => e.type)).toEqual(['press']);
  });
  it('a swing so fast that the hand blurs away presses where it fell, and does not buzz', () => {
    show(at(0.88, 0.4), 600);
    show(at(0.88, 0.5, { slam: { t, x: 0.8 } }));
    show(at(0.88, 0.9), 200);
    expect(chosen()).toEqual(['p3']);
    expect(events.some((e) => e.type === 'press')).toBe(false);
  });
  it('there are no gaps: beside or between buttons, the nearest one is meant', () => {
    for (const [x, id] of [[0, 'p0'], [0.2, 'p0'], [0.38, 'p1'], [0.62, 'p2'], [1, 'p3']] as const) {
      world.pads = pads();
      events = [];
      show(at(x, 0.5), 600);
      show(at(x, 0.8), 250);
      expect(chosen()).toEqual([id]);
    }
  });
  it('either hand can press', () => {
    show(at(0.29, 0.4), 600, 1);
    show(at(0.29, 0.9), 100, 1);
    expect(chosen()).toEqual(['p1']);
  });
  it('coming down on the red button in the middle sends, and does not choose', () => {
    show(at(0.5, 0.4), 600);
    expect(events).toEqual([]);
    show(at(0.5, 0.9), 600);
    expect(events.map((e) => e.type)).toEqual(['press']);
  });
  it('one swing is one press, even if it slides on to the red button', () => {
    show(at(0.29, 0.5), 600);
    show(at(0.29, 0.7));
    show(at(0.45, 0.8, { slam: { t, x: 0.5 } }));
    show(at(0.5, 0.9), 300);
    expect(events).toEqual([{ type: 'choose', id: 'p1' }]);
  });
  it('a hand that drops out of the picture on its way down still presses', () => {
    show(at(0.71, 0.4), 600);
    show(at(0.71, 0.5));
    show(at(0.71, 0.6), 300);
    show({ ...NO_HAND, x: 0.71, y: 0.6 }, 100);
    expect(chosen()).toEqual(['p2']);
  });
  it('a hand that leaves the picture sideways presses nothing', () => {
    show(at(0.5, 0.4), 600);
    show(at(0.88, 0.42), 200);
    show({ ...NO_HAND, x: 0.88, y: 0.42 }, 100);
    expect(events).toEqual([]);
  });
  it('Space and a click on the red button send', () => {
    show(at(0.3, 0.4, { clicks: true }), 600);
    show(at(0.3, 0.4, { clicks: true, slam: { t, x: 0.5 } }));
    show(at(0.5, 0.82, { clicks: true }));
    show(at(0.5, 0.82, { clicks: true, grabbing: true, slam: { t, x: 0.5 } }));
    expect(events.map((e) => e.type)).toEqual(['press', 'press']);
  });
  it('a mouse has to click: moving over a button is not enough', () => {
    show(at(0.29, 0.4, { clicks: true }), 600);
    show(at(0.29, 0.82, { clicks: true }), 600);
    expect(chosen()).toEqual([]);
    show(at(0.29, 0.82, { clicks: true, grabbing: true, slam: { t, x: 0.29 } }));
    expect(chosen()).toEqual(['p1']);
  });
});

describe('a fist that was already closed', () => {
  beforeEach(() => {
    world.pads = [];
    world.placeBlock('b', 0.3, 0.4);
  });
  it('picks up the block it reaches', () => {
    show(at(0.7, 0.4), 100);
    show(at(0.7, 0.4, { grabbing: true }), 100);
    show(at(0.3, 0.4, { grabbing: true }), 100);
    expect(world.blocks.get('b')!.held).toBe(true);
  });
  it('picks up the block under it when the turn begins', () => {
    world.locked = true;
    show(at(0.3, 0.4), 100);
    show(at(0.3, 0.4, { grabbing: true }), 300);
    expect(world.blocks.get('b')!.held).toBe(false);
    world.locked = false;
    show(at(0.3, 0.4, { grabbing: true }), 100);
    expect(world.blocks.get('b')!.held).toBe(true);
  });
  it('takes only one until it opens', () => {
    show(at(0.3, 0.4), 100);
    show(at(0.3, 0.4, { grabbing: true }), 100);
    world.removeBlock('b');
    world.placeBlock('c', 0.3, 0.4);
    show(at(0.3, 0.4, { grabbing: true }), 300);
    expect(world.blocks.get('c')!.held).toBe(false);
  });
});
