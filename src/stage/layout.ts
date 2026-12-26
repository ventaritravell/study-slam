import type { HandState } from '../hands/types';

/** Everything here is 0..1 across the stage, y down, like HandState. */
export const BUZZER = { x: 0.5, y: 0.82, halfWidth: 0.16 };
export const SLOT = { x: 0.82, y: 0.5 };
export const GRAB_RADIUS = 0.13;
export const SLOT_RADIUS = 0.13;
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
  /** For each hand: the block it carries, and whether it was closed. */
  private hands = [0, 1].map(() => ({ carrying: null as string | null, wasGrabbing: false }));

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
    const events: StageEvent[] = [];
    const closing = hand.grabbing && !own.wasGrabbing;
    own.wasGrabbing = hand.grabbing;

    const id = own.carrying;
    const held = id === null ? undefined : this.blocks.get(id);
    if (id !== null && held) {
      if (hand.visible) this.carry(held, hand);
      if (hand.visible && hand.grabbing && !this.locked) return events;
      const slot = hand.visible && !this.locked ? this.slotAt(held) : null;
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
      if (near !== null) {
        own.carrying = near;
        const block = this.blocks.get(near)!;
        Object.assign(block, { held: true, slot: null });
        this.carry(block, hand);
        events.push({ type: 'grab', id: near });
      }
    }
    return events;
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

function nearest<T extends Spot>(spots: T[], to: Spot, within: number): T | null {
  let best: T | null = null;
  for (const spot of spots) {
    // Halfway between square and true shape: generous sideways, where reaching is harder.
    const d = Math.hypot((spot.x - to.x) * Math.sqrt(STAGE_ASPECT), spot.y - to.y);
    if (d < within) [best, within] = [spot, d];
  }
  return best;
}
