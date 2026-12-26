import { NO_HAND, type HandState } from '../hands/types';
import { STAGE_ASPECT, flightAt, launch, passes, swing, type Flight, type Moment } from './throwing';

/** Everything here is 0..1 across the stage, y down, like HandState. */
export const BUZZER = { x: 0.5, y: 0.82, halfWidth: 0.16 };
export const SLOT = { x: 0.82, y: 0.5 };
export const GRAB_RADIUS = 0.13;
export const SLOT_RADIUS = 0.13;
/** Hands this close can pass a block to each other. */
export const PASS_RADIUS = 0.4;
/** An open hand that is given a block has this many camera pictures to close, about 0.8 seconds. */
const CATCH_PICTURES = 24;
/** Longer when the hand that had it went out of sight: it may be hidden behind the other and still closed. */
const HIDDEN_PICTURES = 45;
/** A held block sits this far above the fist, so both can be seen. It drops where it is seen. */
export const HOLD_LIFT = 0.1;
export { STAGE_ASPECT };

/** A throw this close to a place or a hand lands there; the nearest one wins. */
const AIM = 0.42;
/** A place that is taken has to be hit better than a free one. */
const TAKEN = 0.15;

/** A button is pressed by pushing down on it: with the arm, or by bending the wrist, which lowers the knuckles. The push is
 * this deep, this quick, and more down than sideways, so a hand that only passes over or rests there presses nothing. */
const PUSH = 0.06;
const PUSH_MS = 350;
/** A hand near the edge of the picture vanishes on its way down. This much is enough then. */
const PUSH_LOST = 0.05;
/** The palm has to be about as low as the buttons. */
const PAD_NEAR = 0.5;
/** One push presses once. The next one begins when the hand has come up a little or been still. */
const PUSH_UP = 0.03;
const STILL = { move: 0.015, ms: 150 };
const BUZZER_REACH = 0.11;
/** A mouse that is lower than this is on the table. */
const CLICK_NEAR = 0.6;
/** New buttons do not listen to the swing that brought them up. */
const PAD_WAIT_MS = 400;

export type StageEvent =
  | { type: 'press'; t: number; pressedAt?: number }
  | { type: 'choose'; id: string }
  | { type: 'grab'; id: string }
  | { type: 'drop'; id: string; slot: string | null };

type Spot = { x: number; y: number };
/** `to` is a slot or a hand, or null for a throw that hits nothing. */
type Thrown = Flight & { to: { slot: Slot } | { hand: number } | null };
export type Block = Spot & { home: Spot; held: boolean; slot: string | null; flying: Thrown | null; look: Look };
export type Slot = Spot & { id: string };
/** A square button on the table. */
export type Pad = Spot & { id: string; number: number; chosen?: boolean };
/** Two on each side of the red one, in the order of the answers on the screen. */
const PAD_X = [0.115, 0.285, 0.715, 0.885];
export const colourPads = (n: number): Pad[] => PAD_X.slice(0, n).map((x, i) => ({ id: String(i + 1), number: i + 1, x, y: BUZZER.y }));
/** How a block is drawn. Without a label it is a plain cube. */
export type Look = { label?: string; number?: number; tone?: 'plain' | 'dim' | 'right' | 'wrong'; charge?: number };

/** What a hand can press, pick up and put down. Knows nothing about questions. */
export class World {
  readonly blocks = new Map<string, Block>();
  slots: Slot[] = [{ id: 'ring', ...SLOT }];
  /** Buttons to choose from, left and right of the buzzer, which then sends the choice. Set a new list for a new choice. */
  pads: Pad[] = [];
  /** When locked, blocks cannot be picked up. */
  locked = false;
  /** The hand that went out of sight while carrying a block that the other, open hand now keeps for it. */
  private hidden: number | null = null;
  /** For each hand: the block it carries, how long it may still be open while catching it, and how it was last seen and moved. */
  private hands = [0, 1].map(() => ({ carrying: null as string | null, catching: 0, last: NO_HAND, path: [] as Moment[],
    /** Closed, and has not picked anything up since. */
    empty: false,
    pads: [] as Pad[], padsFrom: 0,
    /** Its way since the last press, and the lowest it got if that push is not over yet. */
    dips: [] as Moment[], pushing: null as number | null,
  }));

  placeBlock(id: string, x: number, y: number, look: Look = {}) {
    this.removeBlock(id);
    this.blocks.set(id, { x, y, home: { x, y }, held: false, slot: null, flying: null, look });
  }

  removeBlock(id: string) {
    for (const h of this.hands) if (h.carrying === id) h.carrying = null;
    this.blocks.delete(id);
  }

  clear() {
    for (const id of [...this.blocks.keys()]) this.removeBlock(id);
  }

  /** The block in each place, in order. */
  inSlots(): (string | null)[] {
    return this.slots.map((s) => [...this.blocks].find(([, b]) => b.slot === s.id)?.[0] ?? null);
  }

  /** `which`: 0 or 1, for a player's two hands. `t` is when this was seen, in ms; without it nothing can be thrown. */
  update(hand: HandState, which = 0, t = NaN): StageEvent[] {
    const own = this.hands[which];
    const other = this.hands[1 - which];
    const events: StageEvent[] = [];
    const closing = hand.grabbing && !own.last.grabbing;
    if (closing || !hand.grabbing) own.empty = hand.grabbing;
    own.last = hand;
    if (!hand.visible && own.carrying === null) own.path = [];
    if (hand.visible && !Number.isNaN(t)) own.path = [...own.path.filter((m) => t - m.t < 600), { t, x: hand.x, y: hand.y }];

    const id = own.carrying;
    const held = id === null ? undefined : this.blocks.get(id);
    if (id !== null && held) {
      if (hand.visible) this.carry(held, hand);
      const caught = own.catching === 0; // a block that was never caught goes home, not back
      if (hand.grabbing) {
        own.catching = 0;
        this.hidden = null;
      } else if (own.catching > 0 && !hand.slam) own.catching--;
      const holding = hand.grabbing || own.catching > 0;
      if (hand.visible && holding && !this.locked) return events;
      own.catching = 0;
      const slot = hand.visible && !this.locked ? this.slotAt(held) : null;
      const near = other.last.visible && apart(hand, other.last) < PASS_RADIUS;
      if (!slot && caught && !this.locked && (hand.visible || !near) && this.throw(held, which, t)) return events;
      if (!slot && caught && !this.locked && other.last.visible && other.carrying === null && apart(hand, other.last) < PASS_RADIUS) {
        this.give(id, which, 1 - which);
        if (!hand.visible && !other.last.grabbing) {
          other.catching = HIDDEN_PICTURES;
          this.hidden = which;
        }
        return events;
      }
      this.hidden = null;
      own.carrying = null;
      return [...events, this.settle(id, slot)];
    }

    if (this.pads.length) {
      const at = this.comesDown(hand, own, closing, t);
      const pad = at && this.padUnder(at);
      if (pad) events.push({ type: 'choose', id: pad.id });
      else if (at && Math.abs(at.x - BUZZER.x) < BUZZER_REACH) events.push({ type: 'press', t });
    } else if (hand.slam && Math.abs(hand.slam.x - BUZZER.x) < BUZZER.halfWidth) {
      const { t, pressedAt } = hand.slam;
      events.push(pressedAt === undefined ? { type: 'press', t } : { type: 'press', t, pressedAt });
    }
    if (own.empty && hand.visible) {
      const near = this.reachable(hand);
      const free = near === null ? Infinity : apart(this.blocks.get(near)!, hand);
      const theirs = !closing || other.carrying === null ? null : this.blocks.get(other.carrying)!;
      if (theirs && !this.locked && (this.hidden === which || Math.min(apart(other.last, hand), apart(theirs, hand)) < Math.min(free, PASS_RADIUS))) {
        events.push({ type: 'grab', id: other.carrying! });
        this.give(other.carrying!, 1 - which, which);
        own.empty = false;
      } else if (near !== null) {
        own.carrying = near;
        own.empty = false;
        const block = this.blocks.get(near)!;
        Object.assign(block, { held: true, slot: null, flying: null });
        this.carry(block, hand);
        events.push({ type: 'grab', id: near });
      }
    }
    return events;
  }

  /** Where this hand presses the table right now, if it does. */
  private comesDown(hand: HandState, own: (typeof this.hands)[number], closing: boolean, t: number): { x: number } | null {
    if (own.pads !== this.pads) Object.assign(own, { pads: this.pads, padsFrom: t + PAD_WAIT_MS, dips: [], pushing: null });
    if (hand.clicks) return hand.slam ?? (closing && hand.y > CLICK_NEAR ? hand : null);
    if (t < own.padsFrom) return null;
    const y = hand.knuckles ?? hand.y;
    if (hand.visible) own.dips = [...own.dips.filter((m) => t - m.t < PUSH_MS), { t, x: hand.x, y }];
    if (own.pushing !== null && hand.visible) {
      own.pushing = Math.max(own.pushing, y);
      const lately = own.dips.filter((m) => t - m.t <= STILL.ms + 20);
      const still = t - own.dips[0].t >= STILL.ms && lately.every((m) => Math.abs(m.y - y) < STILL.move);
      if (own.pushing - y > PUSH_UP || still) Object.assign(own, { pushing: null, dips: own.dips.slice(-1) });
    }
    const pushed = own.pushing === null && (hand.slam !== null || (hand.y > PAD_NEAR && pushDown(own.dips, hand.visible ? PUSH : PUSH_LOST)));
    if (!hand.visible) Object.assign(own, { dips: [], pushing: null });
    else if (pushed) own.pushing = y;
    return pushed ? hand : null;
  }

  /** The coloured button a hand is over, however high. Only the red one, in the middle, lies between them. */
  padUnder({ x }: { x: number }): Pad | null {
    if (Math.abs(x - BUZZER.x) < BUZZER_REACH) return null;
    return this.pads.reduce<Pad | null>((best, pad) => (best && Math.abs(best.x - x) <= Math.abs(pad.x - x) ? best : pad), null);
  }

  /** Moves thrown blocks along. Call once per picture, after both hands. */
  fly(t: number): StageEvent[] {
    const events: StageEvent[] = [];
    for (const [id, block] of this.blocks) {
      const { flying } = block;
      if (!flying) continue;
      const to = flying.to;
      const hand = to && 'hand' in to ? this.hands[to.hand] : null;
      const aim = to && 'slot' in to ? to.slot : hand ? above(hand.last) : null;
      const ready = !hand || (hand.last.visible && hand.carrying === null);
      const gone = to && 'slot' in to && !this.slots.some((s) => s.id === to.slot.id);
      if (this.locked || gone) events.push(this.settle(id, null));
      else if (t < flying.t + flying.ms) Object.assign(block, flightAt(flying, t, ready ? aim : null));
      else if (hand && ready && to && 'hand' in to) {
        Object.assign(block, { held: true, flying: null });
        this.hold(id, to.hand);
      } else events.push(this.settle(id, to && 'slot' in to ? to.slot : null));
    }
    return events;
  }

  /** Lets a block fly if the hand was swinging when it opened. */
  private throw(block: Block, which: number, t: number) {
    const own = this.hands[which];
    const speed = swing(own.path, !own.last.visible);
    if (!speed || Number.isNaN(t)) return false;
    const other = this.hands[1 - which];
    const aims: { to: Thrown['to']; at: Spot; extra: number }[] = this.slots.map((slot) => ({
      to: { slot }, at: slot, extra: [...this.blocks.values()].some((b) => b.slot === slot.id) ? TAKEN : 0,
    }));
    if (other.last.visible && other.carrying === null) aims.push({ to: { hand: 1 - which }, at: above(other.last), extra: 0 });
    const best = aims
      .map((a) => ({ ...a, ...passes(block, speed, a.at) }))
      .map((a) => ({ ...a, miss: a.miss + a.extra }))
      .filter((a) => a.miss < AIM)
      .sort((a, b) => a.miss - b.miss)[0];
    Object.assign(block, { held: false, slot: null, flying: { ...launch(block, speed, t, best?.ms), to: best?.to ?? null } });
    own.carrying = null;
    own.path = [];
    this.hidden = null;
    return true;
  }

  /** Puts a block into a place, or back where it came from. */
  private settle(id: string, slot: Slot | null): StageEvent {
    const block = this.blocks.get(id)!;
    const before = slot && [...this.blocks.values()].find((b) => b.slot === slot.id);
    if (before) Object.assign(before, before.home, { slot: null });
    Object.assign(block, slot ? { x: slot.x, y: slot.y } : block.home, { held: false, slot: slot?.id ?? null, flying: null });
    return { type: 'drop', id, slot: slot?.id ?? null };
  }

  private give(id: string, from: number, to: number) {
    this.hidden = null;
    this.hands[from].carrying = null;
    this.hands[from].catching = 0;
    this.hold(id, to);
  }

  private hold(id: string, to: number) {
    this.hands[to].carrying = id;
    this.hands[to].catching = CATCH_PICTURES;
    this.carry(this.blocks.get(id)!, this.hands[to].last);
  }

  /** The nearest block close enough to pick up. */
  reachable(hand: Spot): string | null {
    if (this.locked) return null;
    return nearest([...this.blocks].filter(([, b]) => !b.held).map(([id, b]) => ({ id, x: b.x, y: b.y })), hand, GRAB_RADIUS)?.id ?? null;
  }

  private slotAt(at: Spot) {
    return nearest(this.slots, at, SLOT_RADIUS);
  }

  private carry(block: Block, hand: Spot) {
    Object.assign(block, above(hand));
  }
}

/** Where a hand holds a block. */
const above = ({ x, y }: Spot) => ({ x, y: y - HOLD_LIFT });

/** Halfway between square and true shape: generous sideways, where reaching is harder. */
const apart = (a: Spot, b: Spot) => Math.hypot((a.x - b.x) * Math.sqrt(STAGE_ASPECT), a.y - b.y);

function nearest<T extends Spot>(spots: T[], to: Spot, within: number): T | null {
  let best: T | null = null;
  for (const spot of spots) {
    const d = apart(spot, to);
    if (d < within) [best, within] = [spot, d];
  }
  return best;
}

/** Whether a way ends in a push down at least this deep. */
function pushDown(way: Moment[], deep: number) {
  const end = way.at(-1);
  return !!end && way.some((m) => end.y - m.y >= deep && Math.abs(end.x - m.x) * STAGE_ASPECT < end.y - m.y);
}
