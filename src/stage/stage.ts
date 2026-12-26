import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { HandState } from '../hands/types';
import type { Character } from '../character';
import type { Live } from '../net/live';
import { Board, type BoardView } from './board';
import { labelTexture } from './label';
import { Contestant, type Mood, type Person } from './contestant';
import { thinFur } from './fur';
import { FurPace } from './furPace';
import { Studio } from './studio';
import { Buzzer, H, TEAL, W, floor, frameShape, glow, place } from './furniture';
import { BUZZER, type Look, type StageEvent, type World } from './layout';
import { Pads } from './pads';
import { RealHand } from './realHand';

const SAND = 0xebd989;
const TONES = {
  plain: new THREE.Color(TEAL),
  dim: new THREE.Color(0x2a7f8c),
  right: new THREE.Color(SAND),
  wrong: new THREE.Color(0x23466b),
};

/** Where the players stand, in the studio's units: around the middle, under the round screen. */
const CIRCLE = { x: 3.5, z: -0.9, deep: 2.6 };

type Solid = THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
type Label = THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;

export class Stage {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  private hands = [new RealHand(1), new RealHand(-1)];
  private buzzer = new Buzzer();
  private slots = new Map<string, { mesh: Solid; glow: THREE.Sprite }>();
  private blocks = new Map<string, { mesh: Solid; label: Label | null }>();
  private cube = new RoundedBoxGeometry(1.6, 1.6, 1.6, 5, 0.24);
  private slab = new RoundedBoxGeometry(2.9, 1.5, 0.55, 5, 0.22);
  private labelShape = new THREE.PlaneGeometry(2.8, 1.4);
  private ring = new THREE.TorusGeometry(1.25, 0.14, 16, 64);
  private frame = frameShape();
  private backdrop: THREE.ShaderMaterial;
  private slammedAt = [-Infinity, -Infinity];
  private pressedAt = -Infinity;
  private droppedAt = -Infinity;
  private calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private screen = new Board();
  private pads = new Pads();
  private people = new Map<string, Contestant>();
  private studio = new Studio();
  private portrait = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
  /** Where the people stand: behind their desks in a match, or beside the page's text before it. */
  cast: 'match' | 'aside' | 'dressing' = 'aside';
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
    wall.position.z = -15;
    wall.renderOrder = -3;
    this.scene.add(wall);

    this.scene.add(this.studio.group, ...floor(), this.buzzer.group);
    this.renderer.setClearColor(0x0c3a55);

    const key = new THREE.SpotLight(0xfff1cf, 420, 40, 0.62, 0.6);
    key.position.set(-5, 9, 11);
    key.target.position.set(0, -1.5, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.bias = -0.0008;
    const side = new THREE.PointLight(TEAL, 160, 30);
    side.position.set(9, 3, 4);
    // On the faces of the players, from under the round screen.
    const warm = new THREE.PointLight(0xfff1dc, 38, 14, 1.6);
    warm.position.set(0, 2.3, -2.6);
    this.scene.add(key, key.target, side, warm, new THREE.HemisphereLight(0x8fc7e8, 0x0a1f3a, 1.1));

    this.scene.add(this.screen.group, this.pads.group);
    this.scene.add(...this.hands.map((h) => h.group));
    new ResizeObserver(() => this.resize()).observe(canvas);
    this.resize();
  }

  /** Dresses both hands. */
  wear(character: Character) {
    for (const hand of this.hands) hand.wear(character);
  }

  /** Puts these people on the stage, from left to right. Those who are there already stay as they are. */
  invite(people: Person[]) {
    const keep = new Map<string, Contestant>();
    for (const person of people) {
      const key = JSON.stringify(person);
      const known = this.people.get(key);
      this.people.delete(key);
      keep.set(key, known ?? this.enter(person));
    }
    for (const gone of this.people.values()) {
      this.studio.floor.remove(gone.group);
      gone.dispose();
    }
    this.people = keep;
  }

  private enter(person: Person) {
    const made = new Contestant(person);
    made.group.visible = false; // until it has a place
    this.studio.floor.add(made.group);
    return made;
  }

  private find = (id: string) => [...this.people.values()].find((p) => p.person.id === id);

  /** What somebody's hands and buttons do now. */
  did(id: string, live: Live, tMs: number) {
    this.find(id)?.see(live, tMs);
  }

  /** How somebody feels, and which other they look at. */
  feel(id: string, mood: Mood, lookingAt: string | null) {
    const person = this.find(id);
    if (!person) return;
    const other = lookingAt === null || lookingAt === id ? undefined : this.find(lookingAt);
    person.mood = mood;
    person.gaze += ((other ? Math.sign(other.group.position.x - person.group.position.x) : 0) - person.gaze) * 0.1;
  }

  /** Whose eyes we look through. In a match their place in the circle is ours, in front, so they are not drawn. */
  me = '';

  private showPeople(tMs: number) {
    const people = [...this.people.values()];
    const n = people.length;
    const mine = people.findIndex((p) => p.person.id === this.me);
    people.forEach((person, i) => {
      const { group } = person;
      const to = new THREE.Vector3();
      let turn = 0;
      let size = 1;
      if (this.cast === 'match') {
        // Evenly around the middle, everybody in the same order whoever is looking. Alone, you see yourself across the circle.
        const around = n === 1 ? Math.PI : (((i - mine + n) % n) / n) * Math.PI * 2;
        to.set(-Math.sin(around) * CIRCLE.x, 0, CIRCLE.z + Math.cos(around) * CIRCLE.deep);
        turn = Math.sin(around) * 0.55; // towards the middle, but their faces can still be seen
      } else {
        const dressing = this.cast === 'dressing';
        to.set((dressing ? -3.3 : 4.2) + (i - (n - 1) / 2) * Math.min(2.6, 7.4 / n), 0, Math.abs(i - (n - 1) / 2) * 0.35);
        size = dressing ? 1.3 : 1.1;
        turn = -to.x * 0.035;
      }
      const fresh = group.userData.cast !== this.cast;
      group.userData.cast = this.cast;
      if (fresh) group.position.copy(to);
      else group.position.lerp(to, 0.12);
      group.rotation.y = turn;
      group.scale.setScalar(size);
      group.visible = this.cast !== 'match' || i !== mine || n === 1;
      person.crowded = n > 1;
      person.render(tMs, this.calm, this.cast === 'match');
    });
  }

  private pace = new FurPace();

  /** Draws somebody's face in this part of the page, over the stage. Call it after `render`. */
  renderFace(id: string, part: Element) {
    const person = this.find(id);
    const [box, all] = [part.getBoundingClientRect(), this.canvas.getBoundingClientRect()];
    if (!person || box.width < 2 || box.height < 2) return;
    const at = [box.left - all.left, all.bottom - box.bottom, box.width, box.height] as const;
    const face = person.head.getWorldPosition(new THREE.Vector3());
    this.portrait.aspect = box.width / box.height;
    this.portrait.position.copy(face).add(new THREE.Vector3(0.5, 0.15, 6.2).applyAxisAngle(new THREE.Vector3(0, 1, 0), person.group.rotation.y));
    this.portrait.lookAt(face.setY(face.y + 0.06));
    this.portrait.updateProjectionMatrix();
    const { renderer, scene } = this;
    // Only this person: no stage, no table, and nobody else.
    const others = scene.children.filter((part) => part !== this.studio.group && !(part as THREE.Light).isLight);
    const hidden = [...others, ...this.studio.group.children.filter((part) => part !== this.studio.floor), ...this.studio.floor.children.filter((part) => part !== person.group)].filter((part) => part.visible);
    for (const part of hidden) part.visible = false;
    renderer.shadowMap.autoUpdate = false;
    person.posing(true);
    const there = person.group.visible;
    person.group.visible = true;
    renderer.setScissorTest(true);
    renderer.setScissor(...at);
    renderer.setViewport(...at);
    renderer.render(scene, this.portrait);
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, all.width, all.height);
    renderer.shadowMap.autoUpdate = true;
    for (const part of hidden) part.visible = true;
    person.posing(false);
    person.group.visible = there;
  }

  /** Where the answers begin on the page and how large things are there, for what the page shows around it. */
  private measure() {
    const at = (x: number, y: number) => {
      const v = new THREE.Vector3(x, y, 0).project(this.camera);
      return { x: ((v.x + 1) / 2) * this.canvas.clientWidth, y: ((1 - v.y) / 2) * this.canvas.clientHeight };
    };
    const [corner, unit] = [at(-8.2, 4.55), at(1, 0).x - at(0, 0).x];
    const { style } = document.documentElement;
    style.setProperty('--under', `${corner.y}px`);
    style.setProperty('--edge', `${corner.x}px`);
    style.setProperty('--unit', `${unit}px`);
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
    this.pace.seen(tMs);
    thinFur(this.pace.share);
    const since = (then: number, length: number) => Math.max(0, 1 - (tMs - then) / length);
    const press = since(this.pressedAt, 420);
    const drop = since(this.droppedAt, 600);

    const buzzer = this.buzzer.group.position;
    const dressing = this.show === 'dressing';
    hands.forEach((hand, i) => {
      const at = dressing ? place(0.05 + hand.x * 0.5, 0.2 + hand.y * 0.45) : place(hand.x, hand.y);
      const slam = since(this.slammedAt[i], 260);
      const onButton = Math.abs(at.x - buzzer.x);
      if (this.buzzerUp && onButton < 2.6) at.y = Math.max(at.y, buzzer.y + 1.4 - onButton * 0.3); // rests on it, never inside it
      if (world.pads.length && onButton >= 2) at.y = Math.max(at.y, place(0, world.pads[0].y).y + 0.75);
      if (press > 0.35 && slam > 0) at.lerp(new THREE.Vector3(buzzer.x, buzzer.y + 1.15, 0.4), Math.min(1, press * 1.6));
      // Nearer to the player than the blocks, along the line of sight, so it stays over what it points at.
      at.lerp(this.camera.position, 0.06);
      this.hands[i].draw(hand, at, slam, { normal: 1, small: 0.74, dressing: 1.45 }[this.show]);
    });

    const over = hands.some((hand) => Math.abs(hand.x - BUZZER.x) < BUZZER.halfWidth && hand.visible);
    const pulse = this.calm ? 0.5 : 0.5 + 0.5 * Math.sin(tMs / 260);
    this.buzzer.render({ up: this.buzzerUp, lit: this.buzzerLit, over, pulse, press });

    this.showPeople(tMs);
    this.studio.render(tMs, this.calm);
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
    this.measure();
  }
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
