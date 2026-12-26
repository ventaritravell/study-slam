import { describe, expect, it } from 'vitest';
import { GestureTracker } from '../src/hands/gestures';
import type { HandState } from '../src/hands/types';
import { FRAME, fakeHand, frame } from './fakeHand';
import { REAL } from './realHands';

type Pose = NonNullable<Parameters<typeof fakeHand>[0]>;
const SIGNS: [string, Pose][] = [
  ['one', { fingers: [0, 1, 1, 1], thumb: 'in' }],
  ['two', { fingers: [0, 0, 1, 1], thumb: 'in' }],
  ['three', { fingers: [0, 0, 0, 1], thumb: 'in' }],
  ['four', { fingers: [0, 0, 0, 0], thumb: 'in' }],
  ['thumbsUp', { fingers: [1, 1, 1, 1], thumb: 'up' }],
];
function show(...poses: [Pose | null, number][]) {
  const tracker = new GestureTracker();
  let t = 1000;
  let last!: HandState;
  const grabbed: boolean[] = [];
  for (const [pose, ms] of poses)
    for (let i = 0; i < ms / FRAME; i++) {
      last = tracker.update(frame((t += FRAME), ...(pose ? [fakeHand(pose)] : [])));
      grabbed.push(last.grabbing);
    }
  return { last, grabbed };
}

describe('signs', () => {
  it.each(SIGNS)('recognises %s and how long it is held', (name, pose) => {
    const { last } = show([{}, 200], [pose, 1000]);
    expect(last.sign?.name).toBe(name);
    expect(last.sign!.ms).toBeGreaterThan(800);
    expect(last.sign!.ms).toBeLessThan(1050);
  });
  it.each([['thumbsUp', 'thumbsUp'], ['one', 'one'], ['two', 'two'], ['fist', null]] as const)('a photo of a real hand, %s, is read as %s', (photo, sign) => {
    const tracker = new GestureTracker();
    let last!: HandState;
    for (let i = 0; i < 30; i++) last = tracker.update(frame(1000 + i * FRAME, REAL[photo]));
    expect(last.sign?.name ?? null).toBe(sign);
  });
  it.each([0, 1, 2, 3])('%i: counting fingers works with the thumb out too, except four, which would be an open hand', (i) => {
    const { last } = show([{ ...SIGNS[i][1], thumb: 'out' }, 500]);
    expect(last.sign?.name ?? null).toBe(i === 3 ? null : SIGNS[i][0]);
  });
  it('three with thumb, index and middle, as many people count, is not mistaken for four', () => {
    expect(show([{ fingers: [0, 0, 0.45, 0.8], thumb: 'in' }, 500]).last.sign?.name ?? null).not.toBe('four');
  });
  it('an open hand and a fist are not signs', () => {
    expect(show([{}, 500]).last.sign).toBeNull();
    expect(show([{ curl: 1 }, 500]).last.sign).toBeNull();
  });
  it('holding up one finger is not a grab', () => {
    expect(show([{}, 200], [SIGNS[0][1], 600]).grabbed).not.toContain(true);
  });
  it('one bad picture does not restart the time, a real change does', () => {
    const [one, two] = [SIGNS[0][1], SIGNS[1][1]];
    expect(show([one, 600], [{}, FRAME], [one, 300]).last.sign!.ms).toBeGreaterThan(800);
    const changed = show([one, 600], [two, 300]).last.sign!;
    expect(changed.name).toBe('two');
    expect(changed.ms).toBeLessThan(310);
  });
  it('waving the hand around while a finger is up does not count as holding a sign', () => {
    const tracker = new GestureTracker();
    let last!: HandState;
    for (let i = 0; i < 40; i++) {
      last = tracker.update(frame(1000 + i * FRAME, fakeHand({ ...SIGNS[0][1], x: 0.5 + 0.2 * Math.sin(i / 3) })));
    }
    expect(last.sign?.ms ?? 0).toBeLessThan(500);
  });
  it('a pointing finger drifting towards a block is not a sign', () => {
    const tracker = new GestureTracker();
    let most = 0;
    for (let i = 0; i < 40; i++) most = Math.max(most, tracker.update(frame(1000 + i * FRAME, fakeHand({ ...SIGNS[0][1], x: 0.25 + i * 0.0075 }))).sign?.ms ?? 0);
    expect(most).toBeLessThan(500);
  });
  it('losing the hand ends the sign', () => {
    expect(show([SIGNS[1][1], 800], [null, 400]).last.sign).toBeNull();
  });
  it('reports every finger on its own', () => {
    const { last } = show([{ fingers: [0, 1, 0, 1], thumb: 'in' }, 300]);
    const [thumb, index, middle, ring, little] = last.fingers;
    expect(index).toBeLessThan(0.2);
    expect(middle).toBeGreaterThan(0.8);
    expect(ring).toBeLessThan(0.2);
    expect(little).toBeGreaterThan(0.8);
    expect(thumb).toBeGreaterThan(0.8);
  });
});
