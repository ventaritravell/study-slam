import * as THREE from 'three';
import { drawFlag, flagsReady } from './flags';
import { COLOURS, NIGHT, PAPER, answerSize, drawAnswer, poster } from './label';
import { COLUMN, DRUM, PX, PY, TILE, tileIn, tileTop } from './tiles';

export type Tile = { label: string; flag?: string; number: number; tone: 'plain' | 'chosen' | 'right' | 'wrong' | 'dim' };
/** What the big screen says. `time` is the share of the time left, or null when no clock is shown. */
export type BoardView = {
  kicker: string; title: string; detail: string; mood: 'ask' | 'good' | 'bad' | 'plain'; time: number | null; tiles: Tile[];
  /** A flag to ask about, shown beside the question. */
  flag?: string;
  /** Someone named in the title, to paint in their own colour. */
  star?: { name: string; colour: string };
};

/** The picture of the question goes around the front half of the round screen. Its size in dots, and how much of it is easy to read. */
const WIDE = 2400;
const HIGH = 443;
const ROOM = 1580;
/** The clock runs along the bottom edge, this far to each side. */
const CLOCK = 1;
const CLOCK_STEPS = 120;
const TEXT = '"Atkinson Hyperlegible Next Variable", system-ui, sans-serif';

/** The question on a round screen over the middle of the stage, and the answers in a column on the left. */
export class Board {
  readonly group = new THREE.Group();
  private drum = new THREE.Group();
  private front = picture(WIDE, HIGH);
  private column = panel(COLUMN, PX, PY);
  private left: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private rail: THREE.Mesh;
  private drawn = '';
  private grown = 0;
  private slid = 0;
  private count = 0;

  constructor() {
    const { r, h } = DRUM;
    const front = new THREE.CylinderGeometry(r, r, h, 96, 1, true, -Math.PI / 2, Math.PI);
    const uv = front.getAttribute('uv') as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) {
      // Letters get wider towards the sides, where the screen bends away, so they stay readable.
      const angle = (uv.getX(i) - 0.5) * Math.PI;
      uv.setX(i, 0.5 + 0.25 * Math.sin(angle) + angle / (2 * Math.PI));
    }
    const dark = new THREE.MeshBasicMaterial({ color: 0x08203a });
    const teal = new THREE.MeshBasicMaterial({ color: 0x43b3af });
    const ring = (radius: number, y: number, thick: number, paint: THREE.Material) => {
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, thick, 10, 120), paint);
      mesh.rotation.x = Math.PI / 2;
      mesh.position.y = y;
      return mesh;
    };
    const body = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.03, r - 0.03, h, 72), dark);
    this.drum.add(
      body, new THREE.Mesh(front, new THREE.MeshBasicMaterial({ map: this.front.map, toneMapped: false })),
      ring(r, h / 2, 0.12, teal), ring(r, -h / 2, 0.12, teal),
      ring(r * 0.62, -h / 2 - 0.02, 0.07, new THREE.MeshBasicMaterial({ color: 0xebd989 })),
    );
    for (const x of [-3, 3]) {
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 9), dark);
      cable.position.set(x, h / 2 + 4.5, 0);
      this.drum.add(cable);
    }
    const strip = (colour: number, out: number) => {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(r + out, r + out, 0.12, CLOCK_STEPS, 1, true, -CLOCK, CLOCK * 2), new THREE.MeshBasicMaterial({ color: colour, toneMapped: false }),
      );
      mesh.position.y = 0.32 - h / 2;
      return mesh;
    };
    this.rail = strip(0x1a4a78, 0.02);
    this.left = strip(0x43b3af, 0.04);
    this.drum.add(this.rail, this.left);
    this.group.add(this.drum, this.column.mesh);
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
    this.drum.position.set(0, DRUM.y + (1 - this.grown) * 5, DRUM.z); // comes down from the ceiling
    this.slid += ((this.count ? 1 : 0) - this.slid) * (calm ? 1 : 0.2);
    this.column.mesh.visible = this.slid > 0.02;
    this.column.mesh.position.x = COLUMN.x - (1 - this.slid) * 7;
    if (!view) return;
    this.rail.visible = this.left.visible = view.time !== null;
    const share = Math.max(0.001, view.time ?? 0);
    this.left.geometry.setDrawRange(0, Math.ceil(CLOCK_STEPS * share) * 6);
    this.left.material.color.setHex(share < 0.3 ? 0xebd989 : 0x43b3af);
    const { time: _, ...words } = view;
    const key = JSON.stringify(words) + flagsReady();
    if (key === this.drawn) return;
    this.drawn = key;
    this.paint(view);
    this.front.map.needsUpdate = true;
    if (view.tiles.length) this.column.map.needsUpdate = true; // the last ones are seen sliding out
  }

  private paint({ kicker, title, detail, mood, tiles, flag, star }: BoardView) {
    const c = this.front.pen;
    c.fillStyle = '#071d36';
    c.fillRect(0, 0, WIDE, HIGH);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#9fc3dc';
    const left = (WIDE - ROOM) / 2;
    const shown = flag !== undefined && drawFlag(c, flag, left + 170, 200, 330);
    const [middle, room] = shown ? [WIDE / 2 + 190, ROOM - 380] : [WIDE / 2, ROOM];
    fit(c, kicker, 38, 700, TEXT, room);
    c.fillText(kicker, middle, 48);
    // A bright name stands out only if the words around it do not shine too.
    c.fillStyle = star ? PAPER : mood === 'good' ? '#ebd989' : mood === 'bad' ? '#bcd3e6' : PAPER;
    const lines = wrap(c, star ? title.replace(star.name, whole(star.name)) : title, room, title.length > LONG ? 3 : 2, 104, title.length > LONG ? 236 : 210, title.length > LONG ? plain : poster);
    lines.rows.forEach((row, i) => {
      const y = 196 + (i - (lines.rows.length - 1) / 2) * lines.size * 1.12;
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
    fit(c, detail, 47, 650, TEXT, room);
    if (c.measureText(detail).width * (47 / parseFloat(c.font.split(' ')[1])) < room * 1.25) c.fillText(detail, middle, 342);
    else {
      const two = wrap(c, detail, room, 2, 42, 92, plain);
      two.rows.forEach((row, i) => c.fillText(row, middle, 326 + i * two.size * 1.08));
    }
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

function picture(wide: number, high: number) {
  const canvas = document.createElement('canvas');
  canvas.width = wide;
  canvas.height = high;
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return { map, pen: canvas.getContext('2d')! };
}

/** A flat picture to paint on. */
function panel(at: { x: number; y: number; w: number; h: number }, wide: number, high: number) {
  const { map, pen } = picture(wide, high);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(at.w, at.h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true }));
  mesh.position.set(at.x, at.y, 0);
  return { mesh, map, pen };
}

/** A name that is never broken over two lines. */
const whole = (name: string) => name.replaceAll(' ', '\u00a0');

function fit(c: CanvasRenderingContext2D, text: string, size: number, weight: number, family: string, room: number) {
  do c.font = `${weight} ${size}px ${family}`;
  while (c.measureText(text).width > room && (size -= 2) > 18);
}

/** A long question is easier to read in ordinary letters. */
const LONG = 80;
const plain = (c: CanvasRenderingContext2D, size: number) => (c.font = `750 ${size}px ${TEXT}`);

/** Breaks a title into evenly long lines, as large as fits. */
function wrap(c: CanvasRenderingContext2D, text: string, width: number, most: number, size: number, high: number, letters: (c: CanvasRenderingContext2D, size: number) => unknown = poster) {
  for (; ; size -= 4) {
    letters(c, size);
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
