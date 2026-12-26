import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { drawFlag, flagsReady } from './flags';
import { COLOURS, NIGHT, PAPER, answerSize, drawAnswer, poster } from './label';
import { BAR, COLUMN, PX, PY, TILE, tileIn, tileTop } from './tiles';

export type Tile = { label: string; flag?: string; number: number; tone: 'plain' | 'chosen' | 'right' | 'wrong' | 'dim' };
/** What the big screen says. `time` is the share of the time left, or null when no clock is shown. */
export type BoardView = {
  kicker: string; title: string; detail: string; mood: 'ask' | 'good' | 'bad' | 'plain'; time: number | null; tiles: Tile[];
  /** A flag to ask about, shown beside the question. */
  flag?: string;
  /** Someone named in the title, to paint in their own colour. */
  star?: { name: string; colour: string };
};

/** The question bar, in dots. */
const DOTS = 150;
const WIDE = BAR.w * DOTS;
const HIGH = BAR.h * DOTS;
const CLOCK = BAR.w - 0.7;
const TEXT = '"Atkinson Hyperlegible Next Variable", system-ui, sans-serif';

/** The question on top of the stage, and the answers in a column on the left. */
export class Board {
  readonly group = new THREE.Group();
  private bar = panel(BAR, WIDE, HIGH);
  private column = panel(COLUMN, PX, PY);
  private left: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private rail: THREE.Mesh;
  private drawn = '';
  private grown = 0;
  private slid = 0;
  private count = 0;

  constructor() {
    const edge = new THREE.Mesh(
      new RoundedBoxGeometry(BAR.w + 0.24, BAR.h + 0.24, 0.3, 4, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x43b3af, emissive: 0x43b3af, emissiveIntensity: 0.35, roughness: 0.4 }),
    );
    edge.position.z = -0.2;
    const strip = (colour: number) =>
      new THREE.Mesh(new THREE.PlaneGeometry(1, 0.11), new THREE.MeshBasicMaterial({ color: colour, toneMapped: false }));
    this.rail = strip(0x1a4a78);
    this.left = strip(0x43b3af);
    this.rail.position.set(0, 0.16 - BAR.h / 2, 0.01);
    this.left.position.set(0, 0.16 - BAR.h / 2, 0.02);
    this.rail.scale.x = CLOCK;
    this.bar.mesh.add(edge, this.rail, this.left);
    this.group.add(this.bar.mesh, this.column.mesh);
    this.group.traverse((part) => (part.renderOrder = -2));
    this.group.visible = false;
  }

  /** The number of the answer this ray meets, or 0. */
  tileOn(ray: THREE.Raycaster) {
    const uv = this.group.visible && this.count ? ray.intersectObject(this.column.mesh, false)[0]?.uv : undefined;
    return uv ? tileIn(uv.x, 1 - uv.y, this.count) : 0;
  }

  show(view: BoardView | null, calm: boolean) {
    this.count = view?.tiles.length ?? 0;
    this.grown += ((view ? 1 : 0) - this.grown) * (calm ? 1 : 0.16);
    this.group.visible = this.grown > 0.03;
    this.bar.mesh.scale.y = Math.max(0.03, this.grown); // switches on like an old television
    this.slid += ((this.count ? 1 : 0) - this.slid) * (calm ? 1 : 0.2);
    this.column.mesh.visible = this.slid > 0.02;
    this.column.mesh.position.x = COLUMN.x - (1 - this.slid) * 7;
    if (!view) return;
    this.rail.visible = this.left.visible = view.time !== null;
    const share = Math.max(0.001, view.time ?? 0);
    this.left.scale.x = CLOCK * share;
    this.left.position.x = (-CLOCK / 2) * (1 - share);
    this.left.material.color.setHex(share < 0.3 ? 0xebd989 : 0x43b3af);
    const { time: _, ...words } = view;
    const key = JSON.stringify(words) + flagsReady();
    if (key === this.drawn) return;
    this.drawn = key;
    this.paint(view);
    this.bar.map.needsUpdate = true;
    if (view.tiles.length) this.column.map.needsUpdate = true; // the last ones are seen sliding out
  }

  private paint({ kicker, title, detail, mood, tiles, flag, star }: BoardView) {
    const c = this.bar.pen;
    c.fillStyle = '#071d36';
    c.fillRect(0, 0, WIDE, HIGH);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#9fc3dc';
    const shown = flag !== undefined && drawFlag(c, flag, 210, HIGH / 2 - 14, 312);
    const [middle, room] = shown ? [(WIDE + 400) / 2, WIDE - 400 - 80] : [WIDE / 2, WIDE - 100];
    fit(c, kicker, 34, 700, TEXT, room);
    c.fillText(kicker, middle, 30);
    // A bright name stands out only if the words around it do not shine too.
    c.fillStyle = star ? PAPER : mood === 'good' ? '#ebd989' : mood === 'bad' ? '#bcd3e6' : PAPER;
    const lines = wrap(c, star ? title.replace(star.name, whole(star.name)) : title, room - 40, 2, 92, 160);
    lines.rows.forEach((row, i) => {
      const y = 140 + (i - (lines.rows.length - 1) / 2) * lines.size * 1.12;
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
    fit(c, detail, 42, 650, TEXT, room);
    c.fillText(detail, middle, 246);
    if (!tiles.length) return;
    const d = this.column.pen;
    d.clearRect(0, 0, PX, PY);
    d.textAlign = 'center';
    d.textBaseline = 'middle';
    // Answers side by side are equally large, so none looks more important.
    const letters = Math.min(...tiles.map((tile) => answerSize(d, tile.label, TILE.w - 170)), 104);
    tiles.forEach((tile, i) => this.tile(d, tile, 7, tileTop(i) + 7, TILE.w - 14, TILE.h - 14, letters));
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
    if (!flag || !drawFlag(c, flag, x + w / 2 + 24, y + h / 2, (h - 26) / 0.75)) {
      c.save();
      if (label.includes('/')) {
        // A fraction is higher than a word.
        c.translate(x + w / 2, y + h / 2);
        c.scale(0.8, 0.8);
        drawAnswer(c, label, 0, 0, w, letters);
      } else drawAnswer(c, label, x + w / 2 + 24, y + h / 2 + 6, w - 160, letters);
      c.restore();
    }
    poster(c, 60);
    c.fillText(tone === 'right' ? '✓' : tone === 'wrong' ? '✗' : String(number), x + 56, y + h / 2 + 5);
    c.restore();
  }
}

/** A flat picture to paint on. */
function panel(at: { x: number; y: number; w: number; h: number }, wide: number, high: number) {
  const canvas = document.createElement('canvas');
  canvas.width = wide;
  canvas.height = high;
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(at.w, at.h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true }));
  mesh.position.set(at.x, at.y, 0);
  return { mesh, map, pen: canvas.getContext('2d')! };
}

/** A name that is never broken over two lines. */
const whole = (name: string) => name.replaceAll(' ', '\u00a0');

function fit(c: CanvasRenderingContext2D, text: string, size: number, weight: number, family: string, room: number) {
  do c.font = `${weight} ${size}px ${family}`;
  while (c.measureText(text).width > room && (size -= 2) > 18);
}

/** Breaks a title into evenly long lines, as large as fits. */
function wrap(c: CanvasRenderingContext2D, text: string, width: number, most: number, size: number, high: number) {
  for (; ; size -= 4) {
    poster(c, size);
    const total = c.measureText(text).width;
    const count = Math.ceil(total / width);
    if ((count > most || count * size * 1.12 > high) && size > 32) continue;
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
