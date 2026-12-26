import * as THREE from 'three';

const made = new Map<string, THREE.CanvasTexture>();
const MOST = 80;
export const NIGHT = '#04101f';
export const PAPER = '#fffbe8';
/** One for each answer, on the screen and on its button. */
export const COLOURS = ['#43b3af', '#ebd989', '#f27d5f', '#b9a0f4'];

/** Loads the poster font, so the first labels are not drawn in a plain one. */
export const fontReady = () => document.fonts.load('400 100px "Bowlby One"', '0123456789/%€.,').catch(() => []);

/** An answer painted for the front of a block. Fractions are stacked, as in a maths book. */
export function labelTexture(text: string, number: number | undefined, dark: boolean) {
  const key = `${text}|${number ?? ''}|${dark}`;
  let texture = made.get(key);
  if (texture) return texture;
  const canvas = document.createElement('canvas');
  canvas.width = 560;
  canvas.height = 280;
  const c = canvas.getContext('2d')!;
  c.fillStyle = dark ? NIGHT : PAPER;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  drawAnswer(c, text, 280, 148, 400);
  if (number !== undefined) {
    c.globalAlpha = 0.9;
    c.beginPath();
    c.arc(58, 60, 36, 0, Math.PI * 2);
    c.fill();
    c.globalAlpha = 1;
    c.fillStyle = dark ? '#ebd989' : '#1c5f6e';
    poster(c, 46);
    c.fillText(String(number), 58, 63);
  }
  texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  made.set(key, texture);
  if (made.size > MOST) {
    // Forget the oldest. If a block still shows it, the graphics card simply loads it again.
    const [oldest, old] = made.entries().next().value!;
    old.dispose();
    made.delete(oldest);
  }
  return texture;
}

export const poster = (c: CanvasRenderingContext2D, size: number) => (c.font = `400 ${size}px "Bowlby One", Impact, sans-serif`);

/** Writes an answer around a point. Fractions are stacked, as in a maths book. */
export function drawAnswer(c: CanvasRenderingContext2D, text: string, x: number, y: number, most: number, largest = 150) {
  const fraction = text.match(/^(\d+)\/(\d+)$/);
  if (fraction) {
    poster(c, 112);
    c.fillText(fraction[1], x, y - 68);
    c.fillText(fraction[2], x, y + 66);
    const width = Math.max(c.measureText(fraction[1]).width, c.measureText(fraction[2]).width) + 24;
    c.fillRect(x - width / 2, y - 13, width, 13);
    return;
  }
  const rows = rowsOf(text);
  const size = Math.min(largest, answerSize(c, text, most));
  poster(c, size);
  rows.forEach((row, i) => c.fillText(row, x, y + (i - (rows.length - 1) / 2) * size * 1.08));
}

/** Words go under each other, in lines about as long, when that makes them larger. */
function rowsOf(text: string) {
  if (text.length <= 8 || !text.includes(' ')) return [text];
  const count = text.length > 26 ? 3 : 2;
  const rows: string[] = [];
  let rest = text;
  for (let left = count; left > 1 && rest.includes(' '); left--) {
    const ideal = rest.length / left;
    const spaces = [...rest.matchAll(/ /g)].map((m) => m.index);
    const at = spaces.reduce((best, i) => (Math.abs(i - ideal) <= Math.abs(best - ideal) ? i : best));
    rows.push(rest.slice(0, at));
    rest = rest.slice(at + 1);
  }
  return [...rows, rest];
}

/** The largest letters that fit. */
export function answerSize(c: CanvasRenderingContext2D, text: string, most: number) {
  const rows = rowsOf(text);
  let size = rows.length > 2 ? 74 : rows.length > 1 ? 110 : 150;
  do poster(c, (size -= 6));
  while (rows.some((row) => c.measureText(row).width > most) && size > 24);
  return size;
}
