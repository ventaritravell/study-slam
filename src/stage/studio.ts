import * as THREE from 'three';
import { TEAL } from './furniture';

const SAND = 0xebd989;
const ROWS = 4;
const SEATS = 34;

/** What is behind the table: a round platform for the players, and the audience in the dark. */
export class Studio {
  readonly group = new THREE.Group();
  /** People stand on this. Its floor is at 0. */
  readonly floor = new THREE.Group();
  private crowd: THREE.InstancedMesh;
  private lamps: THREE.MeshBasicMaterial[] = [];

  constructor() {
    this.floor.position.set(0, -3.1, -5);
    this.floor.scale.setScalar(1.26);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(7.6, 7.8, 0.5, 72), new THREE.MeshStandardMaterial({ color: 0x123a5e, roughness: 0.3, metalness: 0.3 }));
    top.position.set(0, -3.42, -6);
    top.scale.z = 0.5;
    this.group.add(top, this.floor);
    for (const [size, colour, y] of [[7.7, TEAL, -3.18], [5.4, SAND, -3.15]]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(size, 0.05, 8, 110), new THREE.MeshBasicMaterial({ color: colour }));
      ring.rotation.x = Math.PI / 2;
      ring.scale.y = 0.5;
      ring.position.set(0, y, -6);
      this.group.add(ring);
    }
    this.crowd = new THREE.InstancedMesh(new THREE.SphereGeometry(0.36, 12, 10), new THREE.MeshBasicMaterial({ color: 0x06182c }), ROWS * SEATS * 2);
    this.crowd.frustumCulled = false;
    this.group.add(this.crowd);
    // Lamps along the edge of the platform, one after the other.
    const bulb = new THREE.SphereGeometry(0.09, 10, 8);
    for (let i = 0; i < 17; i++) {
      const a = Math.PI * (0.06 + (0.88 * i) / 16);
      const paint = new THREE.MeshBasicMaterial({ color: SAND });
      const lamp = new THREE.Mesh(bulb, paint);
      lamp.position.set(-Math.cos(a) * 7.75, -3.38, -6 + Math.sin(a) * 3.9);
      this.lamps.push(paint);
      this.group.add(lamp);
    }
    this.group.traverse((part) => (part.renderOrder = -3));
    this.render(0, true);
  }

  render(tMs: number, calm: boolean) {
    const t = calm ? 0 : tMs / 1000;
    const at = new THREE.Matrix4();
    let n = 0;
    for (let row = 0; row < ROWS; row++)
      for (let seat = 0; seat < SEATS; seat++) {
        const x = (seat - (SEATS - 1) / 2 + (row % 2) / 2) * 1.2;
        const y = -2.4 + row * 1.1 + 0.05 * Math.sin(t * 1.6 + seat * 1.7 + row * 2.3) + 0.1 * Math.sin(seat * 5.1 + row);
        const z = -12.6 - row * 0.25;
        this.crowd.setMatrixAt(n++, at.makeScale(1.35, 1.35, 1).setPosition(x, y, z));
        this.crowd.setMatrixAt(n++, at.makeScale(2.4, 2.3, 1).setPosition(x, y - 0.97, z));
      }
    this.crowd.instanceMatrix.needsUpdate = true;
    this.lamps.forEach((lamp, i) => lamp.color.setHex(SAND).multiplyScalar(calm ? 0.8 : 0.35 + 0.65 * Math.max(0, Math.sin(t * 2.4 - i * 0.6))));
  }
}
