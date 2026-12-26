import type { Point, Sign, SignName } from './types';

const WRIST = 0;
const KNUCKLES = [5, 9, 13, 17];
const OPEN = 0.4; // less closed than this is a raised finger
const FOLDED = 0.5; // more closed than this is a folded one; between the two we do not guess
const FORGIVE_MS = 120; // a sign may flicker this long without starting over

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** How closed each finger is, 0 straight to 1 folded: thumb, index, middle, ring, little. */
export function fingerCurls(world: Point[]): number[] {
  const d = (i: number, j: number) =>
    Math.hypot(world[i].x - world[j].x, world[i].y - world[j].y, world[i].z - world[j].z);
  // Fingertips come back towards the wrist when a finger folds.
  const four = KNUCKLES.map((k) => clamp((1.85 - d(k + 3, WRIST) / d(k, WRIST)) / 0.95));
  // The thumb folds sideways instead, over the palm towards the little finger.
  const thumb = clamp((1.65 - d(4, 17) / d(5, 17)) / 0.6);
  return [thumb, ...four];
}

export function readSign(image: Point[], curls: number[], handLength: number): SignName | null {
  const [thumb, ...four] = curls;
  const raised = four.map((c) => (c < OPEN ? true : c > FOLDED ? false : null));
  if (raised.includes(null)) return null;
  const pattern = raised.map((up) => (up ? '1' : '0')).join('');
  if (pattern === '1000') return 'one';
  if (pattern === '1100') return 'two';
  if (pattern === '1110') return 'three';
  if (pattern === '1111') return thumb > FOLDED ? 'four' : null; // with the thumb out it is an open hand, for pointing
  if (pattern === '0000') {
    const highest = Math.min(...image.filter((_, i) => i > 4).map((p) => p.y));
    return image[4].y < highest - 0.25 * handLength ? 'thumbsUp' : null;
  }
  return null;
}

/** Counts how long the same sign is held. */
export class SignHolder {
  private name: SignName | null = null;
  private since = 0;
  private seenAt = 0;

  update(seen: SignName | null, t: number): Sign | null {
    if (seen === this.name) this.seenAt = t;
    else if (t - this.seenAt > FORGIVE_MS || this.name === null) {
      this.name = seen;
      this.since = this.seenAt = t;
    }
    return this.name && { name: this.name, ms: t - this.since };
  }

  reset() {
    this.name = null;
  }
}
