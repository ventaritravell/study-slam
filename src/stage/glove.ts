import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const SAND = 0xebd989;
const TEAL = 0x43b3af;

/** A cartoon glove seen from the back, with fingers that close, and a striped sleeve back to the shoulder. */
export class Glove {
  readonly group = new THREE.Group();
  size = 1;
  private hand = new THREE.Group();
  private fingers: THREE.Group[][] = [];
  private sleeve: THREE.Mesh;
  private skin = new THREE.MeshStandardMaterial({ color: SAND, roughness: 0.55, alphaHash: true });
  private cloth = new THREE.MeshStandardMaterial({ map: stripes(), roughness: 0.8, alphaHash: true });
  private cuffMaterial = new THREE.MeshStandardMaterial({ color: TEAL, roughness: 0.5, alphaHash: true });
  private shoulder = new THREE.Vector3(6.4, -6.2, 2.5);
  private bent = [0, 0, 0, 0, 0];

  constructor() {
    const palm = new THREE.Mesh(new RoundedBoxGeometry(1.25, 1.25, 0.55, 5, 0.26), this.skin);
    this.hand.add(palm);
    for (let i = 0; i < 4; i++) {
      const x = -0.46 + i * 0.307;
      const length = [0.4, 0.46, 0.43, 0.34][i];
      this.fingers.push(this.finger(new THREE.Vector3(x, 0.55, 0), 0, length, 0.165));
    }
    this.fingers.push(this.finger(new THREE.Vector3(-0.55, -0.2, 0), 0.95, 0.36, 0.19));
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.17, 14, 32), this.cuffMaterial);
    cuff.rotation.x = Math.PI / 2;
    cuff.scale.y = 0.8;
    cuff.position.y = -0.72;
    this.hand.add(cuff);
    this.sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.75, 1, 28), this.cloth);
    this.group.add(this.hand, this.sleeve);
    this.group.traverse((o) => (o.castShadow = true));
  }

  private finger(at: THREE.Vector3, tilt: number, length: number, radius: number) {
    const joints: THREE.Group[] = [];
    let parent: THREE.Object3D = this.hand;
    for (let j = 0; j < 2; j++) {
      const joint = new THREE.Group();
      joint.position.copy(j === 0 ? at : new THREE.Vector3(0, length, 0));
      if (j === 0) joint.rotation.z = tilt;
      const bone = new THREE.Mesh(new THREE.CapsuleGeometry(radius * (1 - j * 0.06), length, 6, 14), this.skin);
      bone.position.y = length / 2;
      joint.add(bone);
      parent.add(joint);
      joints.push(joint);
      parent = joint;
    }
    return joints;
  }

  /** `curls` is thumb, index, middle, ring, little, 0..1. `punch` is 0..1: how far into a slam the glove is. */
  pose(at: THREE.Vector3, curls: number[], opacity: number, punch: number) {
    this.bent = this.bent.map((b, i) => b + (curls[i] - b) * 0.4);
    this.fingers.forEach((joints, i) => {
      const thumb = i === 4;
      const closed = this.bent[(i + 1) % 5];
      joints[0].rotation.x = -closed * (thumb ? 0.5 : 1.45);
      joints[1].rotation.x = -closed * (thumb ? 0.7 : 1.7);
      if (thumb) joints[0].rotation.z = 0.95 - closed * 0.9;
    });
    this.hand.position.copy(at);
    this.hand.scale.setScalar(this.size);

    const arm = this.shoulder.clone().sub(at);
    const down = arm.clone().normalize();
    this.hand.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), down);
    // Mostly upright, only leaning with the arm; a slam tips the palm onto the button.
    this.hand.quaternion.slerp(new THREE.Quaternion(), 0.45);
    this.hand.rotateX(-punch * 1.1);

    const wrist = new THREE.Vector3(0, -0.8 * this.size, 0).applyQuaternion(this.hand.quaternion).add(at);
    const reach = this.shoulder.clone().sub(wrist);
    this.sleeve.position.copy(wrist).addScaledVector(reach, 0.5);
    this.sleeve.scale.set(this.size, reach.length(), this.size);
    this.sleeve.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), reach.normalize());

    for (const m of [this.skin, this.cloth, this.cuffMaterial]) m.opacity = opacity;
    this.group.visible = opacity > 0.01;
  }
}

function stripes() {
  const canvas = document.createElement('canvas');
  canvas.width = 8;
  canvas.height = 256;
  const c = canvas.getContext('2d')!;
  c.fillStyle = '#1f6f86';
  c.fillRect(0, 0, 8, 256);
  c.fillStyle = '#43b3af';
  for (let y = 0; y < 256; y += 64) c.fillRect(0, y, 8, 32);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1, 1.5);
  return map;
}
