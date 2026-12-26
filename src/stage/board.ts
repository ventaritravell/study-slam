import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { drawFlag, flagsReady } from './flags';
import { COLOURS, NIGHT, PAPER, answerSize, drawAnswer, poster } from './label';
import { PX, PY, TILE, tileIn, tileLeft } from './tiles';

export type Tile = { label: string; flag?: string; number: number; tone: 'plain' | 'chosen' | 'right' | 'wrong' | 'dim' };
/** What the big screen says. `time` is the share of the time left, or null when no clock is shown. */
export type BoardView = {
  kicker: string; title: string; detail: string; mood: 'ask' | 'good' | 'bad' | 'plain'; time: number | null; tiles: Tile[];
  /** A flag to ask about, shown beside the question. */
  flag?: string;
  /** Someone named in the title, to paint in their own colour. */
  star?: { name: string; colour: string };
};

const WIDE = 11.4;
const HIGH = 5.7;
const TEXT = '"Atkinson Hyperlegible Next Variable", system-ui, sans-serif';

/** The big screen behind the table, with the question and its answers. */
export class Board {
  readonly group = new THREE.Group();
  private canvas = document.createElement('canvas');
  private texture: THREE.CanvasTexture;
  private bar: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private rail: THREE.Mesh;
  private drawn = '';
  private grown = 0;
  private face: THREE.Mesh;
  private count = 0;

  constructor() {
    this.canvas.width = PX;
    this.canvas.height = PY;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 8;
    const edge = new THREE.Mesh(
      new RoundedBoxGeometry(WIDE + 0.4, HIGH + 0.4, 0.3, 4, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x43b3af, emissive: 0x43b3af, emissiveIntensity: 0.35, roughness: 0.4 }),
    );
    edge.position.z = -0.2;
    const face = this.face = new THREE.Mesh(
      new THREE.PlaneGeometry(WIDE, HIGH), new THREE.MeshBasicMaterial({ map: this.texture, toneMapped: false }),
    );
    const strip = (colour: number) =>
      new THREE.Mesh(new THREE.PlaneGeometry(1, 0.13), new THREE.MeshBasicMaterial({ color: colour, toneMapped: false }));
    this.rail = strip(0x1a4a78);
    this.bar = strip(0x43b3af);
    this.rail.position.set(0, HIGH / 2 - 2.95, 0.01);
    this.bar.position.set(0, HIGH / 2 - 2.95, 0.02);
    this.rail.scale.x = 5;
    this.group.add(edge, face, this.rail, this.bar);
    this.group.position.set(0, 2.95, -2.2);
    this.group.traverse((part) => (part.renderOrder = -2));
    this.group.visible = false;
  }

  /** The number of the answer this ray meets, or 0. */
  tileOn(ray: THREE.Raycaster) {
    const uv = this.group.visible ? ray.intersectObject(this.face)[0]?.uv : undefined;
    return uv ? tileIn(uv.x, 1 - uv.y, this.count) : 0;
  }

  show(view: BoardView | null, calm: boolean) {
    this.count = view?.tiles.length ?? 0;
    this.grown += ((view ? 1 : 0) - this.grown) * (calm ? 1 : 0.16);
    this.group.visible = this.grown > 0.03;
    this.group.scale.set(1, Math.max(0.03, this.grown), 1); // switches on like an old television
    if (!view) return;
    this.rail.visible = this.bar.visible = view.time !== null;
    const left = Math.max(0.001, view.time ?? 0);
    this.bar.scale.x = 5 * left;
    this.bar.position.x = -2.5 * (1 - left);
    this.bar.material.color.setHex(left < 0.3 ? 0xebd989 : 0x43b3af);
    const { time: _, ...words } = view;
    const key = JSON.stringify(words) + flagsReady();
    if (key === this.drawn) return;
    this.drawn = key;
    this.paint(view);
    this.texture.needsUpdate = true;
  }

  private paint({ kicker, title, detail, mood, tiles, flag, star }: BoardView) {
    const c = this.canvas.getContext('2d')!;
    c.fillStyle = '#071d36';
    c.fillRect(0, 0, PX, PY);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#9fc3dc';
    const shown = flag !== undefined && drawFlag(c, flag, 236, 206, 360);
    const [middle, room] = shown ? [(PX + 416) / 2, PX - 416 - 80] : [PX / 2, PX - 80];
    fit(c, kicker, 40, 700, TEXT, room);
    c.fillText(kicker, middle, 48);
    // A bright name stands out only if the words around it do not shine too.
    c.fillStyle = star ? PAPER : mood === 'good' ? '#ebd989' : mood === 'bad' ? '#bcd3e6' : PAPER;
    const lines = wrap(c, star ? title.replace(star.name, whole(star.name)) : title, room - 40, 2, 82);
    lines.rows.forEach((row, i) => {
      const y = 184 + (i - (lines.rows.length - 1) / 2) * lines.size * 1.12;
      c.fillText(row, middle, y);
      const at = star ? row.indexOf(whole(star.name)) : -1;
      if (at < 0) return;
      const from = middle - c.measureText(row).width / 2 + c.measureText(row.slice(0, at)).width;
      c.save();
      c.textAlign = 'left';
      c.fillStyle = star!.colour;
      c.fillText(whole(star!.name), from, y);
      c.restore();
    });
    c.fillStyle = PAPER;
    fit(c, detail, 46, 650, TEXT, room);
    c.fillText(detail, middle, 334);
    // Answers side by side are equally large, so none looks more important.
    const letters = Math.min(...tiles.map((tile) => answerSize(c, tile.label, TILE.w - 48)));
    tiles.forEach((tile, i) => this.tile(c, tile, tileLeft(i, tiles.length), TILE.y, TILE.w, TILE.h, letters));
  }

  private tile(c: CanvasRenderingContext2D, { label, flag, number, tone }: Tile, x: number, y: number, w: number, h: number, letters: number) {
    const colour = COLOURS[(number - 1) % COLOURS.length];
    c.save();
    c.globalAlpha = tone === 'dim' ? 0.28 : tone === 'wrong' ? 0.5 : 1;
    c.fillStyle = colour;
    c.beginPath();
    c.roundRect(x, y, w, h, 34);
    c.fill();
    c.globalAlpha = tone === 'dim' ? 0.5 : 1;
    if (tone === 'right' || tone === 'chosen') {
      c.strokeStyle = PAPER;
      c.lineWidth = 14;
      c.stroke();
    }
    c.fillStyle = NIGHT;
    if (!flag || !drawFlag(c, flag, x + w / 2, y + h / 2 + 20, w - 96)) drawAnswer(c, label, x + w / 2, y + h / 2 + 14, w - 48, letters);
    poster(c, 40);
    c.fillText(tone === 'right' ? '✓' : tone === 'wrong' ? '✗' : String(number), x + 42, y + 44);
    c.restore();
  }
}

/** A name that is never broken over two lines. */
const whole = (name: string) => name.replaceAll(' ', '\u00a0');

function fit(c: CanvasRenderingContext2D, text: string, size: number, weight: number, family: string, room: number) {
  do c.font = `${weight} ${size}px ${family}`;
  while (c.measureText(text).width > room && (size -= 2) > 18);
}

/** Breaks a title into evenly long lines, as large as fits. */
function wrap(c: CanvasRenderingContext2D, text: string, width: number, most: number, size: number) {
  for (; ; size -= 4) {
    poster(c, size);
    const total = c.measureText(text).width;
    const count = Math.ceil(total / width);
    if (count > most && size > 32) continue;
    const rows: string[] = [];
    let row = '';
    for (const word of text.split(' ')) {
      const longer = row ? `${row} ${word}` : word;
      const full = rows.length < count - 1 && row && c.measureText(longer).width > Math.min(width, (total / count) * 1.12);
      if (full) rows.push(row);
      row = full ? word : longer;
    }
    rows.push(row);
    if (size <= 32 || rows.every((r) => c.measureText(r).width <= width)) return { rows, size };
  }
}
