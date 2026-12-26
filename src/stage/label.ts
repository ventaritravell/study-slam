import * as THREE from 'three';

const made = new Map<string, THREE.CanvasTexture>();
const MOST = 80;
const NIGHT = '#04101f';
const PAPER = '#fffbe8';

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
  const font = (size: number) => (c.font = `400 ${size}px "Bowlby One", Impact, sans-serif`);
  const fraction = text.match(/^(\d+)\/(\d+)$/);
  if (fraction) {
    font(112);
    c.fillText(fraction[1], 280, 80);
    c.fillText(fraction[2], 280, 214);
    const width = Math.max(c.measureText(fraction[1]).width, c.measureText(fraction[2]).width) + 24;
    c.fillRect(280 - width / 2, 135, width, 13);
  } else {
    let size = 150;
    do font((size -= 6));
    while (c.measureText(text).width > 400);
    c.fillText(text, 280, 148);
  }
  if (number !== undefined) {
    c.globalAlpha = 0.9;
    c.beginPath();
    c.arc(58, 60, 36, 0, Math.PI * 2);
    c.fill();
    c.globalAlpha = 1;
    c.fillStyle = dark ? '#ebd989' : '#1c5f6e';
    font(46);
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
