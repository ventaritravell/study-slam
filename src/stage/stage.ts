import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { HandState } from '../hands/types';
import { Glove } from './glove';
import { BUZZER, SLOT, type PracticeWorld, type StageEvent } from './layout';

/** Size of the playing area in 3D units. */
const W = 16;
const H = 9;
const TEAL = 0x43b3af;
const RED = 0xe0202c;

export class Stage {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  private glove = new Glove();
  private buzzer = new THREE.Group();
  private cap: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  private buzzerGlow: THREE.Sprite;
  private halo: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private slot: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  private slotGlow: THREE.Sprite;
  private blocks = new Map<string, THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>>();
  private blockShape = new RoundedBoxGeometry(1.6, 1.6, 1.6, 5, 0.24);
  private backdrop: THREE.ShaderMaterial;
  private opacity = 0;
  private slammedAt = -Infinity;
  private pressedAt = -Infinity;
  private droppedAt = -Infinity;
  private calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /** The buzzer lights up when it wants to be hit. */
  buzzerLit = true;

  constructor(private canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    this.renderer.shadowMap.enabled = true;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    this.backdrop = backdropMaterial();
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(70, 40), this.backdrop);
    wall.position.z = -9;
    this.scene.add(wall);

    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(9.5, 9.8, 0.7, 72),
      new THREE.MeshStandardMaterial({ color: 0x0d2c4d, roughness: 0.35, metalness: 0.25 }),
    );
    floor.position.set(0, -5.05, -1.5);
    floor.receiveShadow = true;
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
    this.buzzer.position.set(at.x, at.y - 0.35, -0.6);
    this.buzzer.rotation.x = 0.3;
    this.scene.add(this.buzzer);

    this.slot = new THREE.Mesh(
      new THREE.TorusGeometry(1.25, 0.14, 16, 64),
      new THREE.MeshStandardMaterial({ color: 0xebd989, emissive: 0xebd989, emissiveIntensity: 0.5, roughness: 0.4 }),
    );
    this.slot.position.copy(place(SLOT.x, SLOT.y)).setZ(-0.8);
    this.slotGlow = glow(0xebd989, 5.5);
    this.slotGlow.position.copy(this.slot.position).setZ(-1.6);
    this.scene.add(this.slot, this.slotGlow);

    const key = new THREE.SpotLight(0xfff1cf, 420, 40, 0.62, 0.6);
    key.position.set(-5, 9, 11);
    key.target.position.set(0, -1.5, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.bias = -0.0008;
    const side = new THREE.PointLight(TEAL, 160, 30);
    side.position.set(9, 3, 4);
    this.scene.add(key, key.target, side, new THREE.HemisphereLight(0x8fc7e8, 0x0a1f3a, 1.1));

    this.scene.add(this.glove.group);
    new ResizeObserver(() => this.resize()).observe(canvas);
    this.resize();
  }

  /** Shows what just happened. */
  react(events: StageEvent[], slammed: boolean, tMs: number) {
    if (slammed) this.slammedAt = tMs;
    for (const e of events) {
      if (e.type === 'press') this.pressedAt = tMs;
      if (e.type === 'drop' && e.inSlot) this.droppedAt = tMs;
    }
  }

  render(world: PracticeWorld, hand: HandState, tMs: number) {
    const since = (then: number, length: number) => Math.max(0, 1 - (tMs - then) / length);
    const slam = since(this.slammedAt, 260);
    const press = since(this.pressedAt, 420);
    const drop = since(this.droppedAt, 600);

    this.opacity += ((hand.visible ? 1 : 0) - this.opacity) * 0.15;
    if (hand.visible && this.opacity > 0.95) this.opacity = 1;
    const at = place(hand.x, hand.y);
    const onButton = Math.abs(at.x - this.buzzer.position.x);
    if (onButton < 2.6) at.y = Math.max(at.y, this.buzzer.position.y + 1.5 - onButton * 0.3); // rests on it, never inside it
    if (press > 0.35) at.lerp(new THREE.Vector3(this.buzzer.position.x, this.buzzer.position.y + 1.25, 0.6), Math.min(1, press * 1.6));
    this.glove.pose(at, hand.curl, this.opacity, slam);

    const over = Math.abs(hand.x - BUZZER.x) < BUZZER.halfWidth && hand.visible;
    const pulse = this.calm ? 0.5 : 0.5 + 0.5 * Math.sin(tMs / 260);
    this.cap.position.y = -0.3 - 0.5 * Math.sin(press * Math.PI * 0.5);
    this.cap.material.emissiveIntensity = this.buzzerLit ? 0.35 + 0.25 * pulse + press * 1.2 : 0.03 + press * 0.4;
    this.buzzerGlow.material.opacity = this.buzzerLit ? 0.35 + 0.2 * pulse + press * 0.6 : press * 0.3;
    this.halo.material.opacity = over ? 1 : 0.3;
    this.halo.scale.setScalar(1 + (1 - press) * press * 2.2);

    const carrying = [...world.blocks.values()].some((b) => b.held);
    this.slot.visible = this.slotGlow.visible = world.blocks.size > 0;
    this.slot.material.emissiveIntensity = (carrying ? 0.7 + 0.4 * pulse : 0.25) + drop;
    this.slotGlow.material.opacity = (carrying ? 0.4 : 0.12) + drop * 0.5;
    this.slot.scale.setScalar(1 + drop * 0.15);

    this.showBlocks(world, hand, tMs);
    this.backdrop.uniforms.time.value = this.calm ? 0 : tMs / 1000;
    this.backdrop.uniforms.flash.value = press;
    const shake = this.calm ? 0 : press * press * 0.09;
    this.camera.position.x = Math.sin(tMs * 0.09) * shake;
    this.camera.position.y = 0.6 + Math.cos(tMs * 0.11) * shake;
    this.renderer.render(this.scene, this.camera);
  }

  private showBlocks(world: PracticeWorld, hand: HandState, tMs: number) {
    for (const [id, mesh] of this.blocks) {
      if (world.blocks.has(id)) continue;
      this.scene.remove(mesh);
      mesh.material.dispose();
      this.blocks.delete(id);
    }
    const near = hand.visible && !hand.grabbing ? world.reachable(hand) : null;
    for (const [id, block] of world.blocks) {
      let mesh = this.blocks.get(id);
      const target = place(block.x, block.y);
      if (!mesh) {
        mesh = new THREE.Mesh(
          this.blockShape,
          new THREE.MeshStandardMaterial({ color: TEAL, emissive: TEAL, roughness: 0.35 }),
        );
        mesh.castShadow = true;
        mesh.position.copy(target).setZ(-0.8);
        mesh.scale.setScalar(0.01);
        this.scene.add(mesh);
        this.blocks.set(id, mesh);
      }
      const inSlot = !block.held && block.x === SLOT.x && block.y === SLOT.y;
      if (!block.held && !inSlot && !this.calm) target.y += Math.sin(tMs / 700 + target.x) * 0.12;
      target.z = block.held ? 0.1 : -0.8;
      if (block.held) target.y += 1.05; // sits on the fist, so both stay visible
      mesh.position.lerp(target, block.held ? 0.6 : 0.18);
      mesh.rotation.y += ((inSlot ? 0 : 0.5) - mesh.rotation.y) * 0.1;
      mesh.rotation.x += ((inSlot ? 0 : 0.35) - mesh.rotation.x) * 0.1;
      const size = id === near ? 1.14 : 1;
      mesh.scale.setScalar(mesh.scale.x + (size - mesh.scale.x) * 0.2);
      mesh.material.emissiveIntensity = id === near ? 0.45 : 0.12;
    }
  }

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
