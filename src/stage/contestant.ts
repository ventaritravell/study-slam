import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CHOICES, type Character } from '../character';
import { NO_HAND, type HandState } from '../hands/types';
import type { Live } from '../net/live';
import { furPaint, furShape } from './fur';
import { COLOURS, NIGHT, poster } from './label';
import { BUZZER, colourPads } from './layout';
import { CLOTHES, RealHand, between } from './realHand';

/** Someone who stands on the stage. The ghost is who you play against when you are alone. */
export type Person = { id: string; name: string; colour: string; look: Character | 'ghost' };
export type Mood = 'calm' | 'happy' | 'sad' | 'thinking';

/** Sizes are in the person's own units, with the floor at 0. */
const HEAD = 3.72; // of the ghost
const SHOULDER = new THREE.Vector3(0.78, 2.45, 0.1);
const ARM = 0.85; // each half
const TOP = { y: 2.02, z: 1.4 }; // of the desk
const HAND_SIZE = 0.58;
const TOP_FROM_TO = [0.95, 2.7]; // where a top begins and ends on the body
const LAYERS = 12; // of fur
const DEEP = 0.82; // their bodies are a little flat
const PRESS_MS = 420;
const EASE = 0.3;
/** Hands that are not seen hold on to the desk. */
const REST: HandState = { ...NO_HAND, visible: true, fingers: [0.8, 0.9, 0.9, 0.9, 0.9] };

type Shape = { outline: number[][]; face: number; apart: number };
/** Two bodies, each a line from the bottom to the top that is turned around: [how wide, how high]. Then how high the eyes are and how far from the middle. */
const PEAR: Shape = { outline: [[0, 0.3], [0.7, 0.34], [1.03, 0.75], [1.16, 1.4], [1.07, 2.05], [0.89, 2.65], [0.76, 3.1], [0.71, 3.55], [0.56, 3.98], [0.3, 4.2], [0, 4.26]], face: 3.3, apart: 0.15 };
const PEBBLE: Shape = { outline: [[0, 0.3], [0.7, 0.33], [0.93, 0.62], [0.98, 1.3], [0.97, 2.2], [0.96, 2.95], [0.88, 3.45], [0.66, 3.82], [0.34, 3.98], [0, 4.02]], face: 2.98, apart: 0.24 };
const BODY: Record<Character['face'], Shape> = { puff: PEAR, pebble: PEBBLE, horns: PEAR, ears: PEBBLE, glasses: PEBBLE, cap: PEAR };
const CAP = 3.62;

type Solid = THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
const ball = new THREE.SphereGeometry(1, 28, 20);
const tube = new THREE.CylinderGeometry(1, 1, 1, 20);
const limb = new THREE.CylinderGeometry(0.2, 0.25, 1, 20, 3, true);
const joint = new THREE.SphereGeometry(0.21, 20, 14);

/** A whole person behind a desk with buttons. Their arms and fingers do what the player's do. */
export class Contestant {
  readonly group = new THREE.Group();
  readonly head = new THREE.Group();
  private body = new THREE.Group();
  /** All of a creature but its arms: it turns as a whole. */
  private trunk = new THREE.Group();
  private desk = new THREE.Group();
  private hands: RealHand[] = [];
  private arms: { near: Solid; far: Solid; elbow: Solid }[] = [];
  private at = [1, -1].map((side) => new THREE.Vector3(side * 0.5, 2.3, 1.2));
  private eyes: THREE.Object3D[] = [];
  private pupils: THREE.Object3D[] = [];
  private brows: THREE.Object3D[] = [];
  private mouth!: THREE.Object3D;
  private mouths: Partial<Record<Mood, THREE.Object3D>> = {};
  private skin: THREE.Material | null = null;
  private red!: Solid;
  private buttons: Solid[] = [];
  private pressed = [-Infinity, -Infinity, -Infinity, -Infinity, -Infinity];
  private reach = [0, 1].map(() => ({ to: new THREE.Vector3(), at: -Infinity }));
  private sleeved = false;
  private live: Live = { hands: [NO_HAND, NO_HAND], pads: 0, chosen: 0, blocks: [], hits: [] };
  private own: { dispose(): void }[] = [];
  private seed = Math.random() * 1000;
  private felt = { happy: 0, sad: 0 };
  mood: Mood = 'calm';
  /** Where they look, -1 left to 1 right. */
  gaze = 0;

  constructor(readonly person: Person) {
    const { look, colour, name } = person;
    this.group.add(this.body, this.desk);
    if (look === 'ghost') this.makeGhost();
    else this.makeCreature(look, colour);
    this.makeDesk(name, colour);
    // What never moves by itself becomes one shape for each paint: far fewer things to draw.
    const moving = new Set<THREE.Object3D>([...this.eyes, ...this.brows, this.mouth, this.head, this.trunk, this.red, ...this.buttons, ...this.stubs, ...this.hands.map((h) => h.group), ...this.arms.flatMap((a) => Object.values(a))]);
    for (const part of [this.body, this.trunk, this.head, this.desk]) this.fuse(part, moving);
    if (look !== 'ghost') this.growFur(look);
    this.group.traverse((part) => (part.castShadow = false));
  }

  private fuse(into: THREE.Object3D, moving: Set<THREE.Object3D>) {
    const byPaint = new Map<THREE.Material, THREE.Mesh[]>();
    const collect = (from: THREE.Object3D) => {
      for (const part of from.children) {
        if (moving.has(part)) continue;
        if (part instanceof THREE.Mesh) byPaint.set(part.material, [...(byPaint.get(part.material) ?? []), part]);
        else collect(part);
      }
    };
    into.updateWorldMatrix(true, true);
    collect(into);
    const back = into.matrixWorld.clone().invert();
    for (const [paint, parts] of byPaint) {
      const shapes = parts.map((part) => (part.geometry.index ? part.geometry.toNonIndexed() : part.geometry.clone()).applyMatrix4(back.clone().multiply(part.matrixWorld)));
      const mesh = new THREE.Mesh(this.shape(mergeGeometries(shapes)), paint);
      for (const part of parts) part.removeFromParent();
      into.add(mesh);
    }
  }

  /** Without hands and desk, for a picture of the face. */
  posing(on: boolean) {
    for (const { group } of this.hands) group.scale.setScalar(on ? 0 : 1);
    for (const arm of this.arms) for (const part of Object.values(arm)) part.visible = !on;
    if (on) this.desk.visible = false;
  }

  private growFur({ skin, face, clothes }: Character) {
    const colour = CHOICES.skin[skin].color;
    const wear = (part: THREE.Mesh, fur: THREE.Material) => {
      const coat = new THREE.Mesh(furShape(part.geometry, LAYERS), fur);
      coat.frustumCulled = false;
      part.add(coat);
    };
    const { face: high, apart } = BODY[face];
    const top = clothes === 'fur' ? [9e3, 9e3] : TOP_FROM_TO;
    const fur = furPaint(colour, {
      length: 0.13, fine: 27, layers: LAYERS, under: [top[0], top[1], face === 'cap' ? CAP : 9e3],
      face: [high - 0.08, apart + 0.2, 0.3], cheeks: face === 'pebble' || face === 'ears' ? [apart + 0.24, high - 0.13] : undefined,
    });
    this.own.push(fur);
    for (const part of [...this.trunk.children]) if (part instanceof THREE.Mesh && part.material === this.skin) wear(part, fur);
    if (clothes !== 'fur') return;
    const arm = furPaint(colour, { length: 0.1, fine: 27, layers: LAYERS, stretch: ARM });
    const elbow = furPaint(colour, { length: 0.1, fine: 27, layers: LAYERS });
    this.own.push(arm, elbow);
    for (const { near, far, elbow: bend } of this.arms) for (const [part, paint] of [[near, arm], [far, arm], [bend, elbow]] as const) wear(part, paint);
  }

  private paint(color: number | string, more: THREE.MeshStandardMaterialParameters = {}) {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...more });
    this.own.push(m);
    return m;
  }

  private add(into: THREE.Object3D, shape: THREE.BufferGeometry, material: THREE.Material, at: number[], size: number[] = [1, 1, 1], turn: number[] = [0, 0, 0]) {
    const mesh = new THREE.Mesh(shape, material) as Solid;
    mesh.position.set(at[0], at[1], at[2]);
    mesh.scale.set(size[0], size[1], size[2]);
    mesh.rotation.set(turn[0], turn[1], turn[2]);
    into.add(mesh);
    return mesh;
  }

  private shape<T extends THREE.BufferGeometry>(geometry: T) {
    this.own.push(geometry);
    return geometry;
  }

  private makeCreature(look: Character, colour: string) {
    const skin = (this.skin = this.paint(CHOICES.skin[look.skin].color, { roughness: 1 }));
    const { trunk, head } = this;
    const { outline, face, apart } = BODY[look.face];
    this.body.add(trunk);
    const line = new THREE.SplineCurve(outline.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(48).map((p) => p.setX(Math.max(0, p.x)));
    const wide = (y: number) => line.reduce((best, p) => (Math.abs(p.y - y) < Math.abs(best.y - y) ? p : best)).x;
    this.add(trunk, this.shape(new THREE.LatheGeometry(line, 44)), skin, [0, 0, 0], [1, 1, DEEP]);
    const foot = this.shape(new THREE.LatheGeometry([[0, 0], [0.3, 0], [0.37, 0.05], [0.39, 0.2], [0.39, 0.62]].map(([x, y]) => new THREE.Vector2(x, y)), 24));
    for (const side of [-1, 1]) this.add(trunk, foot, skin, [side * 0.43, 0, 0.06]);

    let [sleeve, bend]: THREE.Material[] = [skin, skin];
    this.sleeved = look.clothes !== 'fur';
    if (look.clothes !== 'fur') {
      const wear = CLOTHES[look.clothes];
      sleeve = this.paint(0xffffff, { map: wear.near, roughness: 0.85 });
      bend = this.paint(wear.colour, { roughness: 0.85 });
      const trim = this.paint(wear.hem, { roughness: 0.7 });
      const [from, to] = TOP_FROM_TO;
      const top = line.filter((p) => p.y >= from && p.y <= to).map((p) => new THREE.Vector2(p.x + 0.05, p.y));
      this.add(trunk, this.shape(new THREE.LatheGeometry(top, 44)), sleeve, [0, 0, 0], [1, 1, DEEP]);
      for (const { x, y } of [top[0], top[top.length - 1]]) this.add(trunk, this.shape(new THREE.TorusGeometry(x, 0.06, 12, 44)), trim, [0, y, 0], [1, DEEP, 1], [Math.PI / 2, 0, 0]);
    }

    head.position.y = face;
    trunk.add(head);
    /** On the front of the body, `out` in front of it. */
    const front = (x: number, y: number, out: number) => [x, y, DEEP * Math.sqrt(Math.max(0, wide(face + y) ** 2 - x * x)) + out];
    const dark = this.paint(0x120d16, { roughness: 0.12 });
    const shine = this.paint(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.6 });
    for (const side of [-1, 1]) {
      const eye = new THREE.Group();
      const [x, y, z] = front(side * apart, 0, 0.05);
      eye.position.set(x, y, z);
      this.add(eye, ball, dark, [0, 0, 0], [0.085, 0.115, 0.07]);
      this.add(eye, ball, shine, [0.025, 0.045, 0.058], [0.024, 0.028, 0.016]);
      head.add(eye);
      this.eyes.push(eye);
    }
    this.makeMouths(look.face === 'puff' || look.face === 'glasses' || look.face === 'cap', front(0, -0.24, 0.07));
    this.makeExtras(look.face, colour, skin, front);

    this.hands = [1, -1].map((side) => new RealHand(side as 1 | -1, SHOULDER));
    this.arms = this.hands.map((hand) => {
      hand.wear(look);
      hand.size = HAND_SIZE;
      this.body.add(hand.group);
      return { far: this.add(this.body, limb, sleeve, [0, 0, 0]), near: this.add(this.body, limb, sleeve, [0, 0, 0]), elbow: this.add(this.body, joint, bend, [0, 0, 0]) };
    });
  }

  /** One for each mood: soft pink lips, or a thin line. */
  private makeMouths(lips: boolean, at: number[]) {
    const paint = lips ? this.paint(0xf06fa0, { roughness: 0.35 }) : this.paint(0x1a1020, { roughness: 0.4 });
    const [thick, half] = lips ? [0.058, 0.2] : [0.03, 0.12];
    this.mouth = new THREE.Group();
    this.mouth.position.set(at[0], at[1], at[2]);
    this.head.add(this.mouth);
    const make = (mood: Mood, wide: number, deep: number) => {
      const mouth = new THREE.Group();
      for (const y of lips ? [0.045, -0.045] : [0]) {
        const [a, b, c] = [[-wide, deep / 2], [0, -deep * 1.5], [wide, deep / 2]].map(([x, h]) => new THREE.Vector3(x, h + y, -x * x * 0.9));
        this.add(mouth, this.shape(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, b, c), 20, thick, 10)), paint, [0, 0, 0]);
        for (const end of [a, c]) this.add(mouth, ball, paint, end.toArray(), [thick, thick, thick]);
      }
      this.mouth.add(mouth);
      this.mouths[mood] = mouth;
    };
    make('calm', half, lips ? 0.06 : 0.012);
    make('happy', half * 1.35, lips ? 0.12 : 0.13);
    make('sad', half * 0.8, -0.09);
  }

  private makeExtras(face: Character['face'], colour: string, skin: THREE.Material, front: (x: number, y: number, out: number) => number[]) {
    const { trunk, head } = this;
    if (face === 'horns') {
      const horn = this.shape(new THREE.LatheGeometry([[0.17, 0], [0.16, 0.12], [0.12, 0.3], [0.06, 0.46], [0, 0.52]].map(([x, y]) => new THREE.Vector2(x, y)), 20));
      for (const side of [-1, 1]) this.add(trunk, horn, this.paint(0xf3e3b8, { roughness: 0.45 }), [side * 0.4, 4, 0], [1, 1, 1], [0, 0, -side * 0.42]);
    }
    if (face === 'ears') for (const side of [-1, 1]) this.add(trunk, ball, skin, [side * 0.62, 3.92, 0], [0.27, 0.29, 0.17], [0, 0, -side * 0.5]);
    if (face === 'glasses') {
      const frame = this.paint(0x14213d, { roughness: 0.25 });
      const ring = this.shape(new THREE.TorusGeometry(0.2, 0.032, 12, 32));
      for (const side of [-1, 1]) {
        const [x, y, z] = front(side * 0.24, 0, 0.13);
        this.add(head, ring, frame, [x, y, z], [1, 1, 1], [0, side * 0.2, 0]);
        const from = new THREE.Vector3(...(front(side * 0.43, 0.02, 0.15) as [number, number, number]));
        const to = new THREE.Vector3(side * 1.08, 0.04, 0.22);
        between(this.add(head, tube, frame, [0, 0, 0]), from, to, 0.024);
      }
      const [, , z] = front(0, 0, 0.14);
      this.add(head, tube, frame, [0, 0.02, z], [0.024, 0.1, 0.024], [0, 0, Math.PI / 2]);
    }
    if (face === 'cap') {
      const cap = this.paint(colour, { roughness: 0.7 });
      this.add(trunk, this.shape(new THREE.SphereGeometry(1, 36, 20, 0, Math.PI * 2, 0, Math.PI / 2)), cap, [0, CAP, 0], [0.8, 0.78, 0.72]);
      this.add(trunk, ball, cap, [0, CAP + 0.03, 0.72], [0.5, 0.05, 0.42], [0.1, 0, 0]);
      this.add(trunk, ball, cap, [0, CAP + 0.79, 0], [0.09, 0.06, 0.09]);
    }
  }

  private makeFace(white: THREE.Material, brow: number) {
    const dark = this.paint(0x1a1020, { roughness: 0.2 });
    const hair = this.paint(brow);
    for (const side of [-1, 1]) {
      const eye = new THREE.Group();
      eye.position.set(side * 0.25, 0.1, 0.64);
      this.add(eye, ball, white, [0, 0, 0], [0.17, 0.2, 0.12]);
      const pupil = new THREE.Group();
      this.add(pupil, ball, dark, [0, 0, 0.09], [0.085, 0.105, 0.05]);
      this.add(pupil, ball, white, [0.03, 0.04, 0.135], [0.026, 0.03, 0.012]);
      eye.add(pupil);
      this.head.add(eye);
      this.eyes.push(eye);
      this.pupils.push(pupil);
      const line = this.add(this.head, ball, hair, [side * 0.26, 0.4, 0.68], [0.16, 0.035, 0.05], [0, side * 0.3, 0]);
      this.brows.push(line);
    }
    const smile = this.shape(new THREE.CircleGeometry(0.22, 24, Math.PI, Math.PI));
    this.mouth = this.add(this.head, smile, this.paint(0x7a1f33, { side: THREE.DoubleSide }), [0, -0.32, 0.72], [1, 0.4, 1], [0.12, 0, 0]);
  }

  private makeGhost() {
    const sheet = this.paint(0xdff6ff, { roughness: 0.5, transparent: true, opacity: 0.86, emissive: 0x5fb7d8, emissiveIntensity: 0.35 });
    const outline = [[0.72, 0.6], [0.66, 1.2], [0.62, 2.2], [0.72, 3], [0.74, 3.6], [0.6, 4.15], [0.32, 4.42], [0, 4.5]];
    const cloak = this.shape(new THREE.LatheGeometry(new THREE.SplineCurve(outline.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(40), 48));
    const at = cloak.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < at.count; i++) {
      const low = Math.max(0, 1 - (at.getY(i) - 0.6) / 0.9);
      at.setY(i, at.getY(i) + Math.sin(Math.atan2(at.getZ(i), at.getX(i)) * 6) * 0.16 * low); // a wavy hem
    }
    cloak.computeVertexNormals();
    this.add(this.body, cloak, sheet, [0, 0, 0], [1, 1, 0.85]);
    this.head.position.y = HEAD;
    this.body.add(this.head);
    this.makeFace(this.paint(0xfffbe8), 0x5f8fae);
    this.stubs = [1, -1].map((side) => this.add(this.body, ball, sheet, [side * 0.8, 2.3, 0.7], [0.24, 0.2, 0.3]));
  }
  private stubs: Solid[] = [];

  private makeDesk(name: string, colour: string) {
    const metal = this.paint(0x16426b, { roughness: 0.35, metalness: 0.35 });
    const edge = this.paint(colour, { emissive: colour, emissiveIntensity: 0.35 });
    const { desk } = this;
    desk.position.z = TOP.z;
    this.add(desk, tube, metal, [0, 0.95, 0], [0.13, 1.9, 0.13]);
    this.add(desk, tube, edge, [0, 0.05, 0], [0.5, 0.1, 0.4]);
    const top = new THREE.Group();
    top.position.set(0, TOP.y - 0.12, 0);
    top.rotation.x = 0.5;
    desk.add(top);
    this.add(top, this.shape(new RoundedBoxGeometry(1.5, 0.16, 0.95, 4, 0.07)), edge, [0, -0.05, 0]);
    this.add(top, this.shape(new RoundedBoxGeometry(1.42, 0.2, 0.87, 4, 0.07)), metal, [0, 0, 0]);
    this.red = this.add(top, ball, this.paint(0xe0202c, { emissive: 0xe0202c, emissiveIntensity: 0.3, roughness: 0.25 }), [0, 0.1, -0.14], [0.27, 0.2, 0.27]);
    const key = this.shape(new RoundedBoxGeometry(0.25, 0.14, 0.22, 3, 0.05));
    this.buttons = COLOURS.map((c, i) => this.add(top, key, this.paint(c, { emissive: c, emissiveIntensity: 0.05 }), [(i - 1.5) * 0.33, 0.12, 0.27]));

    const canvas = document.createElement('canvas');
    canvas.width = 384;
    canvas.height = 96;
    const c = canvas.getContext('2d')!;
    c.fillStyle = colour;
    c.fillRect(0, 0, 384, 96);
    c.fillStyle = NIGHT;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    let size = 62;
    do poster(c, size);
    while (c.measureText(name).width > 350 && (size -= 3) > 20);
    c.fillText(name, 192, 52);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    const plate = new THREE.MeshBasicMaterial({ map, toneMapped: false });
    this.own.push(map, plate);
    this.add(desk, this.shape(new RoundedBoxGeometry(1.36, 0.38, 0.08, 3, 0.03)), metal, [0, 1.4, 0.36]);
    this.add(desk, this.shape(new THREE.PlaneGeometry(1.28, 0.32)), plate, [0, 1.4, 0.41]);
  }

  /** What the player does now. */
  see(live: Live, tMs: number) {
    this.live = live;
    for (const hit of live.hits) {
      this.pressed[hit] = tMs;
      const x = hit ? colourPads(4)[hit - 1].x : BUZZER.x;
      const away = live.hands.map((h) => (h.visible ? Math.abs(h.x - x) : Infinity));
      const which = away[1] < away[0] ? 1 : 0;
      // The hand is seen going to the button, even if its way down fell between two messages.
      const to = hit ? new THREE.Vector3((hit - 2.5) * 0.33, TOP.y + 0.28, TOP.z + 0.35) : new THREE.Vector3(0, TOP.y + 0.5, TOP.z + 0.05);
      this.reach[which] = { to, at: tMs };
    }
  }

  /** Moves everything to where it is now. `desk`: whether they stand behind their desk. */
  render(tMs: number, calm: boolean, desk: boolean) {
    const t = calm ? 0 : tMs / 1000 + this.seed;
    const { live, felt, mood } = this;
    felt.happy += ((mood === 'happy' ? 1 : 0) - felt.happy) * 0.12;
    felt.sad += ((mood === 'sad' ? 1 : 0) - felt.sad) * 0.12;
    this.desk.visible = desk;
    const since = (then: number) => Math.max(0, 1 - (tMs - then) / PRESS_MS);

    // Breathing, jumping for joy, hanging the head.
    this.body.position.y = felt.happy * Math.abs(Math.sin(t * 7)) * 0.34 + (this.stubs.length ? 0.12 * Math.sin(t * 2) : 0);
    this.body.scale.y = 1 + 0.008 * Math.sin(t * 2.2);
    this.body.rotation.z = 0.02 * Math.sin(t * 1.1);
    const turning = this.stubs.length ? this.head : this.trunk; // a creature has no neck
    if (turning === this.trunk) this.trunk.rotation.set(felt.sad * 0.07, this.gaze * 0.45, 0.02 * Math.sin(t * 0.9) + felt.sad * 0.04 * Math.sin(t * 5) + (mood === 'thinking' ? 0.05 : 0));
    else this.head.rotation.set(felt.sad * 0.3 + (mood === 'thinking' ? -0.1 : 0), this.gaze * 0.45, 0.05 * Math.sin(t * 0.9) + felt.sad * 0.12 * Math.sin(t * 5) + (mood === 'thinking' ? 0.13 : 0));
    const blink = t % 3.7 < 0.12 ? 0.1 : 1;
    for (const eye of this.eyes) eye.scale.y = blink * (1 - felt.happy * 0.25);
    for (const pupil of this.pupils) pupil.position.set(this.gaze * 0.05, mood === 'thinking' ? 0.05 : -0.03 * felt.sad, 0);
    this.brows.forEach((brow, i) => {
      brow.position.y = 0.38 + felt.happy * 0.08 + (mood === 'thinking' && i ? 0.07 : 0);
      brow.rotation.z = (i ? -1 : 1) * felt.sad * 0.4;
    });
    const showing = felt.happy > 0.4 ? 'happy' : felt.sad > 0.4 ? 'sad' : 'calm';
    for (const [name, mouth] of Object.entries(this.mouths)) mouth.visible = name === showing;
    if (this.stubs.length) this.mouth.scale.set(1 + felt.happy * 0.3, 0.4 + felt.happy * 0.75 - felt.sad * 0.95, 1);

    this.red.position.y = 0.1 - 0.1 * Math.sin(since(this.pressed[0]) * Math.PI * 0.5);
    this.red.material.emissiveIntensity = 0.3 + since(this.pressed[0]) * 1.5;
    this.buttons.forEach((button, i) => {
      const press = since(this.pressed[i + 1]);
      button.position.y = 0.12 - 0.07 * press;
      button.material.emissiveIntensity = (live.pads > i ? 0.25 : 0.04) + (live.chosen === i + 1 ? 0.9 : 0) + press;
    });

    this.stubs.forEach((stub, i) => {
      const side = i ? -1 : 1;
      const hit = i ? 0 : since(this.pressed[0]);
      stub.position.set(side * 0.8 * (1 - hit), 2.35 + 0.1 * Math.sin(t * 2 + i) + felt.happy * 1.1 + hit * 0.1, 0.75 + hit * 0.4);
    });
    this.hands.forEach((hand, i) => this.reachOut(hand, i, since(this.reach[i].at), t));
  }

  private reachOut(hand: RealHand, i: number, hit: number, t: number) {
    const seen = this.live.hands[i];
    const side = i ? -1 : 1;
    const { visible } = seen;
    // Without hands to follow, they hold their desk, or throw their arms up.
    // In the middle they stay below the face, so everyone can see it.
    const up = 1 - Math.min(seen.y, 0.85) / 0.85;
    const to = visible ? new THREE.Vector3((seen.x - 0.5) * 3.3, 2.3 + up * (0.6 + 2.8 * Math.abs(seen.x - 0.5)), 1.55)
      : new THREE.Vector3(side * 0.62, 2.12, 1.36).lerp(new THREE.Vector3(side * 1.35, 4 + 0.12 * Math.sin(t * 9), 0.5), this.felt.happy);
    to.lerp(this.reach[i].to, Math.min(1, hit * 1.8));
    this.at[i].lerp(to, EASE + hit * 0.4);
    hand.draw(visible ? seen : { ...REST, fingers: this.felt.happy > 0.5 ? [0, 0, 0, 0, 0] : REST.fingers }, this.at[i], hit * 0.6, HAND_SIZE);

    // From the shoulder on the hand's own side, bent at an elbow that hangs down and out.
    const right = hand.isLeft ? -1 : 1;
    const from = new THREE.Vector3(SHOULDER.x * right, SHOULDER.y, SHOULDER.z);
    const way = hand.hem.clone().sub(from);
    const length = way.length();
    const out = new THREE.Vector3(right * 0.7, -0.8, -0.15);
    out.addScaledVector(way, -out.dot(way) / Math.max(1e-6, length * length)).normalize();
    const elbow = from.clone().addScaledVector(way, 0.5).addScaledVector(out, Math.sqrt(Math.max(0, ARM * ARM - (length * length) / 4)));
    const { near, far, elbow: joint } = this.arms[i];
    between(near, from, elbow, 1);
    // On into the wrist, so that no gap shows.
    between(far, elbow, hand.hem.clone().addScaledVector(hand.hem.clone().sub(elbow).normalize(), this.sleeved ? 0 : 0.2), 1);
    joint.position.copy(elbow);
  }

  dispose() {
    for (const thing of this.own) thing.dispose();
    for (const hand of this.hands) hand.dispose();
  }
}
