import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Character } from '../character';
import { NO_HAND, type HandState } from '../hands/types';
import type { Live } from '../net/live';
import { ANIMALS, CLAY, WOMBAT, bodyLine, crownShape, earShape, footShape, headShape, heldThing, shellShape, spineShape, tailShape } from './animals';
import { DESK, armFor, buttonX, hover, pressArm, pressing, pushed } from './deskPlan';
import { furPaint, furShape, hidePaint } from './fur';
import { COLOURS, NIGHT, poster } from './label';
import { CLOTHES, RealHand, between } from './realHand';

/** Someone who stands on the stage. The ghost is who you play against when you are alone. */
export type Person = { id: string; name: string; colour: string; look: Character | 'ghost' };
export type Mood = 'calm' | 'happy' | 'sad' | 'thinking';

/** Sizes are in the person's own units, with the floor at 0. */
const HEAD = 3.72; // of the ghost
const SHOULDER = new THREE.Vector3(0.8, 2.3, 0.15);
const ARM = 0.85; // each half
const HAND_SIZE = 0.5;
const TOP_FROM_TO = [0.95, 2.62]; // where a top begins and ends on the body
const LAYERS = 12; // of fur
const DEEP = 0.86; // their bodies are a little flat
const EASE = 0.3;
/** How far the buttons stand up from the top of the desk. */
const RED_UP = 0.1;
const KEY_UP = 0.12;
/** One finger out, to press a small button, and a flat hand for the big one. */
const FINGER_OUT = [0.8, 0, 0.95, 0.95, 0.95];
const OPEN = [0.15, 0.05, 0.05, 0.05, 0.05];
const FIST = [0.9, 0.85, 0.85, 0.85, 0.85];
/** Hands that are not seen hold on to the desk. */
const REST: HandState = { ...NO_HAND, visible: true, fingers: [0.8, 0.9, 0.9, 0.9, 0.9] };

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
  /** Where the hands are: like the player's in a mirror, so their palms are towards us and their fingers go down onto the desk. */
  private front = new THREE.Group();
  /** Furry parts, and which markings they have. */
  private hides = new Map<THREE.Material, number>();
  private arm = 0;
  private holds = false;
  private red!: Solid;
  private buttons: Solid[] = [];
  private pressed = [-Infinity, -Infinity, -Infinity, -Infinity, -Infinity];
  private reach = [0, 1].map(() => ({ hit: 0, at: -Infinity }));
  private sleeved = false;
  private live: Live = { hands: [NO_HAND, NO_HAND], pads: 0, chosen: 0, blocks: [], hits: [] };
  private own: { dispose(): void }[] = [];
  private seed = Math.random() * 1000;
  private felt = { happy: 0, sad: 0 };
  mood: Mood = 'calm';
  /** Where they look, -1 left to 1 right. */
  gaze = 0;
  /** With others beside them they keep their arms close. */
  crowded = false;

  constructor(readonly person: Person) {
    const { look, colour, name } = person;
    this.front.scale.z = -1;
    this.body.add(this.front);
    this.group.add(this.body, this.desk);
    if (look === 'ghost') this.makeGhost();
    else this.makeCreature(look);
    this.makeDesk(name, colour);
    // What never moves by itself becomes one shape for each paint: far fewer things to draw.
    const moving = new Set<THREE.Object3D>([...this.eyes, ...this.brows, this.mouth, this.head, this.trunk, this.front, this.red, ...this.buttons, ...this.stubs, ...this.hands.map((h) => h.group), ...this.arms.flatMap((a) => Object.values(a))]);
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

  private growFur({ face, clothes }: Character) {
    const build = ANIMALS[face];
    const wear = (part: THREE.Mesh, fur: THREE.Material) => {
      const coat = new THREE.Mesh(furShape(part.geometry, LAYERS), fur);
      coat.frustumCulled = false;
      part.add(coat);
    };
    const under = clothes === 'fur' ? undefined : ([...TOP_FROM_TO, 9e3] as [number, number, number]);
    for (const from of [this.trunk, this.head])
      for (const part of [...from.children]) {
        const marks = part instanceof THREE.Mesh ? this.hides.get(part.material) : undefined;
        if (marks === undefined) continue;
        const onHead = from === this.head;
        const fur = furPaint(0xffffff, { length: 0.11, fine: 25, layers: LAYERS, marks, under: onHead ? undefined : under, face: onHead ? [build.eyes[1] - 0.08, build.eyes[0] + 0.2, 0.36] : undefined });
        this.own.push(fur);
        wear(part as THREE.Mesh, fur);
      }
    if (clothes !== 'fur' || face !== 'wombat') return;
    const arm = furPaint(WOMBAT, { length: 0.09, fine: 27, layers: LAYERS, stretch: ARM });
    const elbow = furPaint(WOMBAT, { length: 0.09, fine: 27, layers: LAYERS });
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

  private makeCreature(look: Character) {
    const { trunk, head } = this;
    const build = ANIMALS[look.face];
    const [headHide, bodyHide, tailHide] = build.marks.map((marks) => {
      const paint = hidePaint(marks);
      this.own.push(paint);
      this.hides.set(paint, marks);
      return paint;
    });
    const clay = this.paint(CLAY, { roughness: 0.8 });
    this.body.add(trunk);
    const line = bodyLine(build);
    this.add(trunk, this.shape(new THREE.LatheGeometry(line, 36)), bodyHide, [0, 0, build.spines ? 0.12 : 0], [1, 1, DEEP]);
    const foot = this.shape(footShape());
    for (const side of [-1, 1]) this.add(trunk, foot, clay, [side * 0.46, 0, 0.12], [1, 1, 1], [0, side * 0.2, 0]);
    if (build.tail) this.add(trunk, this.shape(tailShape()), tailHide, [0, 0, 0]);
    if (build.spines) {
      this.add(trunk, this.shape(shellShape()), this.paint(0x3a291e, { roughness: 1 }), [0, 0, 0]);
      this.add(trunk, this.shape(spineShape()), this.paint(0xffffff, { vertexColors: true, roughness: 0.7 }), [0, 0, 0]);
    }

    let [sleeve, bend]: THREE.Material[] = [clay, clay];
    if (look.face === 'wombat') sleeve = bend = this.paint(new THREE.Color(WOMBAT).multiplyScalar(0.6).getHex(), { roughness: 1 });
    this.sleeved = look.clothes !== 'fur';
    if (look.clothes !== 'fur') {
      const wear = CLOTHES[look.clothes];
      sleeve = this.paint(0xffffff, { map: wear.near, roughness: 0.85 });
      bend = this.paint(wear.colour, { roughness: 0.85 });
      const trim = this.paint(wear.hem, { roughness: 0.7 });
      const [from, to] = TOP_FROM_TO;
      const z = build.spines ? 0.12 : 0;
      const top = line.filter((p) => p.y >= from && p.y <= to).map((p) => new THREE.Vector2(p.x + 0.05, p.y));
      this.add(trunk, this.shape(new THREE.LatheGeometry(top, 44)), sleeve, [0, 0, z], [1, 1, DEEP]);
      for (const { x, y } of [top[0], top[top.length - 1]]) this.add(trunk, this.shape(new THREE.TorusGeometry(x, 0.06, 12, 44)), trim, [0, y, z], [1, DEEP, 1], [Math.PI / 2, 0, 0]);
    }

    head.position.set(...build.head.at);
    this.body.add(head);
    const [wide, high, deep] = build.head.size;
    this.add(head, this.shape(headShape()), headHide, [0, 0, 0], build.head.size);
    for (const { at, size } of build.fur) this.add(head, ball, headHide, at, size);
    for (const { at, size } of build.clay) this.add(head, ball, clay, at, size);
    if (build.ears) {
      const ear = this.shape(earShape());
      const { at: [x, y, z], size, lean } = build.ears;
      for (const side of [-1, 1]) this.add(head, ear, headHide, [side * x, y, z], [size, size, size], [0, side * 0.25, -side * lean]);
    }

    /** How far the front of the head, or of what is on it, is at this place. */
    const front = (x: number, y: number) =>
      Math.max(...[{ at: [0, 0, 0], size: [wide, high, deep] }, ...build.fur, ...build.clay].map(({ at, size }) => at[2] + size[2] * Math.sqrt(Math.max(0, 1 - ((x - at[0]) / size[0]) ** 2 - ((y - at[1]) / size[1]) ** 2))));
    const white = this.paint(0xfdfdf8, { roughness: 0.22, emissive: 0xfdfdf8, emissiveIntensity: 0.22 });
    const dark = this.paint(0x0b0b0e, { roughness: 0.12 });
    const shine = this.paint(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.6 });
    const [apart, up] = build.eyes;
    const r = build.eyeSize;
    for (const side of [-1, 1]) {
      const eye = new THREE.Group();
      eye.position.set(side * apart, up, deep * Math.sqrt(1 - (apart / wide) ** 2 - (up / high) ** 2) + r * 0.62);
      this.add(eye, ball, white, [0, 0, 0], [r, r, r]);
      const pupil = new THREE.Group();
      this.add(pupil, ball, dark, [0, 0, r * 0.74], [r * 0.46, r * 0.46, r * 0.32]);
      this.add(pupil, ball, shine, [r * 0.16, r * 0.18, r * 1.03], [r * 0.12, r * 0.12, r * 0.06]);
      eye.add(pupil);
      head.add(eye);
      this.eyes.push(eye);
      this.pupils.push(pupil);
    }
    this.makeMouths([0, build.mouth, front(0, build.mouth) + (look.face === 'raccoon' || look.face === 'wombat' ? 0.06 : 0.01)]);
    this.makeHat(look, high);

    this.hands = [1, -1].map((side) => new RealHand(side as 1 | -1, SHOULDER.clone().setZ(-SHOULDER.z)));
    this.arms = this.hands.map((hand) => {
      hand.wear(look);
      hand.size = HAND_SIZE;
      this.front.add(hand.group);
      return { far: this.add(this.body, limb, sleeve, [0, 0, 0]), near: this.add(this.body, limb, sleeve, [0, 0, 0]), elbow: this.add(this.body, joint, bend, [0, 0, 0]) };
    });
    if (look.object === 'leaf' || look.object === 'horn') {
      this.holds = true;
      const thing = heldThing(look.object, (color, more) => this.paint(color, more));
      thing.traverse((part) => part instanceof THREE.Mesh && this.shape(part.geometry));
      this.hands[1].hold(thing);
    }
  }

  /** One for each mood: a thin line, as if drawn into the clay. */
  private makeMouths(at: number[]) {
    const paint = this.paint(0x17171a, { roughness: 0.6 });
    this.mouth = new THREE.Group();
    this.mouth.position.set(at[0], at[1], at[2]);
    this.head.add(this.mouth);
    const make = (mood: Mood, half: number, deep: number) => {
      const mouth = new THREE.Group();
      const [a, b, c] = [[-half, deep / 2], [0, -deep * 1.5], [half, deep / 2]].map(([x, h]) => new THREE.Vector3(x, h, -x * x * 1.4));
      this.add(mouth, this.shape(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, b, c), 20, 0.022, 8)), paint, [0, 0, 0]);
      for (const end of [a, c]) this.add(mouth, ball, paint, end.toArray(), [0.022, 0.022, 0.022]);
      this.mouth.add(mouth);
      this.mouths[mood] = mouth;
    };
    make('calm', 0.12, 0.02);
    make('happy', 0.17, 0.1);
    make('sad', 0.11, -0.07);
  }

  private makeHat({ hat, face }: Character, high: number) {
    if (hat === 'nothing') return;
    const group = new THREE.Group();
    group.position.set(-0.2, high - 0.03, face === 'hedgehog' ? 0.12 : 0);
    group.rotation.z = 0.2;
    this.head.add(group);
    if (hat === 'crown') {
      this.add(group, this.shape(crownShape()), this.paint(0x19b5bf, { roughness: 0.75, side: THREE.DoubleSide }), [0, -0.04, 0]);
      return;
    }
    this.add(group, this.shape(new THREE.ConeGeometry(0.38, 0.9, 36)), this.paint(0xef79b4, { roughness: 0.8 }), [0, 0.38, 0]);
    const pom = this.shape(new THREE.IcosahedronGeometry(0.19, 5));
    const at = pom.getAttribute('position');
    for (let i = 0; i < at.count; i++) {
      const far = 1 + 0.12 * Math.sin(at.getX(i) * 70) * Math.sin(at.getY(i) * 70 + at.getZ(i) * 60);
      at.setXYZ(i, at.getX(i) * far, at.getY(i) * far, at.getZ(i) * far);
    }
    pom.computeVertexNormals();
    this.add(group, pom, this.paint(0xf07a26, { roughness: 1 }), [0, 0.88, 0]);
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
    desk.position.z = DESK.z;
    this.add(desk, tube, metal, [0, 0.92, 0], [0.16, 1.84, 0.16]);
    this.add(desk, tube, edge, [0, 0.05, 0], [0.6, 0.1, 0.42]);
    const top = new THREE.Group();
    top.position.set(0, DESK.y - 0.12, 0);
    top.rotation.x = DESK.tilt;
    desk.add(top);
    this.add(top, this.shape(new RoundedBoxGeometry(DESK.wide + 0.08, 0.16, DESK.deep + 0.08, 4, 0.07)), edge, [0, -0.05, 0]);
    this.add(top, this.shape(new RoundedBoxGeometry(DESK.wide, 0.2, DESK.deep, 4, 0.07)), metal, [0, 0, 0]);
    this.red = this.add(top, ball, this.paint(0xe0202c, { emissive: 0xe0202c, emissiveIntensity: 0.3, roughness: 0.25 }), [0, RED_UP, 0], [0.33, 0.22, 0.33]);
    const key = this.shape(new RoundedBoxGeometry(0.3, 0.16, 0.4, 3, 0.05));
    this.buttons = COLOURS.map((c, i) => this.add(top, key, this.paint(c, { emissive: c, emissiveIntensity: 0.05 }), [buttonX(i + 1), KEY_UP, 0.04]));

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
    this.add(desk, this.shape(new RoundedBoxGeometry(1.36, 0.38, 0.08, 3, 0.03)), metal, [0, 1.32, 0.4]);
    this.add(desk, this.shape(new THREE.PlaneGeometry(1.28, 0.32)), plate, [0, 1.32, 0.45]);
  }

  /** What the player does now. */
  see(live: Live, tMs: number) {
    this.live = live;
    this.arm = armFor(live.hands, this.arm) ?? this.arm;
    // The hand is seen going to the button, even if its way down fell between two messages.
    for (const hit of live.hits) {
      this.pressed[hit] = tMs;
      this.reach[this.stubs.length ? Number(buttonX(hit) < 0) : pressArm(live.hands, hit, this.arm)] = { hit, at: tMs };
    }
  }

  /** The top of a button, in the units of the body, `above` it. */
  private topOf(hit: number, above: number) {
    const button = hit ? this.buttons[hit - 1] : this.red;
    const up = hit ? 0.08 : 0.22;
    return new THREE.Vector3(button.position.x, button.position.y + up + above, button.position.z).applyAxisAngle(new THREE.Vector3(1, 0, 0), DESK.tilt).add(new THREE.Vector3(0, DESK.y - 0.12, DESK.z)).sub(this.body.position);
  }

  /** Moves everything to where it is now. `desk`: whether they stand behind their desk. */
  render(tMs: number, calm: boolean, desk: boolean) {
    const t = calm ? 0 : tMs / 1000 + this.seed;
    const { live, felt, mood } = this;
    felt.happy += ((mood === 'happy' ? 1 : 0) - felt.happy) * 0.12;
    felt.sad += ((mood === 'sad' ? 1 : 0) - felt.sad) * 0.12;
    this.desk.visible = desk;
    const down = (hit: number) => pushed(pressing(tMs - this.pressed[hit]));

    // Breathing, jumping for joy, hanging the head.
    this.body.position.y = felt.happy * Math.abs(Math.sin(t * 7)) * 0.34 + (this.stubs.length ? 0.12 * Math.sin(t * 2) : 0);
    this.body.scale.y = 1 + 0.008 * Math.sin(t * 2.2);
    this.body.rotation.z = 0.02 * Math.sin(t * 1.1);
    if (this.hands.length) this.trunk.rotation.set(felt.sad * 0.03, this.gaze * 0.12, 0.012 * Math.sin(t * 0.9));
    this.head.rotation.set(felt.sad * 0.3 + (mood === 'thinking' ? -0.1 : 0), this.gaze * 0.45, 0.05 * Math.sin(t * 0.9) + felt.sad * 0.12 * Math.sin(t * 5) + (mood === 'thinking' ? 0.13 : 0));
    const blink = t % 3.7 < 0.12 ? 0.1 : 1;
    for (const eye of this.eyes) eye.scale.y = blink * (1 - felt.happy * 0.25);
    // Whoever presses looks at the button.
    const busy = Math.max(...this.reach.map((r) => pressing(tMs - r.at)));
    for (const pupil of this.pupils) pupil.position.set(this.gaze * 0.05, (mood === 'thinking' ? 0.05 : -0.03 * felt.sad) * (1 - busy) - 0.06 * busy, 0);
    this.head.rotation.x += busy * 0.14;
    this.brows.forEach((brow, i) => {
      brow.position.y = 0.38 + felt.happy * 0.08 + (mood === 'thinking' && i ? 0.07 : 0);
      brow.rotation.z = (i ? -1 : 1) * felt.sad * 0.4;
    });
    const showing = felt.happy > 0.4 ? 'happy' : felt.sad > 0.4 ? 'sad' : 'calm';
    for (const [name, mouth] of Object.entries(this.mouths)) mouth.visible = name === showing;
    if (this.stubs.length) this.mouth.scale.set(1 + felt.happy * 0.3, 0.4 + felt.happy * 0.75 - felt.sad * 0.95, 1);

    this.red.position.y = RED_UP - 0.1 * down(0);
    this.red.material.emissiveIntensity = 0.3 + down(0) * 1.5;
    this.buttons.forEach((button, i) => {
      const press = down(i + 1);
      button.position.y = KEY_UP - 0.08 * press;
      button.material.emissiveIntensity = (live.pads > i ? 0.25 : 0.04) + (live.chosen === i + 1 ? 0.9 : 0) + press;
    });

    this.stubs.forEach((stub, i) => {
      const side = i ? -1 : 1;
      stub.position.set(side * 0.8, 2.45 + 0.1 * Math.sin(t * 2 + i) + felt.happy * 1.1, 0.85).lerp(this.topOf(this.reach[i].hit, 0.15), pressing(tMs - this.reach[i].at));
    });
    this.hands.forEach((hand, i) => this.reachOut(hand, i, pressing(tMs - this.reach[i].at), t, desk));
  }

  private reachOut(hand: RealHand, i: number, hit: number, t: number, desk: boolean) {
    const { hands } = this.live;
    // A mouse is one hand: the arm on its side of the desk follows it, and the other rests.
    const mouse = armFor(hands, this.arm) !== null;
    const seen = mouse ? (i === this.arm ? hands.find((h) => h.visible)! : NO_HAND) : hands[i];
    const side = i ? -1 : 1;
    const { visible } = seen;
    const { hit: button } = this.reach[i];
    const above = hover(seen.x, seen.y);
    const holding = this.holds && i === 1;
    // Away from their desk, one arm waves.
    const waving = !desk && !this.crowded && i === 0;
    const rest = holding ? new THREE.Vector3(this.crowded && !desk ? -0.85 : -1.3, desk ? 2.75 : 1.9, 1.15)
      : desk ? new THREE.Vector3(side * 1.05, DESK.y + 0.28, DESK.z - 0.4)
      : waving ? new THREE.Vector3(1.62 + 0.1 * Math.sin(t * 5), 3.45, 0.5)
      : new THREE.Vector3(side * (this.crowded ? 0.8 : 1.15), 1.7, 1.05);
    // Without hands to follow, they hold their desk, or throw their arms up.
    const to = visible ? new THREE.Vector3(above.x, above.y, above.z)
      : rest.lerp(new THREE.Vector3(side * 1.45, 3.9 + 0.12 * Math.sin(t * 9), 0.6), this.felt.happy);
    this.at[i].lerp(to, EASE);
    const goal = this.topOf(button, button ? 0.02 : 0.1);
    const fingers = hit > 0.05 ? (button ? FINGER_OUT : OPEN) : holding ? FIST : waving || this.felt.happy > 0.5 ? [0, 0, 0, 0, 0] : REST.fingers;
    const mirrored = (v: THREE.Vector3) => v.clone().setZ(-v.z);
    hand.press(hit, button > 0);
    hand.draw(visible && hit <= 0.05 ? seen : { ...REST, fingers }, mirrored(this.at[i].clone().lerp(goal, hit)), 0, HAND_SIZE);
    if (button && hit > 0) hand.touchWith(mirrored(goal), hit);
    const hem = mirrored(hand.hem);

    // From the shoulder on the hand's own side, bent at an elbow that hangs down and out.
    const right = hand.isLeft ? -1 : 1;
    const from = new THREE.Vector3(SHOULDER.x * right, SHOULDER.y, SHOULDER.z);
    const way = hem.clone().sub(from);
    const length = way.length();
    const out = new THREE.Vector3(right * 0.7, -0.8, -0.15);
    out.addScaledVector(way, -out.dot(way) / Math.max(1e-6, length * length)).normalize();
    const elbow = from.clone().addScaledVector(way, 0.5).addScaledVector(out, Math.sqrt(Math.max(0, ARM * ARM - (length * length) / 4)));
    const { near, far, elbow: joint } = this.arms[i];
    between(near, from, elbow, 1);
    // On into the wrist, so that no gap shows.
    between(far, elbow, hem.clone().addScaledVector(hem.clone().sub(elbow).normalize(), this.sleeved ? 0 : 0.2), 1);
    joint.position.copy(elbow);
  }

  dispose() {
    for (const thing of this.own) thing.dispose();
    for (const hand of this.hands) hand.dispose();
  }
}
