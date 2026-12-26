import type { HandState } from '../hands/types';

/** Everything here is 0..1 across the stage, y down, like HandState. */
export const BUZZER = { x: 0.5, y: 0.82, halfWidth: 0.16 };
export const SLOT = { x: 0.82, y: 0.5, radius: 0.12 };
export const GRAB_RADIUS = 0.13;
/** The stage is wider than it is tall, so sideways distances count for more. */
export const STAGE_ASPECT = 16 / 9;

export type StageEvent =
  | { type: 'press'; t: number }
  | { type: 'grab'; id: string }
  | { type: 'drop'; id: string; inSlot: boolean };

export type Block = { x: number; y: number; home: { x: number; y: number }; held: boolean };

/** The rules of the practice stage: what a hand can press, pick up and put down. */
export class PracticeWorld {
  readonly blocks = new Map<string, Block>();
  private carrying: string | null = null;
  private wasGrabbing = false;

  placeBlock(id: string, x: number, y: number) {
    this.removeBlock(id);
    this.blocks.set(id, { x, y, home: { x, y }, held: false });
  }

  removeBlock(id: string) {
    if (this.carrying === id) this.carrying = null;
    this.blocks.delete(id);
  }

  update(hand: HandState): StageEvent[] {
    const events: StageEvent[] = [];
    const closing = hand.grabbing && !this.wasGrabbing;
    this.wasGrabbing = hand.grabbing;

    const held = this.carrying === null ? undefined : this.blocks.get(this.carrying);
    if (held && this.carrying !== null) {
      if (hand.visible && hand.grabbing) {
        held.x = hand.x;
        held.y = hand.y;
      } else {
        const inSlot = hand.visible && distance(hand, SLOT) < SLOT.radius;
        Object.assign(held, inSlot ? { x: SLOT.x, y: SLOT.y } : held.home, { held: false });
        events.push({ type: 'drop', id: this.carrying, inSlot });
        this.carrying = null;
      }
      return events;
    }

    if (hand.slam && Math.abs(hand.slam.x - BUZZER.x) < BUZZER.halfWidth) {
      events.push({ type: 'press', t: hand.slam.t });
    }
    if (closing && hand.visible) {
      const id = this.reachable(hand);
      if (id !== null) {
        this.carrying = id;
        Object.assign(this.blocks.get(id)!, { held: true, x: hand.x, y: hand.y });
        events.push({ type: 'grab', id });
      }
    }
    return events;
  }

  /** The nearest block close enough to pick up. */
  reachable(hand: { x: number; y: number }): string | null {
    let best: string | null = null;
    let bestDistance = GRAB_RADIUS;
    for (const [id, block] of this.blocks) {
      const d = distance(hand, block);
      if (d < bestDistance) [best, bestDistance] = [id, d];
    }
    return best;
  }
}

function distance(a: { x: number; y: number }, b: { x: number; y: number }) {
  // Halfway between square and true shape: generous sideways, where reaching is harder.
  return Math.hypot((a.x - b.x) * Math.sqrt(STAGE_ASPECT), a.y - b.y);
}
