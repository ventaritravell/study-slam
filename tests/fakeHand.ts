import type { Hand, HandFrame, Point } from '../src/hands/types';

export const ASPECT = 4 / 3;
export const FRAME = 1000 / 30;

/** A hand made of 21 points. `size` is wrist to middle knuckle, as a share of picture height. */
export function fakeHand(o: { x?: number; y?: number; size?: number; curl?: number; fingers?: number[]; thumb?: 'out' | 'in' | 'up' } = {}): Hand {
  const { x = 0.5, y = 0.5, size = 0.12, curl = 0, fingers = [curl, curl, curl, curl], thumb = curl > 0.6 ? 'in' : 'out' } = o;
  const shape = (scale: number, ox: number, oy: number, aspect: number): Point[] => {
    const pts: Point[] = [];
    const put = (dx: number, dy: number) => pts.push({ x: ox + (dx * scale) / aspect, y: oy + dy * scale, z: 0 });
    put(0, 0.5);
    for (let i = 1; i <= 4; i++) {
      if (thumb === 'out') put(-0.3 - i * 0.12, 0.4 - i * 0.2);
      else if (thumb === 'in') put(-0.35 + i * 0.09, 0.4 - i * 0.18);
      else put(-0.45 - i * 0.02, 0.4 - i * 0.42);
    }
    for (let f = 0; f < 4; f++) {
      const dx = -0.3 + f * 0.2;
      const tip = 1.95 - 1.2 * fingers[f];
      for (let j = 0; j < 4; j++) put(dx, 0.5 - (1 + ((tip - 1) * j) / 3));
    }
    return pts;
  };
  return { image: shape(size, x, y, ASPECT), world: shape(0.09, 0, 0, 1) };
}

export const frame = (t: number, ...hands: Hand[]): HandFrame => ({ t, aspect: ASPECT, hands });
