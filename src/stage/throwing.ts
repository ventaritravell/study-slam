/** How thrown blocks move. Places are 0..1 across the stage, y down; times are in ms. */

/** The stage is wider than it is tall, so sideways distances count for more. */
export const STAGE_ASPECT = 16 / 9;

const FAST = 1.2; // stage heights per second; a hand that opens while slower than this just lets go
const TOP_SPEED = 3.2;
const RECENT_MS = 280; // a hand slows down while it opens, so the swing just before counts
const MEASURE_MS = 60; // measured over at least this long, so shaking does not count
const GRAVITY = 2.4; // stage heights per second, each second
const REACH_MS = [220, 850]; // a throw arrives within this time
const MISS_MS = 1300; // one that hits nothing falls and bounces this long
const FLOOR = 0.86;
const CEILING = 0.06;
const BOUNCE = 0.5;

type Spot = { x: number; y: number };
type Speed = Spot; // in stage widths and heights per second
export type Moment = Spot & { t: number };
export type Flight = { from: Spot; speed: Speed; t: number; ms: number };

/** How fast a hand swung just before it was last seen, or null if that is no throw. It is the last swing that counts,
 * at its quickest: before it, the arm may have gone back just as fast.
 * A hand that blurs out of sight is reported standing still for a while first; `lost` leaves that out. */
export function swing(path: Moment[], lost = false): Speed | null {
  let last = path.length - 1;
  while (lost && last > 0 && path[last].x === path[last - 1].x && path[last].y === path[last - 1].y) last--;
  const end = path[last];
  if (!end) return null;
  const recent = path.slice(0, last + 1).filter((m) => end.t - m.t <= RECENT_MS);
  let best: Speed | null = null;
  let most = FAST;
  for (let i = recent.length - 1; i >= 0; i--) {
    const from = recent[i];
    const to = recent.slice(i + 1).find((m) => m.t - from.t >= MEASURE_MS);
    if (!to) continue;
    const s = (to.t - from.t) / 1000;
    const v = { x: (to.x - from.x) / s, y: (to.y - from.y) / s };
    const fast = pace(v);
    if (best && (fast < most || !alike(v, best))) break;
    if (fast > most) [most, best] = [fast, v];
  }
  if (!best) return null;
  const slower = Math.min(1, TOP_SPEED / most);
  return { x: best.x * slower, y: best.y * slower };
}

const pace = (v: Speed) => Math.hypot(v.x * STAGE_ASPECT, v.y);
/** Whether two movements go the same way, give or take 60 degrees. */
const alike = (a: Speed, b: Speed) => a.x * b.x * STAGE_ASPECT ** 2 + a.y * b.y > 0.5 * pace(a) * pace(b);

const free = (from: Spot, speed: Speed, ms: number): Spot => {
  const s = ms / 1000;
  return { x: from.x + speed.x * s, y: from.y + speed.y * s + (GRAVITY * s * s) / 2 };
};

/** How closely a throw would pass by a place, in stage heights, and when. */
export function passes(from: Spot, speed: Speed, at: Spot) {
  let best = { miss: Infinity, ms: REACH_MS[0] };
  for (let ms = REACH_MS[0]; ms <= REACH_MS[1]; ms += 15) {
    const p = free(from, speed, ms);
    const miss = Math.hypot((p.x - at.x) * STAGE_ASPECT, p.y - at.y);
    if (miss < best.miss) best = { miss, ms };
  }
  return best;
}

export const launch = ({ x, y }: Spot, speed: Speed, t: number, ms = MISS_MS): Flight => ({ from: { x, y }, speed, t, ms });

/** Where a thrown block is. With something to land on it is steered there bit by bit; otherwise it bounces about. */
export function flightAt({ from, speed, t, ms }: Flight, now: number, to: Spot | null): Spot {
  const gone = Math.max(0, now - t);
  if (to) {
    const share = Math.min(1, gone / ms);
    const [p, end] = [free(from, speed, gone), free(from, speed, ms)];
    return inside(p.x + (to.x - end.x) * share, p.y + (to.y - end.y) * share);
  }
  let [x, y, vx, vy] = [from.x, from.y, speed.x, speed.y];
  const step = 1 / 120;
  for (let s = 0; s < gone / 1000; s += step) {
    vy += GRAVITY * step;
    x += vx * step;
    y += vy * step;
    if (y > FLOOR && vy > 0) [y, vy, vx] = [FLOOR, -vy * BOUNCE, vx * 0.7];
    if (y < CEILING && vy < 0) vy *= -BOUNCE;
    if ((x < 0.04 && vx < 0) || (x > 0.96 && vx > 0)) vx *= -BOUNCE;
  }
  return inside(x, y);
}

const inside = (x: number, y: number): Spot => ({ x: Math.min(1, Math.max(0, x)), y: Math.max(CEILING, y) });
