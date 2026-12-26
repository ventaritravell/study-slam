import { Quaternion, Vector3 } from 'three';
import { LIMITS, clamp, jointTurns, landmarks, type HandPose } from '../hands/pose';
import { FINGER_BONES, FINGER_CHAINS, FINGER_RADII, THUMB_BONES, THUMB_CHAIN, THUMB_RADII } from './handShape';

type Shape = Pick<HandPose, 'fingers' | 'thumb'>;

/** Between the middles of two round fingertips that press lightly on each other. */
export const TOUCHING = 0.27;
/** Cartoon fingers are thicker, so the ring they make must be wider for the same hole. */
const THICKER = 0.16;
const STEPS = 8;
const TIPS_ONLY = 3; // the last steps: a short finger cannot always do both, and touching matters more
const TINY = 1e-3;
/** How easily each joint gives way. A finger bends more readily than it moves sideways. */
const FINGER_EASE = [0.3, 1, 1, 0.6];
const THUMB_EASE = [1, 1, 1, 0.6, 0.6, 0.6];

/** The middle of each round fingertip on the cartoon hand. */
export function tips({ fingers, thumb }: Shape) {
  return { thumb: alongThumb(thumb.map((d) => new Vector3(...d))), fingers: fingers.map((angles, f) => alongFinger(f, angles)) };
}
/** How far the middle of the thumb is from the middle of a finger: the ring they make when their tips touch. */
export function ring({ fingers, thumb }: Shape, f: number) {
  return alongThumb(thumb.map((d) => new Vector3(...d)), 2).distanceTo(alongFinger(f, fingers[f], 1));
}
/** The same on a hand of real proportions. */
export function realRing({ fingers, thumb }: Shape, f: number) {
  const p = landmarks({ left: false, touch: [], palm: [0, 0, 0, 1], fingers, thumb }).map(({ x, y, z }) => new Vector3(x, y, z));
  return p[3].distanceTo(p[6 + f * 4]) / p[0].distanceTo(p[9]);
}
/** The end of a finger's `bones`-th bone; for all three, the middle of its round tip. */
function alongFinger(f: number, angles: number[], bones = 3) {
  const at = FINGER_CHAINS[f].joints[0].clone();
  const turn = new Quaternion();
  jointTurns(angles).slice(0, bones).forEach((q, j) => {
    turn.multiply(q);
    at.addScaledVector(new Vector3(0, 1, 0).applyQuaternion(turn), FINGER_BONES[f][j] - (j === 2 ? FINGER_RADII[f][3] * 0.75 : 0));
  });
  return at;
}
function alongThumb(dirs: Vector3[], bones = 3) {
  const at = THUMB_CHAIN.joints[0].clone();
  dirs.slice(0, bones).forEach((d, j) => at.addScaledVector(d, THUMB_BONES[j] - (j === 2 ? THUMB_RADII[3] * 0.75 : 0)));
  return at;
}
/** Turns the whole thumb by the first three numbers and what is above its first joint by the other three. */
function turned(dirs: Vector3[], by: number[]) {
  const spin = (v: Vector3, [x, y, z]: number[]) => {
    const axis = new Vector3(x, y, z);
    const angle = axis.length();
    return angle < 1e-9 ? v : v.applyAxisAngle(axis.divideScalar(angle), angle);
  };
  return dirs.map((d, j) => spin(j ? spin(d.clone(), by.slice(3)) : d.clone(), by.slice(0, 3)));
}

/**
 * The cartoon hand has shorter, rounder fingers than a real one, so with the same joint angles, fingertips that
 * touch in real life would miss each other. This bends the thumb and the finger just enough to meet.
 */
export function meet({ fingers, thumb, touch }: Shape & Pick<HandPose, 'touch'>): Shape {
  if (!touch.some((t) => t > 0)) return { fingers, thumb };
  const bent = fingers.map((a) => [...a]);
  let dirs = thumb.map((d) => new Vector3(...d));
  // The surest touch goes last, so it ends up exact.
  const order = [0, 1, 2, 3].filter((f) => touch[f] > 0).sort((a, b) => touch[a] - touch[b]);
  const goals = order.flatMap((f) => {
    const now = { fingers, thumb };
    const apart = ring(now, f);
    const { thumb: from, fingers: to } = tips(now);
    const gap = from.distanceTo(to[f]);
    return [
      { f, bones: [2, 1], goal: apart + Math.max(0, realRing(now, f) + THICKER - apart) * touch[f] },
      { f, bones: [3, 3], goal: gap + (TOUCHING - gap) * touch[f] },
    ];
  });
  const still = [0, 0, 0, 0, 0, 0];
  const ease = [...FINGER_EASE, ...THUMB_EASE];
  const nudge = (list: number[], j: number) => list.map((v, k) => (k === j ? v + TINY : v));
  for (let step = 0; step < STEPS; step++)
    for (const { f, bones: [ofThumb, ofFinger], goal } of goals) {
      if (ofThumb < 3 && step >= STEPS - TIPS_ONLY) continue;
      const gap = (angles: number[], by: number[]) => alongThumb(turned(dirs, by), ofThumb).distanceTo(alongFinger(f, angles, ofFinger));
      const now = gap(bent[f], still);
      const slopes = [
        ...bent[f].map((_, j) => (gap(nudge(bent[f], j), still) - now) / TINY),
        ...still.map((_, j) => (gap(bent[f], nudge(still, j)) - now) / TINY),
      ];
      // The smallest change of all joints together that brings the two to the wanted distance.
      const total = slopes.reduce((sum, s, j) => sum + s * s * ease[j], 0.02);
      const change = slopes.map((s, j) => (ease[j] * s * (goal - now)) / total);
      bent[f] = bent[f].map((v, j) => clamp(v + change[j], j ? LIMITS.bends[j - 1] : LIMITS.spread));
      dirs = turned(dirs, change.slice(4));
    }
  return { fingers: bent, thumb: dirs.map((d) => d.normalize().toArray()) };
}
