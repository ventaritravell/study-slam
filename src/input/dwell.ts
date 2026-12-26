/** How long to hold a hand over a button to press it. */
export const DWELL_MS = 800;
/** A hand may wobble off the button for this long and carry on. */
const WOBBLE_MS = 200;

/** Presses things by pointing at them and holding still, for hands that have no mouse button. */
export class Dwell<T> {
  target: T | null = null;
  private held = 0;
  private seenAt = 0;
  private lastAt = 0;
  private done = false;

  get progress() {
    return this.done ? 0 : Math.min(1, this.held / DWELL_MS);
  }

  /** Call for every hand picture. Returns the target once, when it has been held long enough. */
  update(target: T | null, t: number): T | null {
    const passed = Math.min(t - this.lastAt, 100); // a frozen camera is not a steady hand
    this.lastAt = t;
    if (target === null) {
      if (t - this.seenAt > WOBBLE_MS) this.target = null;
      return null;
    }
    this.seenAt = t;
    if (target !== this.target) {
      this.target = target;
      this.held = 0;
      this.done = false;
      return null;
    }
    this.held += passed;
    if (this.done || this.held < DWELL_MS) return null;
    this.done = true;
    return target;
  }
}
