import { REAL } from './realHands';
import { beforeEach, describe, expect, it } from 'vitest';
import { BothHands, clearestSign } from '../src/hands/both';
import { NO_HAND, type Hand, type HandState } from '../src/hands/types';
import { landmarks, poseFromCurls } from '../src/hands/pose';
import { ASPECT, FRAME, fakeHand, frame } from './fakeHand';

let both: BothHands;
let t: number;
let now: HandState[];
const step = (...hands: Hand[]) => (now = both.update(frame((t += FRAME), ...hands)));
const at = (x: number, y = 0.4, o = {}) => fakeHand({ x, y, ...o });
beforeEach(() => {
  both = new BothHands();
  t = 1000;
});
const visible = () => now.filter((h) => h.visible).length;

describe('two hands', () => {
  it('both are followed, whichever order the camera lists them in', () => {
    for (let i = 0; i < 30; i++) i % 2 ? step(at(0.3), at(0.7)) : step(at(0.7), at(0.3));
    expect(visible()).toBe(2);
    const [a, b] = now;
    for (let i = 0; i < 9; i++) i % 2 ? step(at(0.3), at(0.7)) : step(at(0.7), at(0.3));
    expect(now[0].x).toBeCloseTo(a.x, 2);
    expect(now[1].x).toBeCloseTo(b.x, 2);
    expect(Math.abs(a.x - b.x)).toBeGreaterThan(0.3);
  });
  it('one closes while the other stays open', () => {
    for (let i = 0; i < 10; i++) step(at(0.3), at(0.7, 0.4, { curl: 1 }));
    expect(now.map((h) => h.grabbing).sort()).toEqual([false, true]);
  });
  it('either one can slam while the other rests, and only that one does', () => {
    for (const side of [0.3, 0.7]) {
      both = new BothHands();
      for (let i = 0; i < 15; i++) step(at(side, 0.3), at(1 - side, 0.5));
      const slams = [0, 0];
      for (let i = 1; i <= 10; i++) {
        step(at(side, Math.min(0.65, 0.3 + i * 0.07)), at(1 - side, 0.5)).forEach((h, k) => (slams[k] += h.slam ? 1 : 0));
      }
      expect([...slams].sort()).toEqual([0, 1]);
    }
  });
  it('a hand that vanishes does not hand its place to the other', () => {
    for (let i = 0; i < 15; i++) step(at(0.3), at(0.7));
    const slot = now.findIndex((h) => h.x < 0.5);
    const slams = [];
    for (let i = 0; i < 15; i++) slams.push(...step(at(0.7)).filter((h) => h.slam));
    expect(now[slot].visible).toBe(false);
    expect(now[1 - slot].visible).toBe(true);
    expect(slams).toEqual([]);
    for (let i = 0; i < 5; i++) step(at(0.7), at(0.3));
    expect(now[slot].x).toBeLessThan(0.5);
  });
  it('the same hand reported twice is one hand', () => {
    for (let i = 0; i < 10; i++) step(at(0.5), at(0.505, 0.405));
    expect(visible()).toBe(1);
  });
  it('somebody much further away is ignored', () => {
    for (let i = 0; i < 10; i++) step(at(0.3, 0.4, { size: 0.16 }), at(0.8, 0.4, { size: 0.05 }));
    expect(visible()).toBe(1);
  });
});

describe('the sign that counts', () => {
  const signing = (name: 'one' | 'two', ms: number, grabbing = false): HandState => ({ ...NO_HAND, visible: true, grabbing, sign: { name, ms } });
  it('comes from either hand', () => {
    expect(clearestSign([NO_HAND, signing('two', 400)])).toEqual({ name: 'two', ms: 400 });
  });
  it('is none while two hands show different numbers', () => {
    expect(clearestSign([signing('one', 900), signing('two', 300)])).toBeNull();
  });
});

describe('signs of real hands, as the game sees them', () => {
  const hold = (...steps: [Hand, number][]) => {
    const both = new BothHands();
    let t = 1000;
    let last = both.update(frame(t));
    for (const [hand, pictures] of steps) for (let i = 0; i < pictures; i++) last = both.update(frame((t += FRAME), hand));
    return last;
  };
  it.each([['thumbsUp', 'thumbsUp'], ['one', 'one'], ['two', 'two'], ['fist', null]] as const)('%s counts as %s', (photo, sign) => {
    expect(clearestSign(hold([REAL[photo], 30]))?.name ?? null).toBe(sign);
  });
  it('a thumbs up does not grab, a fist does', () => {
    expect(hold([REAL.thumbsUp, 30])[0].grabbing).toBe(false);
    expect(hold([REAL.fist, 30])[0].grabbing).toBe(true);
  });
  it('a carried block is not dropped, and nothing is signed, when the thumb moves up', () => {
    const hands = hold([REAL.fist, 20], [REAL.thumbsUp, 20]);
    expect(hands[0].grabbing).toBe(true);
    expect(clearestSign(hands)).toBeNull();
  });
});

describe('which arm is which', () => {
  /** A hand whose fingers say it is the other one: open hands look nearly the same from both sides. */
  const hand = (x: number, left: boolean, y = 0.4) => {
    const world = landmarks({ ...poseFromCurls([0.5, 0.5, 0.5, 0.5, 0.5]), left });
    const size = 0.12 / 0.09;
    return { world, image: world.map((p) => ({ x: x - (p.x * size) / ASPECT, y: y + 0.06 + p.y * size, z: (p.z * size) / ASPECT })) };
  };
  const sides = () => [...now].sort((a, b) => a.x - b.x).map((h) => h.pose!.left);
  const hold = (ms: number, ...hands: Hand[]) => {
    for (let i = 0; i < ms / FRAME; i++) step(...hands);
  };
  it('two raised arms never cross, whatever the fingers seem to say', () => {
    step(hand(0.3, false), hand(0.7, true));
    expect(sides()).toEqual([true, false]);
    hold(2000, hand(0.3, false), hand(0.7, true));
    expect(sides()).toEqual([true, false]);
  });
  it('arms that are really crossed are shown crossed, for as long as the camera is sure', () => {
    const sure = (h: Hand, side: number) => ({ ...h, side });
    hold(2000, sure(hand(0.65, true, 0.35), -0.95), sure(hand(0.35, false, 0.6), 0.95));
    expect(sides()).toEqual([false, true]);
    step(sure(hand(0.65, true, 0.35), 0.6), sure(hand(0.35, false, 0.6), 0.95)); // one doubtful picture
    expect(sides()).toEqual([false, true]);
  });
  it('a wrong first impression does not last, even if the camera is less sure of one hand', () => {
    const pair = (a: number, b: number) => [{ ...at(0.3), side: a }, { ...at(0.7), side: b }];
    hold(100, ...pair(0.95, -0.95));
    expect(sides()).toEqual([false, true]);
    hold(700, ...pair(-0.98, 0.72));
    expect(sides()).toEqual([true, false]);
  });
  it('when the camera calls both the same hand, their places decide', () => {
    hold(500, { ...at(0.3), side: 0.95 }, { ...at(0.7), side: 0.95 });
    expect(sides()).toEqual([true, false]);
  });
  it('an arm keeps its side when the other one goes down', () => {
    hold(500, hand(0.3, false), hand(0.7, true));
    hold(600, at(0.3));
    expect(now.find((h) => h.visible)!.pose!.left).toBe(true);
  });
  it('after lowering one hand, raising the other does not take over its side', () => {
    for (const [first, then] of [[0.3, 0.7], [0.7, 0.3]]) {
      both = new BothHands();
      hold(500, hand(0.3, true), hand(0.7, false));
      hold(500, hand(first, first < 0.5));
      step();
      hold(150);
      hold(1500, hand(then, then < 0.5));
      expect(now.find((h) => h.visible)!.pose!.left).toBe(then < 0.5);
      hold(500);
      hold(1500, hand(first, first < 0.5));
      expect(now.find((h) => h.visible)!.pose!.left).toBe(first < 0.5);
    }
  });
  it('one open hand believes the camera about which one it is', () => {
    for (const side of [-1, 1]) {
      both = new BothHands();
      hold(700, { ...at(0.5), side });
      expect(now.find((h) => h.visible)!.pose!.left).toBe(side < 0);
    }
  });
});
