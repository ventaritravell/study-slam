import { NO_HAND, type HandState } from '../hands/types';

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
/** The stage is wider than it is tall, so sideways distances count for more. */
export const STAGE_ASPECT = 16 / 9;

export type StageEvent =
  | { type: 'press'; t: number; pressedAt?: number }
  | { type: 'grab'; id: string }
  | { type: 'drop'; id: string; slot: string | null };

type Spot = { x: number; y: number };
export type Block = Spot & { home: Spot; held: boolean; slot: string | null; look: Look };
export type Slot = Spot & { id: string };
/** How a block is drawn. Without a label it is a plain cube. */
export type Look = { label?: string; number?: number; tone?: 'plain' | 'dim' | 'right' | 'wrong'; charge?: number };

/** What a hand can press, pick up and put down. Knows nothing about questions. */
export class World {
  readonly blocks = new Map<string, Block>();
  slots: Slot[] = [{ id: 'ring', ...SLOT }];
  /** When locked, blocks cannot be picked up. */
  locked = false;
  /** For each hand: the block it carries, how long it may still be open while catching it, and how it was last seen. */
  /** The hand that went out of sight while carrying a block that the other, open hand now keeps for it. */
  private hidden: number | null = null;
  private hands = [0, 1].map(() => ({ carrying: null as string | null, catching: 0, last: NO_HAND }));

  placeBlock(id: string, x: number, y: number, look: Look = {}) {
    this.removeBlock(id);
    this.blocks.set(id, { x, y, home: { x, y }, held: false, slot: null, look });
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

  /** `which`: 0 or 1, for a player's two hands. */
  update(hand: HandState, which = 0): StageEvent[] {
    const own = this.hands[which];
    const other = this.hands[1 - which];
    const events: StageEvent[] = [];
    const closing = hand.grabbing && !own.last.grabbing;
    own.last = hand;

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
      if (!slot && caught && !this.locked && other.last.visible && other.carrying === null && apart(hand, other.last) < PASS_RADIUS) {
        this.give(id, which, 1 - which);
        if (!hand.visible && !other.last.grabbing) {
          other.catching = HIDDEN_PICTURES;
          this.hidden = which;
        }
        return events;
      }
      this.hidden = null;
      const before = slot && [...this.blocks.values()].find((b) => b.slot === slot.id);
      if (before) Object.assign(before, before.home, { slot: null });
      Object.assign(held, slot ? { x: slot.x, y: slot.y } : held.home, { held: false, slot: slot?.id ?? null });
      own.carrying = null;
      events.push({ type: 'drop', id, slot: slot?.id ?? null });
      return events;
    }

    if (hand.slam && Math.abs(hand.slam.x - BUZZER.x) < BUZZER.halfWidth) {
      const { t, pressedAt } = hand.slam;
      events.push(pressedAt === undefined ? { type: 'press', t } : { type: 'press', t, pressedAt });
    }
    if (closing && hand.visible) {
      const near = this.reachable(hand);
      const free = near === null ? Infinity : apart(this.blocks.get(near)!, hand);
      const theirs = other.carrying === null ? null : this.blocks.get(other.carrying)!;
      if (theirs && !this.locked && (this.hidden === which || Math.min(apart(other.last, hand), apart(theirs, hand)) < Math.min(free, PASS_RADIUS))) {
        events.push({ type: 'grab', id: other.carrying! });
        this.give(other.carrying!, 1 - which, which);
      } else if (near !== null) {
        own.carrying = near;
        const block = this.blocks.get(near)!;
        Object.assign(block, { held: true, slot: null });
        this.carry(block, hand);
        events.push({ type: 'grab', id: near });
      }
    }
    return events;
  }

  private give(id: string, from: number, to: number) {
    this.hidden = null;
    this.hands[from].carrying = null;
    this.hands[from].catching = 0;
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
    block.x = hand.x;
    block.y = hand.y - HOLD_LIFT;
  }
}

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
