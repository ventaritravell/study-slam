import { BUZZER, colourPads } from './layout';

/** The desk of somebody else is a small copy of the player's own table: the red button in the middle, two colours on each side. */
export const DESK = { y: 1.98, z: 1.72, wide: 2.45, deep: 0.8, tilt: 0.42 };
const SCALE = 2.4; // from a place on the player's table to one on this desk

export const deskX = (x: number) => (x - BUZZER.x) * SCALE;
/** From left to right. 0 is the red button, 1 to 4 the coloured ones. */
export const buttonX = (hit: number) => (hit ? deskX(colourPads(4)[hit - 1].x) : 0);

/** Where a hand is above the desk: low over the button that the player's own hand is over, or raised beside the face. */
export function hover(x: number, y: number) {
  const up = 1 - Math.min(y, BUZZER.y) / BUZZER.y;
  const aside = x - BUZZER.x;
  return { x: deskX(x) + aside * up * 4.6, y: DESK.y + 0.55 + up * (0.45 + 2.6 * Math.abs(aside)), z: DESK.z - 0.1 - up * 0.35 };
}

const DOWN = 130;
const STAY = 340;
export const PRESS_MS = 640;
/** How far down a hand is, 0..1, this long after a press: quickly onto the button, there for a moment, and back. */
export function pressing(ms: number) {
  if (!(ms >= 0) || ms >= PRESS_MS) return 0;
  const soft = (k: number) => k * k * (3 - 2 * k);
  return ms < DOWN ? soft(ms / DOWN) : ms < STAY ? 1 : soft(1 - (ms - STAY) / (PRESS_MS - STAY));
}
/** How far the button itself is pushed in: only while the hand is on it. */
export const pushed = (press: number) => Math.min(1, Math.max(0, (press - 0.7) / 0.3));

type Seen = { visible: boolean; x: number; pose: unknown };
/** Which arm shows each of the player's hands, right one first. A mouse is one hand, and the nearer arm follows it. `was` is the arm it had. */
export function armFor(hands: readonly Seen[], was: number) {
  const seen = hands.filter((h) => h.visible);
  if (seen.length !== 1 || seen[0].pose) return null;
  const aside = seen[0].x - BUZZER.x;
  return Math.abs(aside) < 0.05 ? was : aside > 0 ? 0 : 1;
}
/** Which arm presses: the one that follows the mouse, or the nearest hand the camera sees. A colour is pressed by the arm on its side if no hand is seen. */
export function pressArm(hands: readonly Seen[], hit: number, was: number) {
  const mouse = armFor(hands, was);
  const own = hit ? (buttonX(hit) > 0 ? 0 : 1) : was;
  if (mouse !== null) return own;
  const away = hands.map((h) => (h.visible ? Math.abs(deskX(h.x) - buttonX(hit)) : Infinity));
  return away.every((d) => d === Infinity) ? own : away[1] < away[0] ? 1 : 0;
}
