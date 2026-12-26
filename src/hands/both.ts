import { GestureTracker, LOST_MS, palm, palmLength } from './gestures';
import type { Hand, HandFrame, HandState, Sign } from './types';

const SAME_HAND = 0.6; // palms closer than this, in hand lengths, are one hand seen twice
const TOO_SMALL = 0.45; // compared with the largest hand: probably somebody further away
const TOO_FAR = 6; // hand lengths a hand can jump between pictures and still be itself
const CROSSED_MS = 1000; // arms that seem crossed for longer than this were probably mixed up

type Seen = { hand: Hand; x: number; y: number; length: number };
type Place = { tracker: GestureTracker; last: Seen | null; seenAt: number };

/** Follows a player's two hands, each with its own gestures, and keeps them from being mixed up. */
export class BothHands {
  private places: Place[] = [0, 1].map(() => ({ tracker: new GestureTracker(), last: null, seenAt: -Infinity }));

  /** Which place is the left hand, once both have been in view. */
  private left: 0 | 1 | null = null;
  private crossedAt = Infinity;

  update({ t, aspect, hands }: HandFrame): HandState[] {
    const seen = this.sort(hands.map((hand) => ({ hand, ...palm(hand.image, aspect), length: palmLength(hand.image, aspect) })));
    const given = this.assign(seen, t);
    this.tellApart(given, t);
    return this.places.map((place, i) => {
      const mine = given[i];
      // A hand on its own remembers its side, and can still be corrected by what the camera sees.
      const side = !given[0] || !given[1] ? mine?.hand.side : i === this.left ? -Infinity : Infinity;
      if (mine) Object.assign(place, { last: mine, seenAt: t });
      return place.tracker.update({ t, aspect, hands: mine ? [{ ...mine.hand, side }] : [] });
    });
  }

  /** With two hands in view, the one on the left is the left hand. They may cross for a moment, and are still themselves. */
  private tellApart([a, b]: (Seen | undefined)[], t: number) {
    if (!a || !b) {
      // A hand that turns up alone may be either one, whoever had its place before.
      const lost = this.places.map(({ seenAt }) => t - seenAt >= LOST_MS);
      if ((a && lost[0]) || (b && lost[1])) this.left = null;
      this.crossedAt = Infinity;
      return;
    }
    const leftmost = a.x < b.x ? 0 : 1;
    if (leftmost === this.left) this.crossedAt = Infinity;
    else this.crossedAt = Math.min(this.crossedAt, t);
    if (this.left === null || t - this.crossedAt >= CROSSED_MS) this.left = leftmost;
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
