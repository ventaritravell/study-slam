import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Character } from '../character';
import { NO_HAND } from '../hands/types';
import type { Live } from '../net/live';
import { Buzzer, TEAL, floor, place } from './furniture';
import { labelTexture } from './label';
import { BUZZER, colourPads } from './layout';
import { Pads } from './pads';
import { RealHand } from './realHand';

/** The table is smaller than the player's own and the hands are not, so that gestures can be read in a small picture. */
const TABLE = 0.52;
const HAND_SIZE = 1.3;
const PRESS_MS = 420;
const EASE = 0.3; // share of the way to where a hand was last seen, each time we draw

type Block = { mesh: THREE.Mesh; label: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial> };

/** A friend at their own table, in a small picture: their hands, and the buttons they press. */
export class FriendTable {
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(30, 1.4, 0.1, 100);
  private hands = [new RealHand(1), new RealHand(-1)];
  private at = [new THREE.Vector3(), new THREE.Vector3()];
  private table = new THREE.Group();
  private buzzer = new Buzzer();
  private pads = new Pads();
  private blocks: Block[] = [];
  private slab = new RoundedBoxGeometry(2.9, 1.5, 0.55, 3, 0.22);
  private paper = new THREE.PlaneGeometry(2.8, 1.4);
  private live: Live = { hands: [NO_HAND, NO_HAND], pads: 0, chosen: 0, blocks: [], hits: [] };
  private redAt = -Infinity;
  /** For each hand: the button it just pressed, and when. */
  private reach = [0, 1].map(() => ({ to: new THREE.Vector3(), at: -Infinity }));

  constructor() {
    this.scene.background = new THREE.Color(0x0c3a55);
    const key = new THREE.DirectionalLight(0xfff1cf, 2.4);
    key.position.set(-5, 9, 11);
    this.scene.add(key, new THREE.HemisphereLight(0x8fc7e8, 0x0a1f3a, 1.6));
    this.table.scale.setScalar(TABLE);
    this.table.add(...floor(), this.buzzer.group, this.pads.group);
    this.scene.add(this.table, ...this.hands.map((h) => h.group));
  }

  wear(look: Character) {
    for (const hand of this.hands) hand.wear(look);
  }

  see(live: Live, tMs: number) {
    this.live = live;
    for (const hit of live.hits) {
      const pad = colourPads(4)[hit - 1];
      if (hit) this.pads.press(hit, tMs);
      else this.redAt = tMs;
      // The hand is seen going to the button, even if its way down fell between two messages.
      const x = pad?.x ?? BUZZER.x;
      const away = live.hands.map((h) => (h.visible ? Math.abs(h.x - x) : Infinity));
      const which = away[1] < away[0] ? 1 : 0;
      if (away[which] < 0.2) this.reach[which] = { to: place(x, BUZZER.y).add(new THREE.Vector3(0, hit ? 0.95 : 1.25, 0.3)).multiplyScalar(TABLE), at: tMs };
    }
  }

  render(renderer: THREE.WebGLRenderer, aspect: number, labels: string[], tMs: number) {
    const { live } = this;
    const since = (then: number) => Math.max(0, 1 - (tMs - then) / PRESS_MS);
    const sorting = live.blocks.length > 0;
    live.hands.forEach((hand, i) => {
      const to = place(hand.x, Math.min(hand.y, 0.74)).multiplyScalar(TABLE);
      const hit = since(this.reach[i].at);
      to.lerp(this.reach[i].to, Math.min(1, hit * 1.8));
      to.z += 1;
      if (this.hands[i].opacity < 0.05) this.at[i].copy(to); // just came into view
      this.at[i].lerp(to, EASE + hit * 0.4);
      this.hands[i].draw(hand, this.at[i], hit * 0.6, HAND_SIZE);
    });
    this.buzzer.render({ up: !sorting, lit: live.chosen > 0, over: false, pulse: 0.5, press: since(this.redAt) });
    const pads = colourPads(live.pads);
    for (const pad of pads) pad.chosen = pad.number === live.chosen;
    this.pads.render(pads, [], place, tMs);
    this.showBlocks(labels);
    this.frame(aspect);
    renderer.render(this.scene, this.camera);
  }

  private showBlocks(labels: string[]) {
    this.live.blocks.forEach(({ x, y }, i) => {
      const at = place(x, y);
      const block = (this.blocks[i] ??= this.addBlock());
      if (!block.mesh.visible) block.mesh.position.copy(at);
      block.mesh.visible = true;
      block.mesh.position.lerp(at, EASE);
      const map = labels[i] ? labelTexture(labels[i], undefined, false) : null;
      block.label.visible = map !== null;
      if (block.label.material.map !== map) {
        block.label.material.map = map;
        block.label.material.needsUpdate = true;
      }
    });
    this.blocks.slice(this.live.blocks.length).forEach(({ mesh }) => (mesh.visible = false));
  }

  private addBlock(): Block {
    const mesh = new THREE.Mesh(this.slab, new THREE.MeshStandardMaterial({ color: TEAL, emissive: TEAL, emissiveIntensity: 0.12, roughness: 0.35 }));
    const label = new THREE.Mesh(this.paper, new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false }));
    label.position.z = 0.29;
    mesh.visible = false;
    mesh.add(label);
    this.table.add(mesh);
    return { mesh, label };
  }

  /** The whole width of the table fits, whatever the shape of the picture. */
  private frame(aspect: number) {
    const half = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    this.camera.aspect = aspect;
    this.camera.position.set(0, 1.4, (7.6 * TABLE) / (half * aspect) + 0.6);
    this.camera.lookAt(0, 0.1, 0);
    this.camera.updateProjectionMatrix();
  }

  /** Frees what only this table uses. The labels and the shape of the hands are shared. */
  dispose() {
    this.scene.traverse((part) => {
      const { material } = part as THREE.Mesh;
      for (const m of Array.isArray(material) ? material : material ? [material] : []) m.dispose();
    });
    this.slab.dispose();
    this.paper.dispose();
  }
}
