import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Animal } from '../character';

/** Their hands, feet and noses are dark clay. */
export const CLAY = 0x3d3f44;
export const WOMBAT = 0x57443a;

type Egg = { at: [number, number, number]; size: [number, number, number] };
export type Build = {
  /** The body from the bottom to the top, turned around: [how wide, how high]. */
  body: number[][];
  /** The middle of the head, and its half width, height and depth. */
  head: Egg;
  /** From the middle of the head. */
  eyes: [number, number];
  eyeSize: number;
  mouth: number;
  /** Furry and clay parts of the head, from its middle. */
  fur: Egg[];
  clay: Egg[];
  ears?: { at: [number, number, number]; size: number; lean: number };
  tail?: boolean;
  spines?: boolean;
  /** Which markings its head, body and tail have, as numbered in MARKINGS. */
  marks: [number, number, number];
};

const PEAR = [[0, 0.3], [0.62, 0.33], [0.98, 0.72], [1.08, 1.3], [0.98, 1.9], [0.78, 2.4], [0.5, 2.75], [0, 2.86]];
export const ANIMALS: Record<Animal, Build> = {
  raccoon: {
    body: PEAR, head: { at: [0, 3.2, 0.1], size: [1.02, 0.78, 0.8] }, eyes: [0.23, 0.12], eyeSize: 0.18, mouth: -0.44,
    fur: [{ at: [0, -0.26, 0.6], size: [0.4, 0.3, 0.42] }], clay: [{ at: [0, -0.12, 1], size: [0.19, 0.15, 0.13] }],
    ears: { at: [0.68, 0.56, -0.05], size: 1, lean: 0.5 }, tail: true, marks: [1, 2, 3],
  },
  panda: {
    body: PEAR, head: { at: [0, 3.2, 0.1], size: [1.02, 0.8, 0.8] }, eyes: [0.22, 0.16], eyeSize: 0.18, mouth: -0.4,
    fur: [], clay: [{ at: [0, -0.2, 0.64], size: [0.42, 0.34, 0.34] }, { at: [0, -0.06, 0.97], size: [0.16, 0.13, 0.1] }],
    ears: { at: [0.72, 0.56, -0.05], size: 1.02, lean: 0.6 }, tail: true, marks: [4, 5, 6],
  },
  wombat: {
    body: [[0, 0.3], [0.8, 0.33], [1.16, 0.75], [1.24, 1.35], [1.16, 2], [0.98, 2.5], [0.62, 2.85], [0, 2.95]],
    head: { at: [0, 3.22, 0.1], size: [1.08, 0.82, 0.84] }, eyes: [0.42, 0.18], eyeSize: 0.17, mouth: -0.5,
    fur: [], clay: [{ at: [0, -0.08, 0.84], size: [0.25, 0.32, 0.2] }],
    ears: { at: [0.72, 0.6, -0.05], size: 0.7, lean: 0.55 }, marks: [7, 7, 7],
  },
  hedgehog: {
    body: [[0, 0.3], [0.56, 0.33], [0.86, 0.7], [0.95, 1.25], [0.86, 1.85], [0.7, 2.3], [0.48, 2.65], [0, 2.8]],
    head: { at: [0, 3, 0.22], size: [0.76, 0.72, 0.66] }, eyes: [0.2, 0.22], eyeSize: 0.175, mouth: -0.3,
    fur: [], clay: [{ at: [0, -0.06, 0.42], size: [0.44, 0.44, 0.34] }, { at: [0, -0.12, 0.74], size: [0.25, 0.2, 0.36] }, { at: [0, -0.07, 1.08], size: [0.13, 0.12, 0.1] }],
    spines: true, marks: [8, 8, 8],
  },
};

/** Where a tail begins, and the way it goes. */
const TAIL = new THREE.Vector3(0.62, 0.8, -0.45);
const TAIL_WAY = new THREE.Vector3(0.78, 0.55, -0.3).normalize();
const vec = (v: THREE.Vector3) => `vec3(${v.toArray().map((n) => n.toFixed(4)).join()})`;

/** Colours of the fur at a place on the head, body or tail, for the graphics card. Heads are measured from their middle. */
export const MARKINGS = `
  vec3 ink(float r, float g, float b) { return pow(vec3(r, g, b) / 255., vec3(2.2)) * .62; } // the stage lights are strong
  float blob(vec2 p, vec2 at, vec2 size, float turn) {
    p -= at;
    p = vec2(p.x * cos(turn) + p.y * sin(turn), p.y * cos(turn) - p.x * sin(turn)) / size;
    return 1. - smoothstep(.9, 1.06, length(p));
  }
  vec3 markings(int kind, vec3 p, vec3 plain) {
    if (kind == 0) return plain;
    vec2 q = vec2(abs(p.x), p.y);
    float front = smoothstep(-.12, .02, p.z);
    float inEar = blob(q, vec2(.8, .83), vec2(.19, .24), -.5) * smoothstep(.0, .06, p.z);
    vec3 cream = ink(238., 224., 200.);
    if (kind == 1) {
      vec3 c = ink(112., 107., 106.);
      c = mix(c, cream, front * blob(q, vec2(.5, -.02), vec2(.74, .42), -.5));
      c = mix(c, ink(52., 51., 54.), front * blob(q, vec2(.5, -.04), vec2(.5, .27), -.55));
      c = mix(c, ink(96., 92., 92.), front * blob(q, vec2(0., .35), vec2(.12, .42), 0.));
      c = mix(c, cream, front * blob(q, vec2(0., -.38), vec2(.42, .33), 0.));
      c = mix(c, cream, smoothstep(.5, .56, q.y) * smoothstep(.36, .44, q.x));
      return mix(c, ink(46., 46., 50.), inEar);
    }
    if (kind == 2) return ink(158., 150., 143.);
    if (kind == 4) {
      vec3 c = ink(232., 108., 24.);
      c = mix(c, ink(112., 46., 26.), front * blob(q, vec2(.46, -.12), vec2(.24, .46), .35));
      c = mix(c, cream, front * blob(q, vec2(.78, -.14), vec2(.17, .46), .25));
      c = mix(c, cream, front * blob(q, vec2(.3, .46), vec2(.17, .1), -.4));
      c = mix(c, cream, front * blob(q, vec2(0., -.56), vec2(.4, .16), 0.));
      c = mix(c, cream, smoothstep(.5, .56, q.y) * smoothstep(.4, .48, q.x));
      return mix(c, ink(96., 42., 26.), inEar);
    }
    if (kind == 5) return mix(ink(84., 34., 20.), ink(226., 100., 20.), smoothstep(.5, 1.3, p.y));
    if (kind == 7) return ink(136., 108., 92.);
    if (kind == 8) return ink(226., 200., 160.);
    float ring = smoothstep(.42, .5, abs(fract(dot(p - ${vec(TAIL)}, ${vec(TAIL_WAY)}) * 2.1) - .5) * 2.);
    return kind == 3 ? mix(ink(58., 57., 60.), ink(186., 178., 168.), ring) : mix(ink(118., 48., 26.), ink(232., 116., 36.), ring);
  }`;

export const headShape = () => new THREE.SphereGeometry(1, 36, 24);

export function bodyLine(build: Build) {
  return new THREE.SplineCurve(build.body.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(30).map((p) => p.setX(Math.max(0, p.x)));
}

/** A soft triangle, a little flat. */
export function earShape() {
  const line = new THREE.SplineCurve([[0.33, 0], [0.32, 0.16], [0.24, 0.36], [0.12, 0.5], [0, 0.54]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(14).map((p) => p.setX(Math.max(0, p.x)));
  return new THREE.LatheGeometry(line, 24).scale(1, 1, 0.5);
}

export function tailShape() {
  const line = new THREE.SplineCurve([[0, -0.1], [0.24, 0.05], [0.4, 0.45], [0.46, 0.95], [0.4, 1.4], [0.22, 1.68], [0, 1.76]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(18).map((p) => p.setX(Math.max(0, p.x)));
  const turn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), TAIL_WAY);
  return new THREE.LatheGeometry(line, 20).applyQuaternion(turn).translate(TAIL.x, TAIL.y, TAIL.z);
}

export function footShape() {
  const leg = new THREE.LatheGeometry([[0, 0], [0.26, 0], [0.32, 0.06], [0.31, 0.24], [0.27, 0.62]].map(([x, y]) => new THREE.Vector2(x, y)), 24);
  const toes = [-1, 0, 1].map((i) => new THREE.SphereGeometry(0.13, 14, 10).scale(1, 0.95, 1.3).translate(i * 0.18, 0.12, 0.3 - Math.abs(i) * 0.05));
  return mergeGeometries([leg, ...toes]);
}

const SHELL = { at: new THREE.Vector3(0, 2.02, -0.2), size: new THREE.Vector3(1.2, 1.74, 0.9) };
export const shellShape = () => new THREE.SphereGeometry(1, 32, 24).scale(SHELL.size.x, SHELL.size.y, SHELL.size.z).translate(SHELL.at.x, SHELL.at.y, SHELL.at.z);

/** Hundreds of spines around the back, dark at the root and pale at the tip, as one shape. */
export function spineShape() {
  const spines: THREE.BufferGeometry[] = [];
  const [root, band, tip] = [0x4a3527, 0x6d4f38, 0xf0dcb4].map((c) => new THREE.Color(c));
  const up = new THREE.Vector3(0, 1, 0);
  const many = 1900;
  for (let i = 0; i < many; i++) {
    // Evenly over an egg, turned a golden angle each time.
    const y = 1 - (2 * (i + 0.5)) / many;
    const around = i * 2.39996;
    const r = Math.sqrt(1 - y * y);
    const way = new THREE.Vector3(Math.cos(around) * r, y, Math.sin(around) * r);
    if (way.z > 0.3 || way.y < -0.86) continue;
    const at = way.clone().multiply(SHELL.size).add(SHELL.at);
    const wild = (n: number) => Math.sin(i * n) * 0.13;
    const out = way.clone().divide(SHELL.size).normalize().add(new THREE.Vector3(wild(12.9), 0.06 + wild(78.2), wild(37.7) - 0.05)).normalize();
    const long = 0.46 + 0.08 * Math.sin(i * 5.3);
    const spine = new THREE.ConeGeometry(0.044, long, 4, 2, true).translate(0, long / 2 - 0.04, 0);
    const ys = spine.getAttribute('position');
    const colours = new Float32Array(ys.count * 3);
    for (let v = 0; v < ys.count; v++) {
      const k = (ys.getY(v) + 0.04) / long;
      const c = k < 0.5 ? root.clone().lerp(band, k * 2) : band.clone().lerp(tip, Math.min(1, (k - 0.5) * 2.6));
      c.toArray(colours, v * 3);
    }
    spine.setAttribute('color', new THREE.BufferAttribute(colours, 3));
    spines.push(spine.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, out)).translate(at.x, at.y, at.z));
  }
  return mergeGeometries(spines);
}

/** Five points and a round foot. */
export function crownShape() {
  const shape = new THREE.CylinderGeometry(0.46, 0.37, 0.5, 40, 4, true);
  const at = shape.getAttribute('position');
  for (let i = 0; i < at.count; i++) {
    const k = (at.getY(i) + 0.25) / 0.5;
    const point = Math.abs(((((i % 41) / 40) * 5) % 1) * 2 - 1);
    at.setY(i, k * (0.24 + 0.3 * point));
  }
  shape.computeVertexNormals();
  return shape;
}

type Paint = (color: number, more?: THREE.MeshStandardMaterialParameters) => THREE.Material;
/** Something to hold, standing up from the fist, in the units of a hand. */
export function heldThing(what: 'leaf' | 'horn', paint: Paint) {
  const group = new THREE.Group();
  const add = (shape: THREE.BufferGeometry, material: THREE.Material, at: number[], turn = 0) => {
    const mesh = new THREE.Mesh(shape, material);
    mesh.position.set(at[0], at[1], at[2]);
    mesh.rotation.z = turn;
    group.add(mesh);
  };
  if (what === 'horn') {
    const line = [[0.1, -0.5], [0.14, -0.5], [0.13, 0.1], [0.17, 0.7], [0.3, 1.15], [0.56, 1.5], [0.6, 1.52], [0.52, 1.46], [0.24, 1.1], [0.1, 0.6], [0, 0.5]];
    add(new THREE.LatheGeometry(line.map(([x, y]) => new THREE.Vector2(x, y)), 32), paint(0xf7cf1d, { roughness: 0.5, side: THREE.DoubleSide }), [0, 0, 0], -0.3);
    return group;
  }
  const green = paint(0x6f8f45, { roughness: 0.8 });
  const stem = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, -0.7, 0), new THREE.Vector3(0, 0.6, 0), new THREE.Vector3(0.4, 1.6, 0));
  add(new THREE.TubeGeometry(stem, 16, 0.045, 8), green, [0, 0, 0]);
  const leaf = new THREE.SphereGeometry(1, 18, 12).scale(0.17, 0.5, 0.05).translate(0, 0.5, 0);
  for (const [k, turn] of [[0.55, 1], [0.6, -1.15], [0.78, 0.8], [0.8, -1.2], [1, -0.35]]) add(leaf, green, stem.getPoint(k).toArray(), turn);
  return group;
}
