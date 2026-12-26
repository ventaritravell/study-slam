/** On the stage, in its 3D units: the round screen with the question, which hangs over the middle of the players, and the answers on the left. */
export const DRUM = { y: 4.15, z: -5.8, r: 6, h: 2.7 };
export const COLUMN = { x: -6.3, y: 1.9, w: 3.8, h: 5.3 };

/** The picture of the answers, in dots, and where each of them is on it. */
export const PX = 760;
export const PY = 1060;
const GAP = 26;
export const TILE = { w: PX, h: (PY - GAP * 3) / 4 };

/** The top of answer `i`. */
export const tileTop = (i: number) => i * (TILE.h + GAP);

/** The number of the answer at a point of the column (0..1, y down), or 0. */
export function tileIn(x: number, y: number, count: number) {
  if (x < 0 || x > 1) return 0;
  for (let i = 0; i < count; i++) if (y * PY >= tileTop(i) && y * PY <= tileTop(i) + TILE.h) return i + 1;
  return 0;
}
