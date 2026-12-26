import { describe, expect, it } from 'vitest';
import { HandPoser, handPoints, poseFromCurls, type HandPose } from '../src/hands/pose';
import { TOUCHING, meet, realRing, ring, tips } from '../src/stage/touch';
import { ASPECT } from './fakeHand';
import { REAL } from './realHands';

const seen = (name: keyof typeof REAL) => {
  const poser = new HandPoser();
  let pose!: HandPose;
  for (let i = 0; i < 10; i++) pose = poser.update(handPoints(REAL[name], ASPECT));
  return pose;
};
const degrees = (angles: number[]) => (angles.slice(1).reduce((a, b) => a + b, 0) * 180) / Math.PI;
const gap = (pose: Pick<HandPose, 'fingers' | 'thumb'>, f: number) => {
  const { thumb, fingers } = tips(pose);
  return thumb.distanceTo(fingers[f]);
};

describe('an OK sign, as a real camera saw it', () => {
  const pose = seen('ok');
  it('knows that the thumb touches the index finger and nothing else', () => {
    expect(pose.touch[0]).toBeGreaterThan(0.9);
    expect(pose.touch.slice(1)).toEqual([0, 0, 0]);
  });
  it('sees the other fingers nearly straight', () => {
    expect(degrees(pose.fingers[2])).toBeLessThan(50);
    expect(degrees(pose.fingers[3])).toBeLessThan(30);
  });
  it('is drawn with the two tips touching', () => {
    const guess = new HandPoser().update(REAL.ok.world);
    expect(gap(guess, 0)).toBeGreaterThan(TOUCHING * 1.3); // from the 3D guess alone, they miss
    for (const held of [pose, guess]) {
      const drawn = meet({ ...held, touch: [1, 0, 0, 0] });
      expect(gap(drawn, 0)).toBeGreaterThan(TOUCHING * 0.9);
      expect(gap(drawn, 0)).toBeLessThan(TOUCHING * 1.1);
    }
  });
  it('leaves a hole between thumb and finger, like the real one', () => {
    expect(ring(meet(pose), 0)).toBeGreaterThan(realRing(pose, 0) + 0.03); // thicker fingers need more room
  });
  it('moves only the thumb and that finger, and not far', () => {
    const drawn = meet(pose);
    expect(drawn.fingers.slice(1)).toEqual(pose.fingers.slice(1));
    drawn.fingers[0].forEach((a, j) => expect(Math.abs(a - pose.fingers[0][j])).toBeLessThan(0.6));
  });
});

it.each([1, 2, 3])('finger %s can touch the thumb too', (f) => {
  const curls = [0.5, 0, 0, 0, 0];
  curls[f + 1] = 0.45;
  const pose = { ...poseFromCurls(curls), touch: [0, 1, 2, 3].map((i) => (i === f ? 1 : 0)) };
  expect(gap(meet(pose), f)).toBeLessThan(TOUCHING * 1.15);
});

it.each(['fist', 'one', 'two', 'thumbsUp'] as const)('leaves %s as it is', (name) => {
  const pose = seen(name);
  expect(pose.touch).toEqual([0, 0, 0, 0]);
  expect(meet(pose).fingers).toEqual(pose.fingers);
});

it('comes together smoothly', () => {
  const guess = new HandPoser().update(REAL.ok.world);
  const at = (touch: number) => gap(meet({ ...guess, touch: [touch, 0, 0, 0] }), 0);
  const steps = [0, 0.25, 0.5, 0.75, 1].map(at);
  steps.slice(1).forEach((s, i) => expect(s).toBeLessThan(steps[i]));
});
