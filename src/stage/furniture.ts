import * as THREE from 'three';
import { BUZZER } from './layout';

/** Size of the playing area in 3D units. */
export const W = 16;
export const H = 9;
export const TEAL = 0x43b3af;
const SAND = 0xebd989;
const RED = 0xe0202c;

export const place = (x: number, y: number) => new THREE.Vector3((x - 0.5) * W, (0.5 - y) * H, 0);

/** The round table top and its bright edge. */
export function floor() {
  const top = new THREE.Mesh(
    new THREE.CylinderGeometry(9.5, 9.8, 0.7, 72),
    new THREE.MeshStandardMaterial({ color: 0x0d2c4d, roughness: 0.35, metalness: 0.25 }),
  );
  top.position.set(0, -5.05, -1.5);
  top.receiveShadow = true;
  // Arms reach up from below the picture, so the floor must not hide them. It still hides the buzzer when that sinks.
  top.material.depthWrite = false;
  top.renderOrder = -1;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(9.6, 0.07, 10, 120), new THREE.MeshBasicMaterial({ color: TEAL }));
  rim.rotation.x = Math.PI / 2;
  rim.position.set(0, -4.7, -1.5);
  return [top, rim];
}

/** The big red button. */
export class Buzzer {
  readonly group = new THREE.Group();
  /** 0 on the table, 1 sunk into the floor. */
  private sunk = 0;
  private height: number;
  private cap: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  private halo: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private glow = glow(0xff4a4a, 8);

  constructor() {
    const at = place(BUZZER.x, BUZZER.y);
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 2.05, 1.1, 56),
      new THREE.MeshStandardMaterial({ color: 0x16426b, roughness: 0.4, metalness: 0.3 }),
    );
    base.position.y = -0.85;
    base.receiveShadow = true;
    this.cap = new THREE.Mesh(
      new THREE.SphereGeometry(1.45, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: RED, emissive: RED, roughness: 0.22 }),
    );
    this.cap.scale.y = 0.72;
    this.cap.castShadow = true;
    this.halo = new THREE.Mesh(
      new THREE.TorusGeometry(1.62, 0.09, 12, 72),
      new THREE.MeshBasicMaterial({ color: SAND, transparent: true }),
    );
    this.halo.rotation.x = Math.PI / 2;
    this.halo.position.y = -0.27;
    this.glow.position.z = -1.6;
    this.group.add(base, this.cap, this.halo, this.glow);
    this.height = at.y - 0.35;
    this.group.position.set(at.x, this.height, -0.6);
    this.group.rotation.x = 0.3;
    this.group.traverse((part) => (part.renderOrder = -2));
  }

  /** `press` runs from 1, just pressed, to 0. `over`: a hand is above it. */
  render({ up, lit, over, pulse, press }: { up: boolean; lit: boolean; over: boolean; pulse: number; press: number }) {
    this.sunk += ((up ? 0 : 1) - this.sunk) * 0.14;
    this.group.position.y = this.height - this.sunk * 4.5;
    this.group.visible = this.sunk < 0.97;
    this.cap.position.y = -0.3 - 0.5 * Math.sin(press * Math.PI * 0.5);
    this.cap.material.emissiveIntensity = lit ? 0.35 + 0.25 * pulse + press * 1.2 : 0.03 + press * 0.4;
    const above = Math.max(0, 1 - this.sunk * 4); // see-through parts would shine through the floor
    this.glow.material.opacity = above * (lit ? 0.35 + 0.2 * pulse + press * 0.6 : press * 0.3);
    this.halo.material.opacity = above * (over ? 1 : 0.3);
    this.halo.scale.setScalar(1 + (1 - press) * press * 2.2);
  }
}

/** An empty picture frame, a little larger than an answer block. */
export function frameShape() {
  const box = (path: THREE.Path, w: number, h: number, r: number) => {
    path.moveTo(-w + r, -h);
    path.lineTo(w - r, -h);
    path.quadraticCurveTo(w, -h, w, -h + r);
    path.lineTo(w, h - r);
    path.quadraticCurveTo(w, h, w - r, h);
    path.lineTo(-w + r, h);
    path.quadraticCurveTo(-w, h, -w, h - r);
    path.lineTo(-w, -h + r);
    path.quadraticCurveTo(-w, -h, -w + r, -h);
    return path;
  };
  const shape = box(new THREE.Shape(), 1.72, 1.02, 0.34) as THREE.Shape;
  shape.holes.push(box(new THREE.Path(), 1.54, 0.84, 0.24));
  return new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 });
}

export function glow(color: number, size: number) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const c = canvas.getContext('2d')!;
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,.35)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(canvas), color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }),
  );
  sprite.scale.setScalar(size);
  return sprite;
}
