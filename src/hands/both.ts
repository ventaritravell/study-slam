import { STAGE_ASPECT } from '../stage/layout';
import { GestureTracker, LOST_MS, palm, palmLength } from './gestures';
import type { Hand, HandFrame, HandState, Sign } from './types';

const SAME_HAND = 0.6; // palms closer than this, in hand lengths, are one hand seen twice
const TOO_SMALL = 0.45; // compared with the largest hand: probably somebody further away
const TOO_FAR = 6; // hand lengths a hand can jump between pictures and still be itself
const SURE = 0.8; // how certain the camera must be about left and right to be believed at once
/** Palms this many hand lengths apart are together; the second number is where they start to come together. */
const TOGETHER = [1.6, 3];
const EASE = 0.25; // share of the way the pull moves with each picture, so that no hand jumps
/** Length of a palm in the game, as a share of the stage's height. */
const DRAWN_PALM = 0.14;
const LIKELY = 0.5; // and on average over the last pictures

type Seen = { hand: Hand; x: number; y: number; length: number };
type Place = { tracker: GestureTracker; last: Seen | null; seenAt: number };

/** Follows a player's two hands, each with its own gestures, and keeps them from being mixed up. */
export class BothHands {
  private places: Place[] = [0, 1].map(() => ({ tracker: new GestureTracker(), last: null, seenAt: -Infinity }));

  /** Which place is the left hand, once both have been in view. */
  private left: 0 | 1 | null = null;
  /** What the last pictures say together: above 0 the first place is the left hand, below 0 the second. */
  private lean = 0;

  /** How far each hand is moved from where it would be on its own. */
  private shifts = [0, 1].map(() => ({ x: 0, y: 0 }));

  update({ t, aspect, hands }: HandFrame): HandState[] {
    const seen = this.sort(hands.map((hand) => ({ hand, ...palm(hand.image, aspect), length: palmLength(hand.image, aspect) })));
    const given = this.assign(seen, t);
    this.tellApart(given, t);
    const states = this.places.map((place, i) => {
      const mine = given[i];
      // A hand on its own remembers its side, and can still be corrected by what the camera sees.
      const side = !given[0] || !given[1] ? mine?.hand.side : i === this.left ? -Infinity : Infinity;
      if (mine) Object.assign(place, { last: mine, seenAt: t });
      return place.tracker.update({ t, aspect, hands: mine ? [{ ...mine.hand, side }] : [] });
    });
    return this.bringTogether(states, given);
  }

  /**
   * Hands travel further in the game than in front of the camera, so that nobody has to reach out of the picture.
   * That would keep two hands that touch apart, so the nearer they are, the more they move as they really do.
   */
  private bringTogether(states: HandState[], given: (Seen | undefined)[]): HandState[] {
    const pull = this.pull(states, given);
    return states.map((hand, i) => {
      const shift = this.shifts[i];
      const way = i ? -1 : 1;
      if (!hand.visible) Object.assign(shift, { x: 0, y: 0 });
      else {
        shift.x += (way * pull.x - shift.x) * EASE;
        shift.y += (way * pull.y - shift.y) * EASE;
      }
      return { ...hand, x: hand.x + shift.x, y: hand.y + shift.y };
    });
  }

  /** How far the first hand should move towards the second, and the second towards the first. */
  private pull([a, b]: HandState[], given: (Seen | undefined)[]) {
    if (!a.visible || !b.visible) return { x: 0, y: 0 };
    // While one is hidden behind the other, they stay as near as they were.
    const [p, q] = [given[0] ?? this.places[0].last!, given[1] ?? this.places[1].last!];
    const length = (p.length + q.length) / 2;
    const [dx, dy] = [(q.x - p.x) / length, (q.y - p.y) / length];
    const [near, far] = TOGETHER;
    const share = Math.min(1, Math.max(0, (far - Math.hypot(dx, dy)) / (far - near)));
    const real = { x: (dx * DRAWN_PALM) / STAGE_ASPECT, y: dy * DRAWN_PALM };
    const gap = { x: b.x - a.x, y: b.y - a.y };
    // Only ever nearer: small hands far from the camera already move less in the game.
    if (Math.hypot(real.x * STAGE_ASPECT, real.y) >= Math.hypot(gap.x * STAGE_ASPECT, gap.y)) return { x: 0, y: 0 };
    return { x: ((gap.x - real.x) / 2) * share, y: ((gap.y - real.y) / 2) * share };
  }

  /** With two hands in view, one is the left and one the right. If the camera cannot say which, the one on the left is the left. */
  private tellApart([a, b]: (Seen | undefined)[], t: number) {
    if (!a || !b) {
      // A hand that turns up alone may be either one, whoever had its place before.
      const lost = this.places.map(({ seenAt }) => t - seenAt >= LOST_MS);
      if ((a && lost[0]) || (b && lost[1])) [this.left, this.lean] = [null, 0];
      return;
    }
    const [sideA, sideB] = [a.hand.side ?? 0, b.hand.side ?? 0];
    this.lean += ((sideB - sideA) / 2 - this.lean) * 0.15;
    if (sideA * sideB < 0 && Math.min(Math.abs(sideA), Math.abs(sideB)) >= SURE) this.left = sideA < 0 ? 0 : 1;
    else if (Math.abs(this.lean) > LIKELY) this.left = this.lean > 0 ? 0 : 1;
    else this.left ??= a.x < b.x ? 0 : 1;
  }

  /** Largest first, without doubles or far-away people, two at most. */
  private sort(seen: Seen[]) {
    const kept: Seen[] = [];
    for (const s of seen.sort((a, b) => b.length - a.length)) {
      const twice = kept.some((k) => distance(k, s) < SAME_HAND);
      if (!twice && s.length >= TOO_SMALL * (kept[0]?.length ?? 0)) kept.push(s);
    }
    return kept.slice(0, 2);
  }

  /** Gives each hand to the place where it was last, trying both ways round. */
  private assign([a, b]: Seen[], t: number): (Seen | undefined)[] {
    if (!a) return [];
    const cost = (i: number, s?: Seen) => {
      if (!s) return 0;
      const { last, seenAt } = this.places[i];
      // A free place costs more than staying close, and less than an impossible jump.
      return last && t - seenAt < LOST_MS ? distance(last, s) : TOO_FAR;
    };
    const straight = cost(0, a) + cost(1, b);
    const crossed = cost(0, b) + cost(1, a);
    return straight <= crossed ? [a, b] : [b, a];
  }
}

const distance = (from: Seen, to: Seen) => Math.hypot(from.x - to.x, from.y - to.y) / from.length;

/** The sign a player is making with either hand. Two hands showing different things say nothing. */
export function clearestSign(hands: HandState[]): Sign | null {
  const signs = hands.filter((h) => h.visible && !h.grabbing && h.sign).map((h) => h.sign!);
  if (signs.some((s) => s.name !== signs[0].name)) return null;
  return signs.sort((a, b) => b.ms - a.ms)[0] ?? null;
}
