import { Quaternion, Vector3 } from 'three';
import { expect, it } from 'vitest';
import { HandPoser, handPoints, jointTurns, poseFromCurls, type HandPose } from '../src/hands/pose';
import { FINGER, FINGER_CHAINS, REST_SPREADS, REST_THUMB, THUMB, THUMB_CHAIN, sculptHand } from '../src/stage/handShape';
import { meet } from '../src/stage/touch';
import { ASPECT } from './fakeHand';
import { REAL } from './realHands';

const shape = sculptHand(0.05);
type Turn = { from: Vector3; to: Vector3; by: Quaternion };

/** Where every point of the skin goes when the hand is held like this. */
function skin(pose: HandPose) {
  const { fingers, thumb } = meet(pose);
  const bones: Turn[] = [0, 1].map(() => ({ from: new Vector3(), to: new Vector3(), by: new Quaternion() }));
  const chain = (joints: Vector3[], first: number, turns: Quaternion[]) => {
    const at = joints[0].clone();
    turns.forEach((by, j) => {
      bones[first + j] = { from: joints[j], to: at.clone(), by };
      at.add(joints[j + 1].clone().sub(joints[j]).applyQuaternion(by));
    });
  };
  chain(THUMB_CHAIN.joints, THUMB, thumb.map((d, j) => new Quaternion().setFromUnitVectors(REST_THUMB[j], new Vector3(...d))));
  fingers.forEach((angles, f) => {
    const rest = new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), REST_SPREADS[f]);
    const total = new Quaternion();
    chain(FINGER_CHAINS[f].joints, FINGER(f), jointTurns(angles).map((q) => total.multiply(q).clone().multiply(rest)));
  });
  return Array.from({ length: shape.positions.length / 3 }, (_, n) => {
    const p = new Vector3().fromArray(shape.positions, n * 3);
    const out = new Vector3();
    for (let i = 0; i < 4; i++) {
      const { from, to, by } = bones[shape.bones[n * 4 + i]];
      out.addScaledVector(p.clone().sub(from).applyQuaternion(by).add(to), shape.weights[n * 4 + i]);
    }
    return out;
  });
}
const seen = (name: keyof typeof REAL) => {
  const poser = new HandPoser();
  let pose!: HandPose;
  for (let i = 0; i < 10; i++) pose = poser.update(handPoints(REAL[name], ASPECT));
  return pose;
};
/** The longest side of any triangle: skin that is pulled between two bones like a frog's web. */
function longest(points: Vector3[]) {
  let most = 0;
  for (let i = 0; i < shape.index.length; i += 3)
    for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) most = Math.max(most, points[shape.index[i + a]].distanceTo(points[shape.index[i + b]]));
  return most;
}

it.each(['ok', 'one', 'two', 'thumbsUp', 'fist'] as const)('no skin is stretched like a web: %s', (name) => {
  expect(longest(skin(seen(name)))).toBeLessThan(0.2);
});
it('nor with an open hand', () => {
  expect(longest(skin(poseFromCurls([0, 0, 0, 0, 0])))).toBeLessThan(0.13);
});
