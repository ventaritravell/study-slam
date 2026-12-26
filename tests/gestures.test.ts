import { describe, expect, it } from 'vitest';
import { GestureTracker } from '../src/hands/gestures';
import type { Hand, HandState, Slam } from '../src/hands/types';
import { FRAME, fakeHand, frame } from './fakeHand';

/** Feeds hands (or null for "lost") at 30 frames per second. */
class Player {
  t = 1000;
  tracker = new GestureTracker();
  slams: Slam[] = [];
  last!: HandState;
  step(...hands: Hand[]) {
    this.t += FRAME;
    this.last = this.tracker.update(frame(this.t, ...hands));
    if (this.last.slam) this.slams.push(this.last.slam);
    return this.last;
  }
  hold(ms: number, o: Parameters<typeof fakeHand>[0] = {}) {
    for (let i = 0; i < ms / FRAME; i++) this.step(fakeHand(o));
  }
  move(ms: number, from: [number, number], to: [number, number], size = 0.12, curl = 0) {
    const n = Math.max(1, Math.round(ms / FRAME));
    for (let i = 1; i <= n; i++) {
      const k = i / n;
      this.step(fakeHand({ x: from[0] + (to[0] - from[0]) * k, y: from[1] + (to[1] - from[1]) * k, size, curl }));
    }
  }
}

describe('grab', () => {
  it('open hand points without grabbing', () => {
    const p = new Player();
    p.hold(200);
    expect(p.last).toMatchObject({ visible: true, grabbing: false });
    expect(p.last.curl).toBeLessThan(0.2);
  });
  it('a fist grabs on its second frame, opening releases', () => {
    const p = new Player();
    p.hold(200);
    expect(p.step(fakeHand({ curl: 1 })).grabbing).toBe(false);
    expect(p.step(fakeHand({ curl: 1 })).grabbing).toBe(true);
    p.hold(100);
    expect(p.last.grabbing).toBe(false);
  });
  it('a wobbling half-closed hand does not flicker', () => {
    const p = new Player();
    p.hold(200, { curl: 1 });
    const seen = new Set<boolean>();
    for (let i = 0; i < 20; i++) seen.add(p.step(fakeHand({ curl: i % 2 ? 0.55 : 0.68 })).grabbing);
    expect([...seen]).toEqual([true]);
  });
});

describe('slam', () => {
  for (const size of [0.06, 0.12, 0.2]) {
    it(`counts one fast swing, hand size ${size}`, () => {
      const p = new Player();
      p.hold(300, { y: 0.3, size });
      const start = p.t;
      p.move(150, [0.5, 0.3], [0.5, 0.3 + 2 * size], size);
      const end = p.t;
      p.hold(300, { y: 0.3 + 2 * size, size });
      expect(p.slams).toHaveLength(1);
      expect(p.slams[0].t).toBeGreaterThan(start);
      expect(p.slams[0].t).toBeLessThanOrEqual(end);
      expect(p.slams[0].x).toBeCloseTo(0.5, 1);
    });
  }
  it('works with a fist', () => {
    const p = new Player();
    p.hold(300, { y: 0.3, curl: 1 });
    p.move(150, [0.5, 0.3], [0.5, 0.54], 0.12, 1);
    expect(p.slams).toHaveLength(1);
  });
  it('ignores slow lowering, sideways and upward movement', () => {
    const p = new Player();
    p.hold(300, { y: 0.5 });
    p.move(1000, [0.5, 0.5], [0.5, 0.74]);
    p.move(150, [0.5, 0.74], [0.8, 0.74]);
    p.move(150, [0.8, 0.74], [0.8, 0.4]);
    p.hold(200, { x: 0.8, y: 0.4 });
    expect(p.slams).toHaveLength(0);
  });
  it('counts when the hand blurs away mid-swing, once', () => {
    const p = new Player();
    p.hold(300, { y: 0.3 });
    p.move(2 * FRAME, [0.5, 0.3], [0.5, 0.41]);
    p.step();
    p.step();
    p.hold(300, { y: 0.55 });
    expect(p.slams).toHaveLength(1);
  });
  it('counts when the hand vanishes for one picture and reappears at the bottom (recorded from the real tracker)', () => {
    const p = new Player();
    p.hold(300, { y: 0.41, size: 0.154 });
    p.step(fakeHand({ y: 0.45, size: 0.154 }));
    p.step();
    p.step(fakeHand({ y: 0.68, size: 0.154 }));
    p.hold(300, { y: 0.72, size: 0.154 });
    expect(p.slams).toHaveLength(1);
  });
  it('counts when only one fast picture is seen before the hand is gone (recorded from the real tracker)', () => {
    const p = new Player();
    p.hold(300, { y: 0.41, size: 0.154 });
    p.step(fakeHand({ y: 0.47, size: 0.154 }));
    for (let i = 0; i < 12; i++) p.step();
    expect(p.slams).toHaveLength(1);
  });
  it('does not count a hand that sinks at normal speed and is lost', () => {
    const p = new Player();
    p.hold(300, { y: 0.41, size: 0.154 });
    p.move(200, [0.5, 0.41], [0.5, 0.51], 0.154);
    for (let i = 0; i < 12; i++) p.step();
    expect(p.slams).toHaveLength(0);
  });
  it('does not count a hand that reappears lower after a longer gap', () => {
    const p = new Player();
    p.hold(300, { y: 0.41, size: 0.154 });
    for (let i = 0; i < 7; i++) p.step();
    p.hold(300, { y: 0.68, size: 0.154 });
    expect(p.slams).toHaveLength(0);
  });
  it('does not count a still hand that disappears', () => {
    const p = new Player();
    p.hold(300);
    p.step();
    expect(p.slams).toHaveLength(0);
  });
  it('two swings with a lift are two, one long swing is one', () => {
    const p = new Player();
    p.hold(300, { y: 0.3 });
    p.move(150, [0.5, 0.3], [0.5, 0.54]);
    p.hold(100, { y: 0.54 });
    p.move(200, [0.5, 0.54], [0.5, 0.3]);
    p.move(150, [0.5, 0.3], [0.5, 0.54]);
    expect(p.slams).toHaveLength(2);
    const q = new Player();
    q.hold(300, { y: 0.1 });
    q.move(400, [0.5, 0.1], [0.5, 0.9]);
    expect(q.slams).toHaveLength(1);
  });
});

describe('losing and choosing hands', () => {
  it('survives a short gap, then lets go', () => {
    const p = new Player();
    p.hold(300, { curl: 1 });
    for (let i = 0; i < 6; i++) p.step();
    expect(p.last).toMatchObject({ visible: true, grabbing: true });
    for (let i = 0; i < 6; i++) p.step();
    expect(p.last).toMatchObject({ visible: false, grabbing: false });
  });
  it('a second, larger hand does not take control', () => {
    const p = new Player();
    p.hold(300, { x: 0.35 });
    const before = p.last.x;
    for (let i = 0; i < 20; i++) p.step(fakeHand({ x: 0.75, size: 0.25 }), fakeHand({ x: 0.35 }));
    expect(p.last.x).toBeCloseTo(before, 2);
  });
  it('reach area: the edges of the stage do not need the edges of the picture', () => {
    const p = new Player();
    p.hold(500, { x: 0.85, y: 0.15 });
    expect(p.last.x).toBe(1);
    expect(p.last.y).toBe(0);
  });
});

/** Smooth start and stop, like a real arm. */
const ease = (k: number) => 10 * k ** 3 - 15 * k ** 4 + 6 * k ** 5;
/** Repeatable small shaking of the hand. */
function shaker(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * 2;
}

describe('like real hands (from the code review)', () => {
  const size = 0.12;
  it.each([0.01, 0.03])('a shaking hand (%f) that vanishes mid-swing still slams', (shake) => {
    for (let seed = 1; seed <= 20; seed++) {
      const r = shaker(seed * 999);
      const p = new Player();
      for (let i = 0; i < 12; i++) p.step(fakeHand({ y: 0.4 + r() * shake * size, size }));
      p.step(fakeHand({ y: 0.4 + 0.42 * size, size }));
      for (let i = 0; i < 12; i++) p.step();
      expect(p.slams).toHaveLength(1);
    }
  });
  it.each([[2, 1], [2.6, 1], [3, 2], [4, 3], [3, 5]])('reappearing %f hands lower after %i lost pictures is a slam', (drop, lost) => {
    const p = new Player();
    p.hold(300, { y: 0.25, size });
    for (let i = 0; i < lost; i++) p.step();
    p.hold(300, { y: 0.25 + drop * size, size });
    expect(p.slams).toHaveLength(1);
  });
  it.each([[2, 500], [3, 800], [4, 1000], [5, 1200]])('lowering the arm %i hands in %i ms is not a slam', (hands, ms) => {
    const p = new Player();
    p.hold(300, { y: 0.2, size });
    for (let t = 0; t <= ms; t += FRAME) p.step(fakeHand({ y: 0.2 + hands * size * ease(t / ms), size }));
    p.hold(200, { y: 0.2 + hands * size, size });
    expect(p.slams).toHaveLength(0);
  });
  it.each([[2, 200], [3, 250], [4, 300]])('a real swing of %i hands in %i ms is one slam', (hands, ms) => {
    const p = new Player();
    p.hold(300, { y: 0.2, size });
    for (let t = 0; t <= ms; t += FRAME) p.step(fakeHand({ y: 0.2 + hands * size * ease(t / ms), size }));
    p.hold(300, { y: 0.2 + hands * size, size });
    expect(p.slams).toHaveLength(1);
  });
  it.each([[0.5, 0.65], [0.6, 0.6], [0.42, 0.62], [0.55, 0.45]])('missing our hand for a moment never hands control to another at %f, %f', (x, y) => {
    const p = new Player();
    const mine = fakeHand({ x: 0.45, y: 0.4, size: 0.15 });
    const other = fakeHand({ x, y, size: 0.15 });
    for (let i = 0; i < 10; i++) p.step(mine);
    for (let i = 0; i < 10; i++) p.step(other, mine);
    const before = p.last;
    for (let i = 0; i < 4; i++) p.step(other);
    expect(p.last.x).toBeCloseTo(before.x, 2);
    p.step(other, mine);
    expect(p.last.x).toBeCloseTo(before.x, 2);
    expect(p.last.y).toBeCloseTo(before.y, 2);
    expect(p.slams).toHaveLength(0);
  });
  it('another hand can take over once ours has really left, without a slam', () => {
    const p = new Player();
    const other = fakeHand({ x: 0.6, y: 0.6, size: 0.15 });
    for (let i = 0; i < 10; i++) p.step(other, fakeHand({ x: 0.4, y: 0.4, size: 0.2 }));
    const before = p.last.x;
    for (let i = 0; i < 15; i++) p.step(other);
    expect(p.last.x).toBeGreaterThan(before + 0.1);
    expect(p.slams).toHaveLength(0);
  });
  it.each([
    [[0.373, 0.372, 0.386, 0.441, 0.478]],
    [[0.372, 0.372, 0.38, 0.417, 0.472, 0.505]],
  ])('the tracker lagging just before it loses a fast hand is still a slam (recorded) %#', (heights) => {
    const p = new Player();
    p.hold(300, { y: heights[0], size: 0.154 });
    for (const y of heights) p.step(fakeHand({ y, size: 0.154 }));
    for (let i = 0; i < 12; i++) p.step();
    expect(p.slams).toHaveLength(1);
  });
});

describe('a hand that leaves the picture', () => {
  // Measured with a real photo: one picture with nothing, then one with a hand that is not there, lower down.
  const leave = (after: boolean[]) => {
    const tracker = new GestureTracker();
    const slams: number[] = [];
    let t = 1000;
    const see = (y: number | null) => {
      const s = tracker.update({ t, aspect: 4 / 3, hands: y === null ? [] : [fakeHand({ y, size: 0.144 })] });
      if (s.slam) slams.push(s.slam.t);
      t += 50;
    };
    for (let i = 0; i < 12; i++) see(0.41);
    see(null);
    const seenLow = t;
    see(0.6);
    after.forEach((there) => see(there ? 0.6 : null));
    return { slams, seenLow };
  };
  it('is not a slam when the tracker invents one last hand', () => {
    expect(leave([false, false, false, false, false, false, false]).slams).toEqual([]);
  });
  it('is a slam when it really came down, at the time of the swing', () => {
    const { slams, seenLow } = leave([true, true, true, true]);
    expect(slams).toHaveLength(1);
    expect(slams[0]).toBeLessThanOrEqual(seenLow);
  });
});
