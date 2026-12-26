import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CHOICES, type Character } from '../character';
import { NO_HAND, type HandState } from '../hands/types';
import type { Live } from '../net/live';
import { COLOURS, NIGHT, poster } from './label';
import { BUZZER, colourPads } from './layout';
import { CLOTHES, RealHand, between } from './realHand';

/** Someone who stands on the stage. The ghost is who you play against when you are alone. */
export type Person = { id: string; name: string; colour: string; look: Character | 'ghost' };
export type Mood = 'calm' | 'happy' | 'sad' | 'thinking';

/** Sizes are in the person's own units, with the floor at 0. */
const HEAD = 3.72;
const SHOULDER = new THREE.Vector3(0.55, 2.62, 0);
const ARM = 0.72; // each half
const TOP = { y: 2.02, z: 1.05 }; // of the desk
const HAND_SIZE = 0.52;
const PRESS_MS = 420;
const EASE = 0.3;
/** Hands that are not seen hold on to the desk. */
const REST: HandState = { ...NO_HAND, visible: true, fingers: [0.8, 0.9, 0.9, 0.9, 0.9] };

const HAIR: Record<Character['face'], number> = { curls: 0x3a2018, long: 0x8c3f1f, buns: 0x1d1a24, glasses: 0xc98a3c, cap: 0x4a2b1a, scarf: 0x43b3af };

type Solid = THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
const ball = new THREE.SphereGeometry(1, 28, 20);
const tube = new THREE.CylinderGeometry(1, 1, 1, 20);

/** A whole person behind a desk with buttons. Their arms and fingers do what the player's do. */
export class Contestant {
  readonly group = new THREE.Group();
  readonly head = new THREE.Group();
  private body = new THREE.Group();
  private desk = new THREE.Group();
  private hands: RealHand[] = [];
  private arms: { near: Solid; far: Solid; elbow: Solid }[] = [];
  private at = [1, -1].map((side) => new THREE.Vector3(side * 0.5, 2.3, 1.2));
  private eyes: THREE.Object3D[] = [];
  private pupils: THREE.Object3D[] = [];
  private brows: THREE.Object3D[] = [];
  private mouth!: THREE.Mesh;
  private red!: Solid;
  private buttons: Solid[] = [];
  private pressed = [-Infinity, -Infinity, -Infinity, -Infinity, -Infinity];
  private reach = [0, 1].map(() => ({ to: new THREE.Vector3(), at: -Infinity }));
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
    else this.makePerson(look, colour);
    this.makeDesk(name, colour);
    // What never moves by itself becomes one shape for each paint: far fewer things to draw.
    const moving = new Set<THREE.Object3D>([...this.eyes, ...this.brows, this.mouth, this.head, this.red, ...this.buttons, ...this.stubs, ...this.hands.map((h) => h.group), ...this.arms.flatMap((a) => Object.values(a))]);
    for (const part of [this.body, this.head, this.desk]) this.fuse(part, moving);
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

  private makePerson(look: Character, colour: string) {
    const skin = this.paint(CHOICES.skin[look.skin].color, { roughness: 0.5 });
    const wear = CLOTHES[look.clothes];
    const cloth = this.paint(0xffffff, { map: wear.near, roughness: 0.85 });
    const plain = this.paint(wear.colour, { roughness: 0.85 });
    const trim = this.paint(wear.hem, { roughness: 0.7 });
    const trousers = this.paint(look.clothes === 'space' ? 0xc9d4e4 : 0x22304f, { roughness: 0.8 });
    const shoes = this.paint(colour, { roughness: 0.4 });
    const white = this.paint(0xfffbe8);
    const { body, head } = this;

    for (const side of [-1, 1]) {
      this.add(body, tube, trousers, [side * 0.25, 0.9, 0], [0.2, 1.4, 0.2]);
      this.add(body, ball, shoes, [side * 0.29, 0.14, 0.12], [0.22, 0.16, 0.36]);
      this.add(body, ball, white, [side * 0.29, 0.05, 0.12], [0.235, 0.06, 0.375]);
      this.add(body, ball, plain, [side * 0.5, 2.62, 0], [0.23, 0.23, 0.23]);
    }
    this.add(body, ball, trousers, [0, 1.6, 0], [0.46, 0.3, 0.34]);
    const chest = new THREE.LatheGeometry(new THREE.SplineCurve([[0.4, 0], [0.47, 0.12], [0.5, 0.5], [0.53, 0.85], [0.42, 1.12], [0.17, 1.24]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(24), 36);
    this.add(body, this.shape(chest), cloth, [0, 1.62, 0], [1, 1, 0.72]);
    this.add(body, this.shape(new THREE.TorusGeometry(0.44, 0.06, 12, 36)), trim, [0, 1.65, 0], [1, 0.74, 1], [Math.PI / 2, 0, 0]);
    this.add(body, this.shape(new THREE.TorusGeometry(0.2, 0.055, 12, 28)), trim, [0, 2.84, 0.02], [1, 1, 1], [Math.PI / 2, 0, 0]);
    this.add(body, tube, skin, [0, 2.95, 0], [0.15, 0.4, 0.15]);
    if (look.clothes === 'hoodie') this.add(body, this.shape(new THREE.TorusGeometry(0.3, 0.13, 14, 30)), plain, [0, 2.8, -0.12], [1.1, 1, 1], [Math.PI / 2 + 0.35, 0, 0]);

    // The head: a round top and a smaller jaw.
    head.position.y = HEAD;
    body.add(head);
    this.add(head, ball, skin, [0, 0.06, 0], [0.7, 0.72, 0.66]);
    this.add(head, ball, skin, [0, -0.3, 0.06], [0.52, 0.46, 0.52]);
    this.add(head, ball, skin, [0, -0.1, 0.68], [0.12, 0.11, 0.12]);
    if (look.face !== 'scarf') for (const side of [-1, 1]) this.add(head, ball, skin, [side * 0.7, -0.05, 0], [0.12, 0.17, 0.1]);
    this.makeFace(white, HAIR[look.face === 'scarf' ? 'buns' : look.face]);
    this.makeHair(look.face, colour);

    this.hands = [1, -1].map((side) => new RealHand(side as 1 | -1, SHOULDER));
    this.arms = this.hands.map((hand) => {
      hand.wear(look);
      hand.size = HAND_SIZE;
      this.body.add(hand.group);
      return {
        far: this.add(body, this.shape(new THREE.CylinderGeometry(0.17, 0.2, 1, 18)), cloth, [0, 0, 0]),
        near: this.add(body, this.shape(new THREE.CylinderGeometry(0.2, 0.17, 1, 18)), cloth, [0, 0, 0]),
        elbow: this.add(body, ball, plain, [0, 0, 0], [0.19, 0.19, 0.19]),
      };
    });
  }

  private makeFace(white: THREE.Material, brow: number) {
    const dark = this.paint(0x1a1020, { roughness: 0.2 });
    const hair = this.paint(brow);
    for (const side of [-1, 1]) {
      const eye = new THREE.Group();
      eye.position.set(side * 0.25, 0.1, 0.55);
      this.add(eye, ball, white, [0, 0, 0], [0.17, 0.2, 0.12]);
      const pupil = new THREE.Group();
      this.add(pupil, ball, dark, [0, 0, 0.09], [0.085, 0.105, 0.05]);
      this.add(pupil, ball, white, [0.03, 0.04, 0.135], [0.026, 0.03, 0.012]);
      eye.add(pupil);
      this.head.add(eye);
      this.eyes.push(eye);
      this.pupils.push(pupil);
      const line = this.add(this.head, ball, hair, [side * 0.26, 0.38, 0.6], [0.16, 0.035, 0.05], [0, side * 0.3, 0]);
      this.brows.push(line);
    }
    const smile = this.shape(new THREE.CircleGeometry(0.22, 24, Math.PI, Math.PI));
    this.mouth = this.add(this.head, smile, this.paint(0x7a1f33, { side: THREE.DoubleSide }), [0, -0.3, 0.605], [1, 0.4, 1], [0.12, 0, 0]);
  }

  private makeHair(face: Character['face'], colour: string) {
    const { head } = this;
    const hair = this.paint(HAIR[face], { roughness: 0.75 });
    // Covers the top and the back; `low` is how far it comes down.
    const crown = (material: THREE.Material, low: number, size: number, tilt: number) =>
      this.add(head, this.shape(new THREE.SphereGeometry(1, 36, 20, 0, Math.PI * 2, 0, low)), material, [0, 0.06, -0.02], [0.7 * size, 0.74 * size, 0.68 * size], [tilt, 0, 0]);
    if (face === 'curls') {
      crown(hair, 1.6, 1.05, -0.5);
      for (let i = 0; i < 46; i++) {
        // Evenly over the top and back of the head.
        const up = 1 - (i / 46) * 1.25;
        const around = i * 2.4;
        const ring = Math.sqrt(Math.max(0, 1 - up * up));
        const [x, y, z] = [Math.cos(around) * ring, up, Math.sin(around) * ring];
        if (z > 0.35 && y < 0.62) continue;
        this.add(head, ball, hair, [x * 0.78, 0.14 + y * 0.78, z * 0.72 - 0.05], [0.22, 0.22, 0.22]);
      }
    }
    if (face === 'long') {
      crown(hair, 1.55, 1.08, -0.42);
      this.add(head, ball, hair, [0, -0.45, -0.38], [0.68, 0.95, 0.36]);
      for (const side of [-1, 1]) this.add(head, ball, hair, [side * 0.66, -0.4, -0.02], [0.17, 0.78, 0.26], [0, 0, side * 0.06]);
      this.add(head, ball, hair, [-0.24, 0.56, 0.42], [0.46, 0.2, 0.26], [0.3, 0, 0.35]);
    }
    if (face === 'buns') {
      crown(hair, 1.55, 1.06, -0.42);
      const tie = this.paint(colour);
      for (const side of [-1, 1]) {
        this.add(head, ball, hair, [side * 0.52, 0.82, -0.05], [0.31, 0.31, 0.31]);
        this.add(head, this.shape(new THREE.TorusGeometry(0.2, 0.06, 10, 24)), tie, [side * 0.42, 0.62, -0.03], [1, 1, 1], [Math.PI / 2, side * 0.55, 0]);
      }
      this.add(head, ball, hair, [0, 0.6, 0.45], [0.5, 0.13, 0.2], [0.5, 0, 0]);
    }
    if (face === 'glasses') {
      crown(hair, 1.45, 1.05, -0.5);
      for (const [x, y, z, turn] of [[-0.3, 0.76, 0.3, 0.5], [0, 0.86, 0.34, 0.15], [0.28, 0.8, 0.3, -0.3]]) this.add(head, ball, hair, [x, y, z], [0.32, 0.18, 0.28], [0.3, 0, turn]);
      const frame = this.paint(0x14213d, { roughness: 0.25 });
      const ring = this.shape(new THREE.TorusGeometry(0.225, 0.035, 12, 32));
      for (const side of [-1, 1]) {
        this.add(head, ring, frame, [side * 0.26, 0.1, 0.7]);
        this.add(head, tube, frame, [side * 0.58, 0.12, 0.4], [0.022, 0.62, 0.022], [Math.PI / 2, 0, side * 0.32]);
      }
      this.add(head, tube, frame, [0, 0.13, 0.72], [0.025, 0.1, 0.025], [0, 0, Math.PI / 2]);
    }
    if (face === 'cap') {
      crown(hair, 1.75, 1.03, -0.6);
      const cap = this.paint(colour, { roughness: 0.7 });
      crown(cap, 1.25, 1.13, -0.12);
      this.add(head, ball, cap, [0, 0.4, 0.74], [0.5, 0.05, 0.4], [0.12, 0, 0]);
      this.add(head, ball, cap, [0, 0.9, -0.08], [0.08, 0.06, 0.08]);
    }
    if (face === 'scarf') {
      const cloth = this.paint(HAIR.scarf, { roughness: 0.85, side: THREE.DoubleSide });
      // A sphere that is open in front, around the face.
      const hood = this.shape(new THREE.SphereGeometry(1, 40, 28, 0, Math.PI * 2, 0.86, Math.PI - 0.86));
      this.add(head, hood, cloth, [0, -0.02, -0.02], [0.78, 0.86, 0.8], [Math.PI / 2, 0, 0]);
      this.add(head, this.shape(new THREE.TorusGeometry(0.6, 0.065, 12, 44)), cloth, [0, -0.02, 0.49], [1, 1.09, 1]);
      this.add(this.body, this.shape(new THREE.CylinderGeometry(0.42, 0.6, 0.5, 32)), cloth, [0, 2.84, 0.03], [1, 1, 0.8]);
    }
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
    this.head.rotation.set(felt.sad * 0.3 + (mood === 'thinking' ? -0.1 : 0), this.gaze * 0.45, 0.05 * Math.sin(t * 0.9) + felt.sad * 0.12 * Math.sin(t * 5) + (mood === 'thinking' ? 0.13 : 0));
    const blink = t % 3.7 < 0.12 ? 0.1 : 1;
    for (const eye of this.eyes) eye.scale.y = blink * (1 - felt.happy * 0.25);
    for (const pupil of this.pupils) pupil.position.set(this.gaze * 0.05, mood === 'thinking' ? 0.05 : -0.03 * felt.sad, 0);
    this.brows.forEach((brow, i) => {
      brow.position.y = 0.38 + felt.happy * 0.08 + (mood === 'thinking' && i ? 0.07 : 0);
      brow.rotation.z = (i ? -1 : 1) * felt.sad * 0.4;
    });
    this.mouth.scale.set(1 + felt.happy * 0.3, 0.4 + felt.happy * 0.75 - felt.sad * 0.95, 1);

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
    const to = visible ? new THREE.Vector3((seen.x - 0.5) * 3.3, 2.3 + up * (0.6 + 2.8 * Math.abs(seen.x - 0.5)), 1.25)
      : new THREE.Vector3(side * 0.62, 2.12, 1.02).lerp(new THREE.Vector3(side * 1.1, 4.3 + 0.12 * Math.sin(t * 9), 0.5), this.felt.happy);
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
    between(far, elbow, hand.hem, 1);
    joint.position.copy(elbow);
  }

  dispose() {
    for (const thing of this.own) thing.dispose();
    for (const hand of this.hands) hand.dispose();
  }
}
