/** The big screen's picture, in dots, and where the answers are on it. */
export const PX = 1536;
export const PY = 768;
const GAP = 28;
export const TILE = { y: 446, w: (PX - 80 - GAP * 3) / 4, h: PY - 446 - 40 };

/** The left side of answer `i` when there are `count`. */
export const tileLeft = (i: number, count: number) => (PX - count * TILE.w - (count - 1) * GAP) / 2 + i * (TILE.w + GAP);

/** The number of the answer at a point of the screen (0..1, y down), or 0. */
export function tileIn(x: number, y: number, count: number) {
  if (y * PY < TILE.y || y * PY > TILE.y + TILE.h) return 0;
  for (let i = 0; i < count; i++) if (x * PX >= tileLeft(i, count) && x * PX <= tileLeft(i, count) + TILE.w) return i + 1;
  return 0;
}
