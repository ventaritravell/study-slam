/** Where the question and its answers are on the stage, in its 3D units: the question on top, the answers below it on the left. */
export const BAR = { x: 0, y: 4.35, w: 16.4, h: 2 };
export const COLUMN = { x: -6.3, y: 0.55, w: 3.8, h: 5.3 };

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
