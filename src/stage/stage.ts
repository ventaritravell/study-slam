import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { HandState } from '../hands/types';
import type { Character } from '../character';
import { Board, type BoardView } from './board';
import { labelTexture } from './label';
import { BUZZER, type Look, type StageEvent, type World } from './layout';
import { Pads } from './pads';
import { RealHand } from './realHand';

/** Size of the playing area in 3D units. */
const W = 16;
const H = 9;
const TEAL = 0x43b3af;
const SAND = 0xebd989;
const RED = 0xe0202c;
const TONES = {
  plain: new THREE.Color(TEAL),
  dim: new THREE.Color(0x2a7f8c),
  right: new THREE.Color(SAND),
  wrong: new THREE.Color(0x23466b),
};

type Solid = THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
type Label = THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;

export class Stage {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  private hands = [new RealHand(1), new RealHand(-1)];
  private buzzer = new THREE.Group();
  private cap: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  private buzzerGlow: THREE.Sprite;
  private halo: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private slots = new Map<string, { mesh: Solid; glow: THREE.Sprite }>();
  private blocks = new Map<string, { mesh: Solid; label: Label | null }>();
  private cube = new RoundedBoxGeometry(1.6, 1.6, 1.6, 5, 0.24);
  private slab = new RoundedBoxGeometry(2.9, 1.5, 0.55, 5, 0.22);
  private labelShape = new THREE.PlaneGeometry(2.8, 1.4);
  private ring = new THREE.TorusGeometry(1.25, 0.14, 16, 64);
  private frame = frameShape();
  private sunk = 0;
  private buzzerHeight: number;
  private backdrop: THREE.ShaderMaterial;
  private slammedAt = [-Infinity, -Infinity];
  private pressedAt = -Infinity;
  private droppedAt = -Infinity;
  private calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private screen = new Board();
  private pads = new Pads();
  /** What the big screen shows, or null when it is off. */
  board: BoardView | null = null;
  /** The buzzer lights up when it wants to be hit. */
  buzzerLit = true;
  /** It sinks into the floor to make room for the frames of a sorting question. */
  buzzerUp = true;
  /** 'small' while choosing an answer, so they hide less; 'dressing' shows them large on the left, beside the choices. */
  show: 'normal' | 'small' | 'dressing' = 'normal';

  constructor(private canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    this.renderer.shadowMap.enabled = true;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    this.backdrop = backdropMaterial();
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(70, 40), this.backdrop);
    wall.position.z = -9;
    wall.renderOrder = -3;
    this.scene.add(wall);

    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(9.5, 9.8, 0.7, 72),
      new THREE.MeshStandardMaterial({ color: 0x0d2c4d, roughness: 0.35, metalness: 0.25 }),
    );
    floor.position.set(0, -5.05, -1.5);
    floor.receiveShadow = true;
    // Arms reach up from below the picture, so the floor must not hide them. It still hides the buzzer when that sinks.
    floor.material.depthWrite = false;
    floor.renderOrder = -1;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(9.6, 0.07, 10, 120), new THREE.MeshBasicMaterial({ color: TEAL }));
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0, -4.7, -1.5);
    this.scene.add(floor, rim);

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
      new THREE.MeshBasicMaterial({ color: 0xebd989, transparent: true }),
    );
    this.halo.rotation.x = Math.PI / 2;
    this.halo.position.y = -0.27;
    this.buzzerGlow = glow(0xff4a4a, 8);
    this.buzzerGlow.position.z = -1.6;
    this.buzzer.add(base, this.cap, this.halo, this.buzzerGlow);
    this.buzzerHeight = at.y - 0.35;
    this.buzzer.position.set(at.x, this.buzzerHeight, -0.6);
    this.buzzer.rotation.x = 0.3;
    this.buzzer.traverse((part) => (part.renderOrder = -2));
    this.scene.add(this.buzzer);

    const key = new THREE.SpotLight(0xfff1cf, 420, 40, 0.62, 0.6);
    key.position.set(-5, 9, 11);
    key.target.position.set(0, -1.5, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.bias = -0.0008;
    const side = new THREE.PointLight(TEAL, 160, 30);
    side.position.set(9, 3, 4);
    this.scene.add(key, key.target, side, new THREE.HemisphereLight(0x8fc7e8, 0x0a1f3a, 1.1));

    this.scene.add(this.screen.group, this.pads.group);
    this.scene.add(...this.hands.map((h) => h.group));
    new ResizeObserver(() => this.resize()).observe(canvas);
    this.resize();
  }

  /** Dresses both hands. */
  wear(character: Character) {
    for (const hand of this.hands) hand.wear(character);
  }

  /** Shows what a hand, 0 or 1, just did. */
  react(events: StageEvent[], slammed: boolean, tMs: number, which = 0) {
    if (slammed) this.slammedAt[which] = tMs;
    for (const e of events) {
      if (e.type === 'press') this.pressedAt = tMs;
      if (e.type === 'choose') this.pads.press(Number(e.id), tMs);
      if (e.type === 'drop' && e.slot !== null) this.droppedAt = tMs;
    }
  }

  render(world: World, hands: HandState[], tMs: number) {
    const since = (then: number, length: number) => Math.max(0, 1 - (tMs - then) / length);
    const press = since(this.pressedAt, 420);
    const drop = since(this.droppedAt, 600);

    this.sunk += ((this.buzzerUp ? 0 : 1) - this.sunk) * 0.14;
    this.buzzer.position.y = this.buzzerHeight - this.sunk * 4.5;
    this.buzzer.visible = this.sunk < 0.97;
    const dressing = this.show === 'dressing';
    hands.forEach((hand, i) => {
      const at = dressing ? place(0.05 + hand.x * 0.5, 0.2 + hand.y * 0.45) : place(hand.x, hand.y);
      const slam = since(this.slammedAt[i], 260);
      const onButton = Math.abs(at.x - this.buzzer.position.x);
      if (this.buzzerUp && onButton < 2.6) at.y = Math.max(at.y, this.buzzer.position.y + 1.4 - onButton * 0.3); // rests on it, never inside it
      if (world.pads.length && onButton >= 2) at.y = Math.max(at.y, place(0, world.pads[0].y).y + 0.75);
      if (press > 0.35 && slam > 0) at.lerp(new THREE.Vector3(this.buzzer.position.x, this.buzzer.position.y + 1.15, 0.4), Math.min(1, press * 1.6));
      // Nearer to the player than the blocks, along the line of sight, so it stays over what it points at.
      at.lerp(this.camera.position, 0.06);
      this.hands[i].draw(hand, at, slam, { normal: 1, small: 0.74, dressing: 1.45 }[this.show]);
    });

    const over = hands.some((hand) => Math.abs(hand.x - BUZZER.x) < BUZZER.halfWidth && hand.visible);
    const pulse = this.calm ? 0.5 : 0.5 + 0.5 * Math.sin(tMs / 260);
    this.cap.position.y = -0.3 - 0.5 * Math.sin(press * Math.PI * 0.5);
    this.cap.material.emissiveIntensity = this.buzzerLit ? 0.35 + 0.25 * pulse + press * 1.2 : 0.03 + press * 0.4;
    const above = Math.max(0, 1 - this.sunk * 4); // see-through parts would shine through the floor
    this.buzzerGlow.material.opacity = above * (this.buzzerLit ? 0.35 + 0.2 * pulse + press * 0.6 : press * 0.3);
    this.halo.material.opacity = above * (over ? 1 : 0.3);
    this.halo.scale.setScalar(1 + (1 - press) * press * 2.2);

    this.screen.show(this.board, this.calm);
    const near = hands.filter((h) => h.visible).map((h) => world.padUnder(h)?.id ?? null);
    this.pads.render(world.pads, near, place, tMs);
    this.showSlots(world, pulse, drop);
    this.showBlocks(world, hands, tMs);
    this.backdrop.uniforms.time.value = this.calm ? 0 : tMs / 1000;
    this.backdrop.uniforms.flash.value = press;
    const shake = this.calm ? 0 : press * press * 0.09;
    this.camera.position.x = Math.sin(tMs * 0.09) * shake;
    this.camera.position.y = 0.6 + Math.cos(tMs * 0.11) * shake;
    this.renderer.render(this.scene, this.camera);
  }

  private showSlots(world: World, pulse: number, drop: number) {
    const framed = [...world.blocks.values()].some((b) => b.look.label);
    const carrying = [...world.blocks.values()].some((b) => b.held);
    const wanted = new Set(world.blocks.size ? world.slots.map((s) => s.id) : []);
    for (const [id, { mesh, glow }] of this.slots) {
      if (wanted.has(id)) continue;
      this.scene.remove(mesh, glow);
      mesh.material.dispose();
      glow.material.map?.dispose();
      glow.material.dispose();
      this.slots.delete(id);
    }
    if (!wanted.size) return;
    for (const { id, x, y } of world.slots) {
      let slot = this.slots.get(id);
      if (!slot) {
        const mesh: Solid = new THREE.Mesh(
          framed ? this.frame : this.ring,
          new THREE.MeshStandardMaterial({ color: SAND, emissive: SAND, roughness: 0.4 }),
        );
        slot = { mesh, glow: glow(SAND, 5.5) };
        mesh.scale.setScalar(0.6);
        this.scene.add(mesh, slot.glow);
        this.slots.set(id, slot);
      }
      slot.mesh.position.copy(place(x, y)).setZ(-0.8);
      slot.glow.position.copy(place(x, y)).setZ(-1.6);
      slot.mesh.material.emissiveIntensity = (carrying ? 0.7 + 0.4 * pulse : 0.25) + drop;
      slot.glow.material.opacity = (carrying ? 0.4 : 0.12) + drop * 0.5;
      const size = 1 + drop * 0.08;
      slot.mesh.scale.setScalar(slot.mesh.scale.x + (size - slot.mesh.scale.x) * 0.2);
    }
  }

  private showBlocks(world: World, hands: HandState[], tMs: number) {
    for (const [id, { mesh, label }] of this.blocks) {
      if (world.blocks.has(id)) continue;
      this.scene.remove(mesh);
      mesh.material.dispose();
      label?.material.dispose();
      this.blocks.delete(id);
    }
    const near = hands.filter((h) => h.visible && !h.grabbing).map((h) => world.reachable(h));
    for (const [id, block] of world.blocks) {
      const { look } = block;
      const target = place(block.x, block.y);
      const { mesh, label } = this.blocks.get(id) ?? this.addBlock(id, look, target);
      if (label) {
        const map = labelTexture(look.label!, look.number, look.tone === 'right');
        if (label.material.map !== map) {
          label.material.map = map;
          label.material.needsUpdate = true;
        }
      }
      if (!block.held && !block.slot && !block.flying && !this.calm) target.y += Math.sin(tMs / 700 + target.x) * 0.1;
      target.z = block.held || block.flying ? 0.1 : -0.8 + (look.charge ?? 0) * 1.2;
      mesh.position.lerp(target, block.held || block.flying ? 0.6 : 0.18);
      // Tumbles the way it was thrown, and lands upright.
      if (block.flying && !this.calm) mesh.rotation.z -= Math.sign(block.flying.speed.x || 1) * 0.16;
      else mesh.rotation.z = (mesh.rotation.z % (Math.PI * 2)) * 0.82;
      const turned = !label && !block.slot;
      mesh.rotation.y += ((turned ? 0.5 : 0) - mesh.rotation.y) * 0.1;
      mesh.rotation.x += ((turned ? 0.35 : 0) - mesh.rotation.x) * 0.1;
      const size = (near.includes(id) ? 1.1 : look.tone === 'wrong' ? 0.86 : 1) + (look.charge ?? 0) * 0.16;
      mesh.scale.setScalar(mesh.scale.x + (size - mesh.scale.x) * 0.2);
      const color = TONES[look.tone ?? 'plain'];
      mesh.material.color.lerp(color, 0.2);
      mesh.material.emissive.lerp(color, 0.2);
      mesh.material.emissiveIntensity = (near.includes(id) ? 0.4 : look.tone === 'right' ? 0.45 : 0.12) + (look.charge ?? 0) * 0.4;
    }
  }

  private addBlock(id: string, look: Look, at: THREE.Vector3) {
    const mesh: Solid = new THREE.Mesh(
      look.label ? this.slab : this.cube,
      new THREE.MeshStandardMaterial({ color: TEAL, emissive: TEAL, roughness: 0.35 }),
    );
    mesh.castShadow = true;
    mesh.position.copy(at).setZ(-0.8);
    mesh.scale.setScalar(0.01);
    let label: Label | null = null;
    if (look.label) {
      label = new THREE.Mesh(this.labelShape, new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false }));
      label.position.z = 0.29;
      mesh.add(label);
    }
    this.scene.add(mesh);
    const made = { mesh, label };
    this.blocks.set(id, made);
    return made;
  }

  /** The number of the answer on the big screen at this point of the page, or 0. */
  tileAt = (clientX: number, clientY: number) => {
    const box = this.canvas.getBoundingClientRect();
    const at = new THREE.Vector2(((clientX - box.left) / box.width) * 2 - 1, 1 - ((clientY - box.top) / box.height) * 2);
    const ray = new THREE.Raycaster();
    ray.setFromCamera(at, this.camera);
    return this.screen.tileOn(ray);
  };

  /** Where a point on the page is on the stage, 0..1. */
  toStage = (clientX: number, clientY: number) => {
    const box = this.canvas.getBoundingClientRect();
    const v = new THREE.Vector3(
      ((clientX - box.left) / box.width) * 2 - 1,
      1 - ((clientY - box.top) / box.height) * 2,
      0.5,
    ).unproject(this.camera);
    const ray = v.sub(this.camera.position);
    const hit = this.camera.position.clone().addScaledVector(ray, -this.camera.position.z / ray.z);
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    return { x: clamp(hit.x / W + 0.5), y: clamp(0.5 - hit.y / H) };
  };

  private resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // Step back far enough that the whole playing area fits, whatever the window shape.
    const half = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    this.camera.position.set(0, 0.6, Math.max((H * 0.62) / half, (W * 0.54) / (half * this.camera.aspect)));
    this.camera.lookAt(0, 0.1, 0);
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld();
  }
}

const place = (x: number, y: number) => new THREE.Vector3((x - 0.5) * W, (0.5 - y) * H, 0);

/** An empty picture frame, a little larger than an answer block. */
function frameShape() {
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

function glow(color: number, size: number) {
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

/** Night-time studio wall: two sweeping spotlights printed in halftone dots, like an old show poster. */
function backdropMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, flash: { value: 0 } },
    vertexShader: `varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `
      varying vec2 p; uniform float time, flash;
      float beam(vec2 q, vec2 from, float angle){
        vec2 d = q - from; float a = atan(d.x, d.y) - angle;
        return smoothstep(.17, .0, abs(a)) * smoothstep(34., 4., length(d));
      }
      float light(vec2 q){
        return beam(q, vec2(-13., -9.), .55 + .12 * sin(time * .35))
             + beam(q, vec2( 13., -9.), -.55 + .12 * sin(time * .29 + 2.))
             + .55 * smoothstep(13., 0., length(q - vec2(0., -3.)));
      }
      void main(){
        float grid = .42;
        mat2 r = mat2(.866, -.5, .5, .866);
        vec2 g = r * p / grid;
        vec2 cell = (floor(g) + .5) * grid * r;
        float l = clamp(light(cell) + flash * .5, 0., 1.);
        float dot = smoothstep(.04, -.04, length(fract(g) - .5) - .62 * sqrt(l) + .06);
        vec3 night = mix(vec3(.008, .03, .085), vec3(.012, .075, .16), smoothstep(12., -8., p.y));
        vec3 ink = mix(vec3(.015, .16, .24), vec3(.05, .40, .42), l);
        gl_FragColor = vec4(mix(night, ink, dot * .85), 1.);
        #include <colorspace_fragment>
      }`,
  });
}
