import { describe, expect, it } from 'vitest';
import { Euler, Quaternion, Vector3 } from 'three';
import { HandPoser, landmarks, poseFromCurls, type HandPose } from '../src/hands/pose';

const turned = (x: number, y: number, z: number) => new Quaternion().setFromEuler(new Euler(x, y, z)).toArray() as HandPose['palm'];
const settle = (points: ReturnType<typeof landmarks>, poser = new HandPoser()) => {
  let pose!: HandPose;
  for (let i = 0; i < 10; i++) pose = poser.update(points);
  return pose;
};
/** A hand with every joint at its own angle. */
const mixed: HandPose = {
  left: false,
  touch: [0, 0, 0, 0],
  palm: turned(0.3, -0.5, 0.2),
  fingers: [[-0.2, 0.1, 0.2, 0.1], [0, 0.9, 1.2, 0.6], [0.1, 1.3, 1.5, 0.9], [0.3, 0.3, 0.5, 0.3]],
  thumb: poseFromCurls([0.5, 0, 0, 0, 0]).thumb,
};

describe('a pose read from 21 points', () => {
  it.each([false, true])('finds every joint angle and how the hand is turned (left hand: %s)', (left) => {
    const want = { ...mixed, left };
    const got = settle(landmarks(want));
    expect(got.left).toBe(left);
    got.fingers.forEach((finger, f) => finger.forEach((angle, j) => expect(angle).toBeCloseTo(want.fingers[f][j], 2)));
    got.thumb.forEach((dir, j) => dir.forEach((v, k) => expect(v).toBeCloseTo(want.thumb[j][k], 2)));
    expect(Math.abs(new Quaternion(...got.palm).dot(new Quaternion(...want.palm)))).toBeGreaterThan(0.999);
  });
  it('one finger moves without moving the others', () => {
    const a = settle(landmarks(mixed));
    const b = settle(landmarks({ ...mixed, fingers: mixed.fingers.map((f, i) => (i === 1 ? [0, 0, 0.05, 0] : f)) }));
    expect(b.fingers[1][2]).toBeLessThan(0.1);
    for (const f of [0, 2, 3]) expect(b.fingers[f][2]).toBeCloseTo(a.fingers[f][2], 2);
  });
  it('never bends a finger backwards further than a person can, whatever the camera reports', () => {
    const wild = landmarks({ ...mixed, fingers: mixed.fingers.map(() => [1.2, -1.4, 0.3, 0.2]) });
    for (const [spread, base] of settle(wild).fingers) {
      expect(Math.abs(spread)).toBeLessThanOrEqual(0.5);
      expect(base).toBeGreaterThanOrEqual(-0.5);
    }
  });
  it('a moment of doubt does not turn a right hand into a left one', () => {
    const poser = new HandPoser();
    settle(landmarks(mixed), poser);
    expect(poser.update(landmarks({ ...mixed, left: true })).left).toBe(false);
  });
  it('points that collapse into one place still give a usable pose', () => {
    const pose = new HandPoser().update(Array.from({ length: 21 }, () => ({ x: 0, y: 0, z: 0 })));
    expect([...pose.palm, ...pose.fingers.flat(), ...pose.thumb.flat()].every(Number.isFinite)).toBe(true);
  });
});

it('without a camera, closing a finger bends all its joints', () => {
  const open = poseFromCurls([0, 0, 0, 0, 0]);
  const point = poseFromCurls([1, 0, 1, 1, 1]);
  expect(point.fingers[0]).toEqual(open.fingers[0]);
  for (const f of [1, 2, 3]) for (const j of [1, 2, 3]) expect(point.fingers[f][j]).toBeGreaterThan(open.fingers[f][j] + 0.5);
});

describe('against a real player', () => {
  // Hands raised, palms to the camera, as in the owner's screenshot. The camera's own picture is not mirrored:
  // the left hand is on its right side, with the thumb towards the middle, which is towards smaller x.
  const raised = (thumb: 1 | -1) => {
    const p = [{ x: 0, y: 0, z: 0 }];
    for (let j = 1; j <= 4; j++) p.push({ x: thumb * 0.02 * j, y: -0.015 * j, z: -0.004 * j });
    for (let f = 0; f < 4; f++)
      for (let j = 0; j < 4; j++) p.push({ x: thumb * (0.025 - 0.017 * f), y: -0.09 - 0.025 * j, z: -0.004 * j * j }); // bent a little towards the palm
    return p;
  };
  it.each([['left', -1, true], ['right', 1, false]] as const)('a raised %s hand is that hand, with the thumb inwards', (_, thumb, left) => {
    const pose = settle(raised(thumb));
    expect(pose.left).toBe(left);
    const drawn = new Vector3(...pose.thumb[2]).applyQuaternion(new Quaternion(...pose.palm));
    if (pose.left) drawn.x *= -1;
    // On the screen, as in a mirror, the left hand is on the left and its thumb points right.
    expect(Math.sign(drawn.x)).toBe(-thumb);
    // The player looks at the back of the hand.
    expect(new Vector3(0, 0, 1).applyQuaternion(new Quaternion(...pose.palm)).z).toBeGreaterThan(0.8);
  });
});
