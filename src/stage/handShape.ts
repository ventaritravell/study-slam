import { Vector3 } from 'three';
import { FINGER_BONES, KNUCKLES, THUMB_BONES, WRIST_TO_THUMB } from '../hands/pose';

/**
 * The shape of a right hand, sculpted from rounded bones melted together, like clay over a skeleton.
 * Wrist to middle knuckle is 1. x runs to the little finger, y to the fingertips, z out of the back.
 */

/** The way the fingers point while the hand is being sculpted: spread, so they do not melt into each other. */
export const REST_SPREADS = [-0.17, -0.03, 0.11, 0.28];
export const REST_THUMB = [[-0.68, 0.7, -0.2], [-0.52, 0.84, -0.14], [-0.44, 0.89, -0.1]].map((d) => new Vector3(...d).normalize());

/** Bones: 0 forearm, 1 palm, 2 to 4 thumb, then three for each finger from index to little. */
export const THUMB = 2;
export const FINGER = (f: number) => 5 + f * 3;

const FINGER_RADII = [[0.132, 0.119, 0.106, 0.087], [0.134, 0.122, 0.108, 0.089], [0.129, 0.116, 0.102, 0.085], [0.113, 0.1, 0.089, 0.074]];
const THUMB_RADII = [0.18, 0.142, 0.13, 0.1];

type Capsule = { a: Vector3; b: Vector3; ra: number; rb: number };
type Chain = { joints: Vector3[]; parts: Capsule[] };

const chain = (from: Vector3, dirs: Vector3[], lengths: number[], radii: number[]): Chain => {
  const joints = [from.clone()];
  dirs.forEach((d, i) => joints.push(joints[i].clone().addScaledVector(d, lengths[i])));
  const parts = dirs.map((d, i) => {
    const last = i === dirs.length - 1;
    return { a: joints[i], b: last ? joints[i + 1].clone().addScaledVector(d, -radii[i + 1] * 0.75) : joints[i + 1], ra: radii[i], rb: radii[i + 1] };
  });
  return { joints, parts };
};
const fingerWay = (f: number) => new Vector3(Math.sin(REST_SPREADS[f]), Math.cos(REST_SPREADS[f]), 0);

export const FINGER_CHAINS = KNUCKLES.map((k, f) => chain(k, [0, 1, 2].map(() => fingerWay(f)), FINGER_BONES[f], FINGER_RADII[f]));
export const THUMB_CHAIN = chain(WRIST_TO_THUMB, REST_THUMB, THUMB_BONES, THUMB_RADII);

const cap = (a: number[], b: number[], ra: number, rb: number): Capsule => ({ a: new Vector3(...a), b: new Vector3(...b), ra, rb });
const PALM: Capsule[] = [
  ...KNUCKLES.map((k, f) => cap([-0.13 + f * 0.085, 0.06, 0], [k.x, k.y - 0.02, k.z - 0.02], 0.15, [0.135, 0.138, 0.13, 0.115][f])),
  cap([-0.17, 0.22, -0.09], [-0.3, 0.52, -0.12], 0.13, 0.12), // the pad below the thumb
  cap([0.22, 0.16, -0.08], [0.31, 0.6, -0.09], 0.13, 0.11), // the pad below the little finger
];
const ARM: Capsule[] = [-1, 0, 1].map((side) => cap([side * 0.11, 0.08, 0], [side * 0.15, -1.05, 0], 0.158, 0.225));

function toCapsule(x: number, y: number, z: number, { a, b, ra, rb }: Capsule) {
  const [bx, by, bz] = [b.x - a.x, b.y - a.y, b.z - a.z];
  const [px, py, pz] = [x - a.x, y - a.y, z - a.z];
  const k = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)));
  return Math.hypot(px - bx * k, py - by * k, pz - bz * k) - (ra + (rb - ra) * k);
}
/** The smaller of two distances, melting the shapes together within `k`. */
function melt(a: number, b: number, k: number) {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

const toChain = (x: number, y: number, z: number, c: Chain) =>
  melt(melt(toCapsule(x, y, z, c.parts[0]), toCapsule(x, y, z, c.parts[1]), 0.04), toCapsule(x, y, z, c.parts[2]), 0.04);

function toPalm(x: number, y: number, z: number) {
  let d = 9;
  for (const c of PALM) d = melt(d, toCapsule(x, y, z, c), 0.14);
  return d;
}

/** Distance to the skin, negative inside. */
function distance(x: number, y: number, z: number) {
  const hand = melt(toPalm(x, y, z), melt(melt(toCapsule(x, y, z, ARM[0]), toCapsule(x, y, z, ARM[2]), 0.2), toCapsule(x, y, z, ARM[1]), 0.12), 0.2);
  let d = melt(hand, toChain(x, y, z, THUMB_CHAIN), 0.17);
  for (const c of FINGER_CHAINS) {
    // Fingers melt into the palm but never into each other.
    d = Math.min(d, melt(hand, toChain(x, y, z, c), 0.09));
    // Joints stand out a little, more so on the back.
    for (let j = 0; j < 3; j++) {
      const { x: jx, y: jy, z: jz } = c.joints[j];
      const bump = Math.hypot(x - jx, (y - jy) * 0.8, z - jz - (j ? 0.014 : 0.03)) - [0.112, 0.106, 0.092][j] * (c === FINGER_CHAINS[3] ? 0.84 : 1);
      if (bump < 0.12) d = melt(d, bump, 0.05);
    }
  }
  return d;
}

const LOW = [-1.2, -1.0, -0.42];
const HIGH = [0.86, 2.2, 0.36];

export type HandShape = {
  positions: Float32Array;
  normals: Float32Array;
  uvs: Float32Array;
  colors: Float32Array;
  bones: Uint16Array;
  weights: Float32Array;
  index: number[];
};

/** Turns the clay into a mesh: one point in every small cube the skin passes through. */
export function sculptHand(cell = 0.026): HandShape {
  const [nx, ny, nz] = LOW.map((low, i) => Math.ceil((HIGH[i] - low) / cell) + 1);
  const at = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  const field = new Float32Array(nx * ny * nz);
  for (let k = 0; k < nz; k++)
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; ) {
        const d = distance(LOW[0] + i * cell, LOW[1] + j * cell, LOW[2] + k * cell);
        // Far from the skin, the next few cubes cannot contain any of it.
        const skip = Math.max(1, Math.floor(Math.abs(d) / cell / 1.5));
        for (const end = Math.min(nx, i + skip); i < end; i++) field[at(i, j, k)] = d;
      }

  const point = new Int32Array(field.length).fill(-1);
  const places: number[] = [];
  const index: number[] = [];
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        let inside = 0;
        for (let c = 0; c < 8; c++) if (field[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))] < 0) inside++;
        if (inside === 0 || inside === 8) continue;
        point[at(i, j, k)] = places.length / 3;
        // Start in the middle of the cube and slide onto the skin.
        let [x, y, z] = [LOW[0] + (i + 0.5) * cell, LOW[1] + (j + 0.5) * cell, LOW[2] + (k + 0.5) * cell];
        for (let n = 0; n < 3; n++) {
          const g = slope(x, y, z);
          const d = Math.max(-cell, Math.min(cell, distance(x, y, z)));
          x -= g[0] * d;
          y -= g[1] * d;
          z -= g[2] * d;
        }
        places.push(x, y, z);
      }
  // Every grid edge that crosses the skin becomes a square between the four cubes around it.
  const step = [1, nx, nx * ny];
  for (let k = 1; k < nz - 1; k++)
    for (let j = 1; j < ny - 1; j++)
      for (let i = 1; i < nx - 1; i++) {
        const here = at(i, j, k);
        for (let axis = 0; axis < 3; axis++) {
          const [a, b] = [field[here] < 0, field[here + step[axis]] < 0];
          if (a === b) continue;
          const [u, v] = [step[(axis + 1) % 3], step[(axis + 2) % 3]];
          const [p, q, r, s] = [point[here - u - v], point[here - v], point[here], point[here - u]];
          if (Math.min(p, q, r, s) < 0) continue;
          if (a) index.push(p, q, r, p, r, s);
          else index.push(p, r, q, p, s, r);
        }
      }

  const count = places.length / 3;
  const shape: HandShape = {
    positions: new Float32Array(places), normals: new Float32Array(count * 3), uvs: new Float32Array(count * 2),
    colors: new Float32Array(count * 3), bones: new Uint16Array(count * 4), weights: new Float32Array(count * 4), index,
  };
  for (let n = 0; n < count; n++) {
    const [x, y, z] = places.slice(n * 3, n * 3 + 3);
    const normal = slope(x, y, z);
    shape.normals.set(normal, n * 3);
    shape.uvs.set(toUv(x, y), n * 2);
    shape.colors.set(tint(x, y, z, normal[2]), n * 3);
    const strongest = boneWeights(x, y, z).map((w, bone) => ({ w, bone })).sort((a, b) => b.w - a.w).slice(0, 4);
    const total = strongest.reduce((sum, { w }) => sum + w, 0);
    strongest.forEach(({ w, bone }, i) => {
      shape.bones[n * 4 + i] = bone;
      shape.weights[n * 4 + i] = w / total;
    });
  }
  return shape;
}

export const toUv = (x: number, y: number) => [(x - LOW[0]) / (HIGH[0] - LOW[0]), (y - LOW[1]) / (HIGH[1] - LOW[1])];

function slope(x: number, y: number, z: number): [number, number, number] {
  const e = 0.004;
  const g = [
    distance(x + e, y, z) - distance(x - e, y, z),
    distance(x, y + e, z) - distance(x, y - e, z),
    distance(x, y, z + e) - distance(x, y, z - e),
  ];
  const length = Math.hypot(...g) || 1;
  return [g[0] / length, g[1] / length, g[2] / length];
}

const smooth = (from: number, to: number, v: number) => {
  const k = Math.min(1, Math.max(0, (v - from) / (to - from)));
  return k * k * (3 - 2 * k);
};

/** How much each bone moves a point of the skin. */
function boneWeights(x: number, y: number, z: number): number[] {
  const w = new Array<number>(17).fill(0);
  const palm = smooth(-0.2, 0.16, y);
  w[0] = 1 - palm;
  w[1] = palm;
  const p = new Vector3(x, y, z);
  const take = ({ joints }: Chain, first: number, start: [number, number], share: number) => {
    const past = (j: number) => p.clone().sub(joints[j]).dot(joints[j + 1].clone().sub(joints[j]).normalize());
    const on = smooth(...start, past(0)) * share;
    if (on <= 0) return;
    for (let b = 0; b < 5; b++) w[b] *= 1 - on;
    const second = smooth(-0.075, 0.075, past(1));
    const third = smooth(-0.065, 0.065, past(2));
    w[first] += on * (1 - second);
    w[first + 1] += on * second * (1 - third);
    w[first + 2] += on * second * third;
  };
  const nearThumb = toChain(x, y, z, THUMB_CHAIN);
  take(THUMB_CHAIN, THUMB, [-0.02, 0.34], smooth(-0.06, 0.07, toPalm(x, y, z) - nearThumb));
  const reach = FINGER_CHAINS.map((c) => Math.exp(-Math.max(0, toChain(x, y, z, c)) / 0.02));
  const all = reach.reduce((a, b) => a + b, 0);
  const palmOnly = [...w];
  const mixed = new Array<number>(17).fill(0);
  FINGER_CHAINS.forEach((c, f) => {
    w.splice(0, 17, ...palmOnly);
    take(c, FINGER(f), [-0.1, 0.13], smooth(-0.03, 0.03, nearThumb - toChain(x, y, z, c)));
    w.forEach((v, b) => (mixed[b] += (v * reach[f]) / all));
  });
  return mixed;
}

/** Warmer over the joints and fingertips, paler on the palm side: multiplies the skin colour. */
function tint(x: number, y: number, z: number, facing: number): [number, number, number] {
  let warm = 0;
  for (const c of [...FINGER_CHAINS, THUMB_CHAIN])
    c.joints.forEach((j, i) => {
      if (c === THUMB_CHAIN && i === 0) return;
      const d = Math.hypot(x - j.x, y - j.y, z - j.z);
      warm = Math.max(warm, (i === 3 ? 0.9 : 0.6) * (1 - smooth(0.05, i === 3 ? 0.24 : 0.19, d)));
    });
  const pale = smooth(0.2, -0.7, facing);
  return [1 + 0.05 * pale, 1 - 0.2 * warm + 0.05 * pale, 1 - 0.24 * warm + 0.03 * pale];
}
