import { Matrix4, Quaternion, Vector3 } from 'three';
import type { Point } from './types';

type Triple = [number, number, number];

/**
 * How a hand is held: enough to draw it with every joint in place, and small enough to send to friends.
 * Inside the hand, x runs from index to little finger, y from wrist to fingers, and z out of the back.
 * A left hand is described as its mirror image, with `left` set.
 */
export type HandPose = {
  left: boolean;
  palm: [number, number, number, number];
  /** Index to little: sideways spread, then the bend of each of the three joints, in radians. */
  fingers: number[][];
  /** Direction of each of the three thumb bones. */
  thumb: Triple[];
};

/** Real proportions of a hand, where wrist to middle knuckle is 1. */
export const WRIST_TO_THUMB = new Vector3(-0.2, 0.2, -0.07);
export const THUMB_BONES = [0.46, 0.36, 0.28];
export const KNUCKLES = [new Vector3(-0.27, 0.96, 0), new Vector3(-0.03, 1, 0.03), new Vector3(0.19, 0.95, 0.01), new Vector3(0.38, 0.85, -0.04)];
export const FINGER_BONES = [[0.45, 0.27, 0.22], [0.5, 0.31, 0.23], [0.46, 0.29, 0.23], [0.36, 0.21, 0.2]];

const LIMITS = { spread: [-0.5, 0.5], bends: [[-0.5, 1.75], [-0.1, 2], [-0.15, 1.5]] };
const X = new Vector3(1, 0, 0);
const Y = new Vector3(0, 1, 0);
const Z = new Vector3(0, 0, 1);

const clamp = (v: number, [low, high]: number[]) => Math.min(high, Math.max(low, v));

/** Turns of a finger's three joints, each relative to the one before. */
export function jointTurns([spread, ...bends]: number[]): Quaternion[] {
  const turns = bends.map((bend) => new Quaternion().setFromAxisAngle(X, -bend));
  turns[0].multiply(new Quaternion().setFromAxisAngle(Z, -spread));
  return turns;
}

/** Reads poses from the camera's 21 points. */
export class HandPoser {
  /** Above 0 speaks for a right hand. Fingers only fold towards the palm, and that tells the two apart. */
  private side = 0;
  private left = false;

  /** `hint`: what is known about the side from elsewhere, as in Hand. Open fingers say very little about it. */
  update(world: Point[], hint = 0): HandPose {
    const seen = read(world, false);
    const fold = seen.raw.reduce((sum, [, , middle, tip]) => sum + clamp(middle + tip, [-1, 1]), 0);
    this.side = clamp(Number.isFinite(hint) ? this.side * 0.95 + fold + hint * 0.5 : hint, [-6, 6]);
    if (Math.abs(this.side) > (this.side < 0 === this.left ? 0 : 3)) this.left = this.side < 0;
    const { raw, ...pose } = this.left ? read(world, true) : seen;
    return pose;
  }

  reset() {
    this.side = 0;
  }
}

function read(world: Point[], left: boolean): HandPose & { raw: number[][] } {
  // The camera looks from beyond the screen: nearer to it is further from the player, who sees the back of the hand,
  // and its right is the player's left. A left hand is then mirrored once more, to be read like a right one.
  const p = world.map(({ x, y, z }) => new Vector3(left ? x : -x, -y, z));
  const up = direction(p[0], p[9], Y);
  const back = p[17].clone().sub(p[5]).cross(up);
  if (back.lengthSq() < 1e-12) back.copy(Z);
  back.normalize();
  const palm = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(up.clone().cross(back).normalize(), up, back)).normalize();
  const inside = palm.clone().invert();
  const bone = (from: number, to: number) => direction(p[from], p[to], up).applyQuaternion(inside);

  const raw = [5, 9, 13, 17].map((k) => {
    const first = bone(k, k + 1);
    const angles = [Math.asin(clamp(first.x, [-1, 1])), Math.atan2(-first.z, first.y)];
    const turn = jointTurns([angles[0], angles[1], 0, 0])[0];
    for (const [from, to] of [[k + 1, k + 2], [k + 2, k + 3]]) {
      const next = bone(from, to).applyQuaternion(turn.clone().invert());
      const bend = Math.atan2(-next.z, next.y);
      angles.push(bend);
      turn.multiply(new Quaternion().setFromAxisAngle(X, -bend));
    }
    return angles;
  });
  return {
    left,
    palm: palm.toArray() as HandPose['palm'],
    fingers: raw.map(([spread, ...bends]) => [clamp(spread, LIMITS.spread), ...bends.map((b, j) => clamp(b, LIMITS.bends[j]))]),
    thumb: [[1, 2], [2, 3], [3, 4]].map(([from, to]) => bone(from, to).toArray() as Triple),
    raw,
  };
}

function direction(from: Vector3, to: Vector3, otherwise: Vector3) {
  const d = to.clone().sub(from);
  return d.lengthSq() < 1e-12 ? otherwise.clone() : d.normalize();
}

const RELAXED = [[-0.13, 0.1, 0.2, 0.12], [-0.02, 0.14, 0.24, 0.14], [0.08, 0.18, 0.28, 0.16], [0.22, 0.2, 0.3, 0.18]];
const FIST = [[-0.02, 1.4, 1.75, 1], [0, 1.45, 1.75, 1], [0.02, 1.48, 1.72, 1], [0.05, 1.5, 1.65, 1]];
const THUMB_OUT = [[-0.7, 0.68, -0.22], [-0.52, 0.84, -0.14], [-0.42, 0.9, -0.12]];
const THUMB_IN = [[-0.42, 0.76, -0.5], [0.12, 0.8, -0.59], [0.74, 0.48, -0.47]];
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** A natural pose for when there is no camera. `curls` is thumb, index, middle, ring, little, 0 open to 1 closed. */
export function poseFromCurls([thumb, ...curls]: number[]): HandPose {
  return {
    left: false,
    palm: [0, 0, 0, 1],
    fingers: RELAXED.map((open, f) => open.map((v, j) => mix(v, FIST[f][j], curls[f]))),
    thumb: THUMB_OUT.map((open, j) => new Vector3(...(open.map((v, k) => mix(v, THUMB_IN[j][k], thumb)) as Triple)).normalize().toArray() as Triple),
  };
}

/** The 21 points of a pose, as the camera would report them. The reverse of reading one; used for tests. */
export function landmarks({ left, palm, fingers, thumb }: HandPose): Point[] {
  const points = [new Vector3()];
  const at = WRIST_TO_THUMB.clone();
  points.push(at.clone());
  thumb.forEach((d, j) => points.push(at.addScaledVector(new Vector3(...d), THUMB_BONES[j]).clone()));
  fingers.forEach((angles, f) => {
    const joint = new Vector3(KNUCKLES[f].x + 0.03, KNUCKLES[f].y, 0);
    points.push(joint.clone());
    const turn = new Quaternion();
    jointTurns(angles).forEach((q, j) => {
      turn.multiply(q);
      points.push(joint.addScaledVector(Y.clone().applyQuaternion(turn), FINGER_BONES[f][j]).clone());
    });
  });
  const turnPalm = new Quaternion(...palm);
  return points.map((v) => {
    v.applyQuaternion(turnPalm).multiplyScalar(0.09);
    return { x: left ? v.x : -v.x, y: -v.y, z: v.z };
  });
}
