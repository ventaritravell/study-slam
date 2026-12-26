import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { COLOURS, NIGHT, poster } from './label';
import type { Pad } from './layout';

const PRESS_MS = 420;
type Made = { group: THREE.Group; cap: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>; label: THREE.MeshBasicMaterial; up: number; pressedAt: number };

/** The coloured square buttons on the table. They rise when there is something to choose. */
export class Pads {
  readonly group = new THREE.Group();
  private made: Made[] = [];
  private base = new RoundedBoxGeometry(2.3, 0.8, 2.2, 4, 0.2);
  private cap = new RoundedBoxGeometry(1.95, 0.7, 1.85, 5, 0.22);

  press(number: number, tMs: number) {
    const pad = this.made[number - 1];
    if (pad) pad.pressedAt = tMs;
  }

  render(pads: Pad[], near: (string | null)[], place: (x: number, y: number) => THREE.Vector3, tMs: number) {
    pads.forEach((pad) => {
      const made = (this.made[pad.number - 1] ??= this.add(pad.number));
      const at = place(pad.x, pad.y);
      made.group.position.x = at.x;
      made.group.userData.y = at.y - 0.45;
    });
    this.made.forEach((made, i) => {
      const pad = pads.find((p) => p.number === i + 1);
      const press = Math.max(0, 1 - (tMs - made.pressedAt) / PRESS_MS);
      const wanted = pad || press > 0.2 ? 1 : 0; // a pressed button is seen going down before they all leave
      made.up += (wanted - made.up) * 0.16;
      made.group.visible = made.up > 0.03;
      made.group.position.y = made.group.userData.y - (1 - made.up) * 4.5;
      made.label.opacity = Math.max(0, made.up * 6 - 5); // see-through parts would shine through the floor
      const lit = pad !== undefined && near.includes(pad.id);
      made.cap.position.y = 0.5 - Math.max(pad?.chosen ? 0.2 : 0, 0.38 * Math.sin(press * Math.PI * 0.5)); // a chosen one stays down
      made.cap.material.emissiveIntensity = 0.1 + (lit ? 0.25 : 0) + (pad?.chosen ? 0.75 : 0) + press * 0.5;
    });
  }

  private add(number: number): Made {
    const colour = new THREE.Color(COLOURS[(number - 1) % COLOURS.length]);
    const group = new THREE.Group();
    const base = new THREE.Mesh(this.base, new THREE.MeshStandardMaterial({ color: 0x16426b, roughness: 0.4, metalness: 0.3 }));
    const cap = new THREE.Mesh(this.cap, new THREE.MeshStandardMaterial({ color: colour, emissive: colour, roughness: 0.3 }));
    cap.castShadow = true;
    base.receiveShadow = true;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const c = canvas.getContext('2d')!;
    c.fillStyle = NIGHT;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    poster(c, 88);
    c.fillText(String(number), 64, 70);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(1.2, 1.2), new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false }),
    );
    label.rotation.x = -Math.PI / 2;
    label.position.y = 0.36;
    cap.add(label);
    group.add(base, cap);
    group.rotation.x = 0.55;
    group.position.z = -0.6;
    group.traverse((part) => (part.renderOrder = -2));
    label.renderOrder = -1;
    this.group.add(group);
    return { group, cap, label: label.material, up: 0, pressedAt: -Infinity };
  }
}
