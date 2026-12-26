import * as THREE from 'three';
import { FINGER_BONES, KNUCKLES, jointTurns, poseFromCurls, type HandPose } from '../hands/pose';
import type { HandState } from '../hands/types';
import { FINGER, FINGER_CHAINS, REST_SPREADS, REST_THUMB, THUMB, THUMB_CHAIN, sculptHand, toUv } from './handShape';

const SCALE = 1.22; // stage units from wrist to middle knuckle
const SKIN = 0xdba27e;
const NAIL = 0xe8ab8e;
const TEAL = 0x43b3af;
const FOLLOW = 0.55; // share of the way to the newest camera picture, each time we draw
const WRIST_BEND = 1.15; // radians the forearm may differ from the hand
const SHOULDER = new THREE.Vector3(5, -7.4, 3);
const Y = new THREE.Vector3(0, 1, 0);

let shared: { skin: THREE.BufferGeometry; relief: THREE.Texture } | null = null;

/** A lifelike hand and arm. Every joint follows the player's own hand, the wrist included. */
export class RealHand {
  readonly group = new THREE.Group();
  size = 1;
  opacity = 0;
  private hand = new THREE.Group();
  private bones: THREE.Bone[] = [];
  private skin = new THREE.MeshPhysicalMaterial({
    color: SKIN, vertexColors: true, roughness: 0.52, bumpScale: 1.6, alphaHash: true,
    sheen: 0.35, sheenRoughness: 0.5, sheenColor: new THREE.Color(0xff8a66),
  });
  private nails = new THREE.MeshPhysicalMaterial({ color: NAIL, roughness: 0.28, clearcoat: 0.5, clearcoatRoughness: 0.3, alphaHash: true });
  private cloth = new THREE.MeshStandardMaterial({ map: stripes(), roughness: 0.85, alphaHash: true });
  private longCloth = new THREE.MeshStandardMaterial({ map: stripes(2.75), roughness: 0.85, alphaHash: true });
  private plain = new THREE.MeshStandardMaterial({ color: 0x1f6f86, roughness: 0.85, alphaHash: true });
  private hem = new THREE.MeshStandardMaterial({ color: TEAL, roughness: 0.75, alphaHash: true });
  private cuff: THREE.Mesh;
  private lower: THREE.Mesh;
  private upper: THREE.Mesh;
  private elbow: THREE.Mesh;
  private palm = new THREE.Quaternion();
  private angles: number[][];
  private thumb: THREE.Vector3[];
  private left: boolean;

  /** `side`: 1 for the arm that comes in from the right, -1 from the left, until the camera knows better. */
  constructor(side: 1 | -1) {
    this.left = side < 0;
    const open = poseFromCurls([0, 0, 0, 0, 0]);
    this.angles = open.fingers.map((f) => [...f]);
    this.thumb = open.thumb.map((d) => new THREE.Vector3(...d));

    shared ??= { skin: skinGeometry(), relief: relief() };
    this.skin.bumpMap = shared.relief;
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
    const mesh = new THREE.SkinnedMesh(shared.skin, this.skin);
    mesh.add(this.bones[0]);
    mesh.updateMatrixWorld(true);
    mesh.bind(new THREE.Skeleton(this.bones));
    mesh.frustumCulled = false;
    this.hand.add(mesh);
    this.addNails();

    this.cuff = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.075, 14, 36), this.hem);
    this.lower = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.42, 1, 32), this.cloth);
    this.upper = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.62, 1, 32), this.longCloth);
    this.elbow = new THREE.Mesh(new THREE.SphereGeometry(0.61, 28, 18), this.plain);
    this.group.add(this.hand, this.cuff, this.lower, this.upper, this.elbow);
    this.group.traverse((o) => (o.castShadow = o.receiveShadow = true));
    this.group.visible = false;
  }

  private addNails() {
    const shape = new THREE.SphereGeometry(1, 20, 14);
    const add = (bone: number, along: THREE.Vector3, out: THREE.Vector3, at: number, radius: number, width: number) => {
      const nail = new THREE.Mesh(shape, this.nails);
      nail.scale.set(width, width * 1.3, 0.02);
      const side = new THREE.Vector3().crossVectors(along, out).normalize();
      nail.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(side, along, new THREE.Vector3().crossVectors(side, along)));
      nail.rotateX(-0.1);
      nail.position.copy(along).multiplyScalar(at).addScaledVector(out, radius);
      this.bones[bone].add(nail);
    };
    KNUCKLES.forEach((_, f) => {
      const along = new THREE.Vector3(Math.sin(REST_SPREADS[f]), Math.cos(REST_SPREADS[f]), 0);
      const small = f === 3 ? 0.84 : 1;
      add(FINGER(f) + 2, along, new THREE.Vector3(0, 0, 1), FINGER_BONES[f][2] * 0.5, 0.088 * small, 0.06 * small);
    });
    const along = REST_THUMB[2];
    const out = new THREE.Vector3(-0.45, 0, 0.9).projectOnPlane(along).normalize();
    add(THUMB + 2, along, out, 0.15, 0.108, 0.076);
  }

  /** `at` is the middle of the palm. `punch` is 0..1: how far into a slam the hand is. */
  draw(state: HandState, at: THREE.Vector3, punch: number, small: boolean) {
    this.opacity += ((state.visible ? 1 : 0) - this.opacity) * 0.2;
    if (state.visible && this.opacity > 0.95) this.opacity = 1;
    this.group.visible = this.opacity > 0.01;
    if (!this.group.visible) return;
    for (const m of [this.skin, this.nails, this.cloth, this.longCloth, this.plain, this.hem]) m.opacity = this.opacity;
    this.size += ((small ? 0.74 : 1) - this.size) * 0.15;

    if (state.visible) this.follow(state.pose ?? poseFromCurls(state.fingers), state.pose !== null);
    this.bend();
    this.place(at, state.pose ? punch * 0.35 : punch);
  }

  /** Moves every joint most of the way to where the camera last saw it. */
  private follow(pose: HandPose, real: boolean) {
    const k = real ? FOLLOW : 0.3;
    this.left = pose.left;
    pose.fingers.forEach((want, f) => want.forEach((v, j) => (this.angles[f][j] += (v - this.angles[f][j]) * k)));
    pose.thumb.forEach((want, j) => this.thumb[j].lerp(new THREE.Vector3(...want), k).normalize());
    // Without a camera the hand leans back a little, as a raised hand does.
    const palm = real ? new THREE.Quaternion(...pose.palm) : new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.12, 0.25, 0.12));
    this.palm.slerp(palm, k);
  }

  private bend() {
    const chain = (first: number, turns: THREE.Quaternion[]) => {
      let before = new THREE.Quaternion();
      turns.forEach((turn, j) => {
        this.bones[first + j].quaternion.copy(before.clone().invert().multiply(turn));
        before = turn;
      });
    };
    this.angles.forEach((angles, f) => {
      const rest = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), REST_SPREADS[f]);
      const total = new THREE.Quaternion();
      chain(FINGER(f), jointTurns(angles).map((turn) => total.multiply(turn).clone().multiply(rest)));
    });
    chain(THUMB, this.thumb.map((d, j) => new THREE.Quaternion().setFromUnitVectors(REST_THUMB[j], d)));
  }

  private place(at: THREE.Vector3, punch: number) {
    // A left hand is a right hand in the mirror.
    const side = this.left ? -1 : 1;
    const scale = SCALE * this.size;
    const mirror = (v: THREE.Vector3) => v.set(v.x * side, v.y, v.z);
    const palm = this.palm.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -punch * 1.1));
    const wrist = mirror(new THREE.Vector3(0, -0.55, 0).applyQuaternion(palm)).multiplyScalar(scale).add(at);

    // The camera sees no elbow. The forearm points at the shoulder, as far as a wrist can bend.
    const shoulder = mirror(SHOULDER.clone());
    const wanted = mirror(shoulder.clone().sub(wrist).normalize());
    const straight = new THREE.Vector3(0, -1, 0).applyQuaternion(palm);
    const apart = straight.angleTo(wanted);
    const down = apart > WRIST_BEND ? straight.clone().applyQuaternion(partOf(straight, wanted, WRIST_BEND / apart)) : wanted;
    const forearm = new THREE.Quaternion().setFromUnitVectors(straight, down).multiply(palm);

    this.bones[0].quaternion.copy(forearm);
    this.bones[1].quaternion.copy(forearm.clone().invert().multiply(palm));
    this.hand.position.copy(wrist);
    this.hand.scale.set(scale * side, scale, scale);

    const way = mirror(down.clone());
    const hem = wrist.clone().addScaledVector(way, 0.72 * scale);
    const elbow = wrist.clone().addScaledVector(way, 3.1 * scale);
    this.cuff.position.copy(hem);
    this.cuff.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), way);
    this.cuff.scale.setScalar(scale);
    this.elbow.position.copy(elbow);
    this.elbow.scale.setScalar(scale);
    between(this.lower, elbow, hem, scale);
    between(this.upper, shoulder, elbow, scale);
  }
}

/** Part of the turn from one direction to another. */
function partOf(from: THREE.Vector3, to: THREE.Vector3, share: number) {
  return new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(from, to), share);
}

/** Stretches a sleeve from its wide end to its narrow end. */
function between(sleeve: THREE.Mesh, wide: THREE.Vector3, narrow: THREE.Vector3, scale: number) {
  const reach = wide.clone().sub(narrow);
  sleeve.position.copy(narrow).addScaledVector(reach, 0.5);
  sleeve.scale.set(scale, reach.length(), scale);
  sleeve.quaternion.setFromUnitVectors(Y, reach.normalize());
}

function skinGeometry() {
  const { positions, normals, uvs, colors, bones, weights, index } = sculptHand();
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(bones, 4));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(weights, 4));
  g.setIndex(index);
  return g;
}

/** Fine relief for the skin: pores, creases over the joints and faint tendons on the back. */
function relief() {
  const canvas = document.createElement('canvas');
  const [w, h] = [(canvas.width = 1024), (canvas.height = 1600)];
  const c = canvas.getContext('2d')!;
  c.fillStyle = '#808080';
  c.fillRect(0, 0, w, h);
  const spot = (p: THREE.Vector3) => {
    const [u, v] = toUv(p.x, p.y);
    return [u * w, (1 - v) * h];
  };
  for (let i = 0; i < 26000; i++) {
    c.fillStyle = Math.random() < 0.5 ? '#00000012' : '#ffffff12';
    const r = 1 + Math.random() * 3;
    c.fillRect(Math.random() * w, Math.random() * h, r, r);
  }
  c.lineCap = 'round';
  c.filter = 'blur(6px)';
  c.strokeStyle = '#ffffff30';
  c.lineWidth = 16;
  FINGER_CHAINS.forEach(({ joints }, f) => {
    c.beginPath();
    c.moveTo(...(spot(new THREE.Vector3(-0.1 + f * 0.07, 0.2, 0)) as [number, number]));
    c.lineTo(...(spot(joints[0]) as [number, number]));
    c.stroke();
  });
  c.filter = 'blur(1px)';
  for (const { joints } of [...FINGER_CHAINS, THUMB_CHAIN])
    for (const j of [1, 2]) {
      const way = joints[j + 1].clone().sub(joints[j]).normalize();
      const across = new THREE.Vector3(way.y, -way.x, 0);
      for (const [n, shift] of [-0.045, -0.02, 0.004, 0.03].entries()) {
        const middle = joints[j].clone().addScaledVector(way, shift);
        const width = 0.075 - Math.abs(n - 1.5) * 0.012;
        c.strokeStyle = j === 1 ? '#0000006e' : '#00000050';
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(...(spot(middle.clone().addScaledVector(across, -width)) as [number, number]));
        const [bx, by] = spot(middle.clone().addScaledVector(way, n < 2 ? -0.02 : 0.02));
        const [ex, ey] = spot(middle.clone().addScaledVector(across, width));
        c.quadraticCurveTo(bx, by, ex, ey);
        c.stroke();
      }
    }
  const map = new THREE.CanvasTexture(canvas);
  map.anisotropy = 4;
  return map;
}

function stripes(repeat = 1) {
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
  map.repeat.y = repeat;
  return map;
}
