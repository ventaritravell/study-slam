import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CHOICES, DEFAULT, type Character } from '../character';
import { jointTurns, poseFromCurls, type HandPose } from '../hands/pose';
import type { HandState } from '../hands/types';
import { FINGER, FINGER_CHAINS, REST_SPREADS, REST_THUMB, THUMB, THUMB_CHAIN, sculptHand } from './handShape';
import { furPaint, furShape, type Fur } from './fur';
import { CLAY, WOMBAT } from './animals';
import { DESK } from './deskPlan';
import { meet } from './touch';

const SCALE = 1.26; // stage units from wrist to middle knuckle
const FOLLOW = 0.55; // share of the way to the newest camera picture, each time we draw
const WRIST_BEND = 1.15; // radians the forearm may differ from the hand
/** Where the arm of a hand on the table comes from, out of the picture. */
const SHOULDER = new THREE.Vector3(5, -7.4, 3);
/** Palm down on a desk, and one finger down on a small button. */
const FLAT = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -(Math.PI / 2 + DESK.tilt - 0.1));
const POINT = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -(Math.PI / 2 + DESK.tilt + 0.35));
const HEM = 0.78; // where the sleeve starts, below the wrist
const Y = new THREE.Vector3(0, 1, 0);
const Z = new THREE.Vector3(0, 0, 1);
const OUTLINE = 0x45107a;

let sharedSkin: THREE.BufferGeometry | null = null;
let smallSkin: THREE.BufferGeometry | null = null;

const fading = <T extends THREE.Material>(m: T) => {
  m.alphaHash = true;
  return m;
};

/** A chubby cartoon hand and arm that moves like the player's own: every finger joint and the wrist. */
export class RealHand {
  readonly group = new THREE.Group();
  size = 1;
  opacity = 0;
  private hand = new THREE.Group();
  private bones: THREE.Bone[] = [];
  private rim = { value: new THREE.Color() };
  /** Colour of the arm that shows between the glove and the sleeve. */
  private arm = { value: new THREE.Color() };
  private skin = fading(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.46, clearcoat: 0.18, clearcoatRoughness: 0.5 }));
  private rolled = fading(new THREE.MeshPhysicalMaterial({ roughness: 0.5 }));
  private fur: Fur;
  /** The bare arm: skin with hair on it, in place of a sleeve. */
  private bareArm = fading(new THREE.MeshStandardMaterial({ roughness: 1 }));
  private armFur: Fur[] = [];
  private armCoats: THREE.Mesh[] = [];
  private sleeves: { part: THREE.Mesh; cloth: [THREE.BufferGeometry, THREE.Material]; bare: THREE.BufferGeometry }[] = [];
  private coat: THREE.SkinnedMesh;
  private outline = fading(new THREE.MeshBasicMaterial({ color: OUTLINE, side: THREE.BackSide }));
  private cloth = fading(new THREE.MeshStandardMaterial({ roughness: 0.85 }));
  private longCloth = fading(new THREE.MeshStandardMaterial({ roughness: 0.85 }));
  private plain = fading(new THREE.MeshStandardMaterial({ roughness: 0.85 }));
  private hemPaint = fading(new THREE.MeshStandardMaterial({ roughness: 0.7 }));
  private others: THREE.Material[] = [];
  private gloveParts: THREE.Object3D[] = [];
  private objects = new Map<Character['object'], { parts: THREE.Object3D[]; band?: THREE.Object3D }>();
  private cuff: THREE.Mesh;
  private lower: THREE.Mesh;
  private upper: THREE.Mesh;
  private elbow: THREE.Mesh;
  private palm = new THREE.Quaternion();
  private angles: number[][];
  private thumb: THREE.Vector3[];
  private touch = [0, 0, 0, 0];
  private bare = false;
  private hairy = false;
  /** How far this hand is into a press on a desk, and with what. */
  private pressing = { amount: 0, turn: FLAT };
  private left: boolean;
  /** Where the arm ends, below the wrist. */
  readonly hem = new THREE.Vector3();

  /** `side`: 1 for the arm that comes in from the right, -1 from the left, until the camera knows better.
   * With a `shoulder` it is the hand of a whole person, who has arms of their own. */
  constructor(side: 1 | -1, private shoulder: THREE.Vector3 | null = null) {
    this.left = side < 0;
    const open = poseFromCurls([0, 0, 0, 0, 0]);
    this.angles = open.fingers.map((f) => [...f]);
    this.thumb = open.thumb.map((d) => new THREE.Vector3(...d));

    const parents = [-1, 0, 1, 2, 3, ...[0, 1, 2, 3].flatMap((f) => [1, FINGER(f), FINGER(f) + 1])];
    const places = [new THREE.Vector3(), new THREE.Vector3(), ...[THUMB_CHAIN, ...FINGER_CHAINS].flatMap((c) => c.joints.slice(0, 3))];
    parents.forEach((parent, i) => {
      const bone = new THREE.Bone();
      bone.position.copy(places[i]);
      if (parent >= 0) {
        bone.position.sub(places[parent]);
        this.bones[parent].add(bone);
      }
      this.bones.push(bone);
    });
    // The hands of people on the stage are small: they need less detail and no line around them.
    const shape = shoulder ? (smallSkin ??= skinGeometry(0.055)) : (sharedSkin ??= skinGeometry());
    const skin = new THREE.SkinnedMesh(shape, this.skin);
    skin.add(this.bones[0]);
    skin.updateMatrixWorld(true);
    const skeleton = new THREE.Skeleton(this.bones);
    skin.bind(skeleton);
    skin.frustumCulled = false;
    // The drawn line around the glove: the same hand, slightly larger, seen from the inside.
    const line = new THREE.SkinnedMesh(shape, this.outline);
    line.bind(skeleton, skin.bindMatrix);
    line.frustumCulled = false;
    const layers = this.shoulder ? 9 : 16; // the hands of the others are small
    this.fur = furPaint(0xffffff, { length: 0.07, fine: 42, layers });
    this.coat = new THREE.SkinnedMesh(furShape(shape, layers), this.fur);
    this.coat.bind(skeleton, skin.bindMatrix);
    this.coat.frustumCulled = false;
    this.hand.add(skin, this.coat);
    if (!shoulder) {
      this.hand.add(line);
      this.gloveParts.push(line);
    }

    this.skin.onBeforeCompile = this.rolled.onBeforeCompile = (shader) => {
      shader.uniforms.rim = this.rim;
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 rim;').replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        float edge = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.2);
        totalEmissiveRadiance += edge * rim;`,
      );
    };
    const glowing = this.skin.onBeforeCompile;
    this.skin.onBeforeCompile = (shader, renderer) => {
      glowing.call(this.skin, shader, renderer);
      shader.uniforms.arm = this.arm;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying float down;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\ndown = position.y;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform vec3 arm;\nvarying float down;')
        .replace('#include <color_fragment>', '#include <color_fragment>\nif (down < -0.36) diffuseColor.rgb = arm;');
    };
    this.outline.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace('#include <begin_vertex>', 'vec3 transformed = position + normal * 0.03;')
        // Kept a little behind the hand, so it never shows through where fingers touch.
        .replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position.z += 0.0004 * gl_Position.w;');
    };

    this.addCuff();
    this.addObjects();

    this.cuff = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.09, 16, 40), this.hemPaint);
    this.lower = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.44, 1, 32), this.cloth);
    this.upper = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.62, 1, 32), this.longCloth);
    this.elbow = new THREE.Mesh(new THREE.SphereGeometry(0.61, 28, 18), this.plain);
    this.group.add(this.hand, this.cuff, this.lower, this.upper, this.elbow);
    for (const sleeve of [this.lower, this.upper, this.elbow]) sleeve.visible = !shoulder;
    if (!shoulder) this.addBareArm(layers);
    this.group.traverse((o) => (o.castShadow = o.receiveShadow = true));
    for (const coat of [this.coat, ...this.armCoats]) coat.castShadow = coat.receiveShadow = false;
    skin.receiveShadow = false; // fingers this close together only throw ragged shadows on each other
    for (const part of this.gloveParts) part.castShadow = part.receiveShadow = false;
    this.group.visible = false;
    this.wear(DEFAULT);
  }

  private addBareArm(layers: number) {
    const parts = [
      { part: this.lower, bare: new THREE.CylinderGeometry(0.62, 0.36, 1, 40, 6, true), stretch: 3.2 },
      { part: this.upper, bare: new THREE.CylinderGeometry(0.85, 0.62, 1, 40, 6, true), stretch: 6 },
      { part: this.elbow, bare: new THREE.SphereGeometry(0.61, 36, 24), stretch: 1 },
    ];
    for (const { part, bare, stretch } of parts) {
      const fur = furPaint(0xffffff, { length: 0.08, fine: 34, layers, stretch });
      const coat = new THREE.Mesh(furShape(bare, layers), fur);
      coat.frustumCulled = false;
      part.add(coat);
      this.armFur.push(fur);
      this.armCoats.push(coat);
      this.sleeves.push({ part, cloth: [part.geometry, part.material as THREE.Material], bare });
    }
  }

  /** The rolled edge of the glove. It sits on the forearm, so the wrist bends above it. */
  private addCuff() {
    const profile = [[0.3, 0.06], [0.37, 0.07], [0.42, 0.02], [0.44, -0.12], [0.47, -0.28], [0.46, -0.36], [0.4, -0.39], [0.34, -0.36]];
    const shape = new THREE.LatheGeometry(new THREE.SplineCurve(profile.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(28).reverse(), 48);
    const roll = new THREE.Mesh(shape, this.rolled);
    const line = new THREE.Mesh(shape, this.outline);
    for (const part of this.shoulder ? [roll] : [roll, line]) {
      part.position.y = -0.08;
      part.scale.set(1, 1, 0.84);
      this.bones[0].add(part);
      this.gloveParts.push(part);
    }
  }

  private addObjects() {
    const paint = <T extends THREE.Material>(m: T) => {
      this.others.push(fading(m));
      return m;
    };
    const dark = paint(new THREE.MeshStandardMaterial({ color: 0x10233f, roughness: 0.4 }));
    const light = paint(new THREE.MeshBasicMaterial({ color: 0x5ff2e6, toneMapped: false }));
    const gold = paint(new THREE.MeshStandardMaterial({ color: 0xf2c84b, roughness: 0.25, metalness: 0.55, emissive: 0x6b4a00, emissiveIntensity: 0.4 }));
    const add = (bone: number, shape: THREE.BufferGeometry, material: THREE.Material, at: number[], turn = [0, 0, 0], into?: THREE.Object3D) => {
      const mesh = new THREE.Mesh(shape, material);
      mesh.position.set(at[0], at[1], at[2]);
      mesh.rotation.set(turn[0], turn[1], turn[2]);
      (into ?? this.bones[bone]).add(mesh);
      return mesh;
    };

    const watch = new THREE.Group();
    const strap = add(0, new THREE.TorusGeometry(0.33, 0.065, 14, 44), dark, [0, 0, 0], [Math.PI / 2, 0, 0], watch);
    strap.scale.set(1, 0.72, 2);
    add(0, new RoundedBoxGeometry(0.42, 0.32, 0.13, 4, 0.06), gold, [0, 0, 0.27], [0, 0, 0], watch);
    add(0, new RoundedBoxGeometry(0.31, 0.21, 0.04, 3, 0.018), light, [0, 0, 0.33], [0, 0, 0], watch);

    const beads = new THREE.Group();
    const colours = [0xebd989, 0x43b3af, 0xff9cc8, 0x9b82f5, 0xffffff].map((color) => paint(new THREE.MeshPhysicalMaterial({ color, roughness: 0.25, clearcoat: 0.6 })));
    const bead = new THREE.SphereGeometry(0.07, 16, 12);
    for (const [row, y] of [0.07, -0.08].entries())
      for (let i = 0; i < 16; i++) {
        const a = ((i + row / 2) / 16) * Math.PI * 2;
        add(0, bead, colours[(i + row * 2) % 5], [Math.cos(a) * 0.36, y, Math.sin(a) * 0.27], [0, 0, 0], beads);
      }
    this.bones[0].add(watch, beads);

    const along = new THREE.Vector3(Math.sin(REST_SPREADS[1]), Math.cos(REST_SPREADS[1]), 0);
    const ring = new THREE.Group();
    ring.position.copy(along).multiplyScalar(0.2);
    ring.quaternion.setFromUnitVectors(Y, along);
    add(0, new THREE.TorusGeometry(0.168, 0.032, 14, 36), gold, [0, 0, 0], [Math.PI / 2, 0, 0], ring);
    add(0, new THREE.OctahedronGeometry(0.085), light, [0, 0, 0.21], [0, 0, 0], ring);
    this.bones[FINGER(1)].add(ring);

    const bolt = new THREE.Shape([[0.05, 0.27], [-0.16, -0.04], [-0.02, -0.04], [-0.06, -0.27], [0.16, 0.07], [0.02, 0.07]].map(([x, y]) => new THREE.Vector2(x, y)));
    const badge = add(1, new THREE.CylinderGeometry(0.31, 0.33, 0.08, 40), dark, [0.02, 0.5, 0.25], [Math.PI / 2 - 0.05, 0, 0]);
    const flash = add(1, new THREE.ExtrudeGeometry(bolt, { depth: 0.03, bevelSize: 0.01, bevelThickness: 0.01 }), light, [0.02, 0.5, 0.285], [-0.05, 0, 0]);

    this.objects.set('watch', { parts: [watch], band: watch });
    this.objects.set('beads', { parts: [beads], band: beads });
    this.objects.set('ring', { parts: [ring] });
    this.objects.set('bolt', { parts: [badge, flash] });
  }

  get isLeft() {
    return this.left;
  }

  /** Frees what only this hand uses. Its shape is shared. */
  dispose() {
    for (const m of [this.skin, this.fur, this.bareArm, ...this.armFur, this.rolled, this.outline, this.cloth, this.longCloth, this.plain, this.hemPaint, ...this.others]) m.dispose();
  }

  wear({ face, hand, glove, clothes, object }: Character) {
    const gloved = hand === 'glove';
    const colour = new THREE.Color(gloved ? CHOICES.glove[glove].color : CLAY);
    // Only the wombat has hair on its arms.
    this.hairy = face === 'wombat';
    const arm = this.hairy ? WOMBAT : CLAY;
    this.skin.color.copy(colour);
    this.fur.color.set(arm);
    this.fur.below.value = -0.42;
    this.bare = clothes === 'fur';
    for (const m of [this.bareArm, ...this.armFur]) m.color.set(arm);
    for (const { part, cloth, bare } of this.sleeves) [part.geometry, part.material] = this.bare ? [bare, this.bareArm] : cloth;
    this.cuff.visible = !this.bare;

    this.arm.value.set(arm);
    this.rolled.color.copy(colour);
    this.skin.vertexColors = false;
    this.skin.needsUpdate = true;
    this.skin.roughness = gloved ? 0.62 : 0.78;
    this.skin.clearcoat = gloved ? 0.18 : 0;
    // A glove shades towards violet at its edges. Dark clay needs a light edge to be seen on the dark stage.
    this.rim.value.set(gloved ? 0x8a5cff : 0xa9c6d8).multiplyScalar(gloved ? 0.5 : this.shoulder ? 0.08 : 0.3);
    for (const part of this.gloveParts) part.visible = gloved;
    for (const [name, { parts, band }] of this.objects) {
      for (const part of parts) part.visible = name === object;
      if (band) band.position.y = gloved ? -0.6 : -0.34;
    }
    if (clothes === 'fur') return;
    const look = CLOTHES[clothes];
    this.cloth.map = look.near;
    this.longCloth.map = look.far;
    this.plain.color.set(look.colour);
    this.hemPaint.color.set(look.hem);
    this.hemPaint.emissive.set(look.glows ? look.hem : 0);
    for (const m of [this.cloth, this.longCloth]) m.needsUpdate = true;
  }

  /** `at` is the middle of the palm. `punch` is 0..1: how far into a slam the hand is. */
  draw(state: HandState, at: THREE.Vector3, punch: number, size: number) {
    this.opacity += ((state.visible ? 1 : 0) - this.opacity) * 0.2;
    if (state.visible && this.opacity > 0.95) this.opacity = 1;
    this.group.visible = this.opacity > 0.01;
    if (!this.group.visible) return;
    for (const m of [this.skin, this.bareArm, this.rolled, this.outline, this.cloth, this.longCloth, this.plain, this.hemPaint, ...this.others]) m.opacity = this.opacity;
    this.coat.visible = this.hairy && this.opacity > 0.9; // hairs cannot fade
    for (const coat of this.armCoats) coat.visible = this.bare && this.coat.visible;
    this.size += (size - this.size) * 0.15;

    if (state.visible) this.follow(state.pose ?? poseFromCurls(state.fingers), state.pose !== null);
    this.bend();
    this.place(at, state.pose ? punch * 0.35 : punch);
  }

  /** Turns the hand down onto a desk, for the next drawing. With one finger for a small button. */
  press(amount: number, finger: boolean) {
    this.pressing = { amount, turn: finger ? POINT : FLAT };
  }

  /** Puts something in the hand. */
  hold(thing: THREE.Object3D) {
    thing.position.set(0, 0.55, -0.34);
    this.bones[1].add(thing);
  }

  /** Moves the drawn hand this much of the way until the tip of its first finger is at `to`. */
  touchWith(to: THREE.Vector3, amount: number) {
    this.hand.updateMatrix();
    this.hand.updateMatrixWorld(true);
    const [, , last, end] = FINGER_CHAINS[0].joints;
    const tip = this.bones[FINGER(0) + 2].localToWorld(end.clone().sub(last));
    const by = to.clone().sub(this.group.worldToLocal(tip)).multiplyScalar(amount);
    for (const part of [this.hand.position, this.cuff.position, this.hem]) part.add(by);
  }

  /** Moves every joint most of the way to where the camera last saw it. */
  private follow(pose: HandPose, real: boolean) {
    const k = real ? FOLLOW : 0.3;
    if (real) this.left = pose.left;
    pose.fingers.forEach((want, f) => want.forEach((v, j) => (this.angles[f][j] += (v - this.angles[f][j]) * k)));
    pose.thumb.forEach((want, j) => this.thumb[j].lerp(new THREE.Vector3(...want), k).normalize());
    pose.touch.forEach((want, f) => (this.touch[f] += ((want < 0.02 ? 0 : want) - this.touch[f]) * k));
    // Without a camera the hand leans back a little, as a raised hand does.
    const palm = real ? new THREE.Quaternion(...pose.palm) : new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.12, 0.25, 0.12));
    this.palm.slerp(palm, k);
  }

  private bend() {
    const touch = this.touch.map((t) => (t < 0.02 ? 0 : t));
    const { fingers, thumb } = meet({ fingers: this.angles, thumb: this.thumb.map((d) => d.toArray()), touch });
    const chain = (first: number, turns: THREE.Quaternion[]) => {
      let before = new THREE.Quaternion();
      turns.forEach((turn, j) => {
        this.bones[first + j].quaternion.copy(before.clone().invert().multiply(turn));
        before = turn;
      });
    };
    fingers.forEach((angles, f) => {
      const rest = new THREE.Quaternion().setFromAxisAngle(Z, REST_SPREADS[f]);
      const total = new THREE.Quaternion();
      chain(FINGER(f), jointTurns(angles).map((turn) => total.multiply(turn).clone().multiply(rest)));
    });
    chain(THUMB, thumb.map((d, j) => new THREE.Quaternion().setFromUnitVectors(REST_THUMB[j], new THREE.Vector3(...d))));
  }

  private place(at: THREE.Vector3, punch: number) {
    // A left hand is a right hand in the mirror.
    const side = this.left ? -1 : 1;
    const scale = SCALE * this.size;
    const mirror = (v: THREE.Vector3) => v.set(v.x * side, v.y, v.z);
    const { amount, turn } = this.pressing;
    const palm = this.palm.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -punch * 1.1)).slerp(turn, amount);
    const wrist = mirror(new THREE.Vector3(0, -0.55, 0).applyQuaternion(palm)).multiplyScalar(scale).add(at);

    // The camera sees no elbow. The forearm points at the shoulder, as far as a wrist can bend.
    const shoulder = mirror((this.shoulder ?? SHOULDER).clone());
    const down = mirror(shoulder.clone().sub(wrist).normalize());
    const straight = new THREE.Vector3(0, -1, 0).applyQuaternion(palm);
    const apart = straight.angleTo(down);
    const bend = new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(straight, down), Math.min(1, WRIST_BEND / Math.max(apart, 1e-6)));
    const forearm = bend.clone().multiply(palm);

    this.bones[0].quaternion.copy(forearm);
    this.bones[1].quaternion.copy(forearm.clone().invert().multiply(palm));
    this.hand.position.copy(wrist);
    this.hand.scale.set(scale * side, scale, scale);

    const way = mirror(straight.applyQuaternion(bend));
    const hem = this.hem.copy(wrist).addScaledVector(way, HEM * scale);
    const elbow = wrist.clone().addScaledVector(way, 4 * scale);
    this.cuff.position.copy(hem);
    this.cuff.quaternion.setFromUnitVectors(Z, way);
    this.cuff.scale.setScalar(scale);
    this.elbow.position.copy(elbow);
    this.elbow.scale.setScalar(scale);
    between(this.lower, elbow, hem, scale);
    between(this.upper, shoulder.lerp(elbow, -1.2), elbow, scale); // on past the shoulder, out of the picture
  }
}

/** Stretches a sleeve from its wide end to its narrow end. */
export function between(sleeve: THREE.Mesh, wide: THREE.Vector3, narrow: THREE.Vector3, scale: number) {
  const reach = wide.clone().sub(narrow);
  sleeve.position.copy(narrow).addScaledVector(reach, 0.5);
  sleeve.scale.set(scale, reach.length(), scale);
  sleeve.quaternion.setFromUnitVectors(Y, reach.normalize());
}

function skinGeometry(cell?: number) {
  const { positions, normals, colors, bones, weights, index } = sculptHand(cell);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(bones, 4));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(weights, 4));
  g.setIndex(index);
  return g;
}

type Paint = (colour: string, x: number, y: number, w: number, h: number) => void;
type Clothes = { colour: string; hem: string; glows?: boolean; near: THREE.Texture; far: THREE.Texture };

/** `forearm` paints the part near the hand, whose end is at the top of the picture's lower edge (y = 256). */
const clothes = (colour: string, hem: string, forearm: (p: Paint) => void, upper = forearm, repeat = 1, glows = false): Clothes => ({
  colour, hem, glows, near: cloth(colour, forearm, 1), far: cloth(colour, upper, repeat),
});

export const CLOTHES: Record<Exclude<Character['clothes'], 'fur'>, Clothes> = {
  stripes: clothes('#1f6f86', '#43b3af', (p) => [0, 64, 128, 192].forEach((y) => p('#43b3af', 0, y, 256, 32)), undefined, 2.75),
  varsity: clothes('#1b4a72', '#ebd989', (p) => {
    p('#ebd989', 0, 176, 256, 26);
    p('#ebd989', 0, 214, 256, 10);
  }, () => {}),
  hoodie: clothes('#6d5bd0', '#5746b4', (p) => {
    for (const x of [40, 168]) p('#ff9cc8', x, 0, 14, 256);
  }),
  space: clothes('#e4ebf5', '#5ff2e6', (p) => {
    p('#9fb2cc', 0, 150, 256, 10);
    p('#9fb2cc', 0, 60, 256, 10);
    p('#f28c38', 0, 90, 256, 30);
  }, (p) => p('#9fb2cc', 0, 60, 256, 6), 1, true),
};

function cloth(colour: string, draw: (p: Paint) => void, repeat: number) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const c = canvas.getContext('2d')!;
  const paint: Paint = (fill, x, y, w, h) => {
    c.fillStyle = fill;
    c.fillRect(x, y, w, h);
  };
  paint(colour, 0, 0, 256, 256);
  draw(paint);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.y = repeat;
  return map;
}
