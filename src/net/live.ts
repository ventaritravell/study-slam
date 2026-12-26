import type { HandPose } from '../hands/pose';
import { NO_HAND, type HandState } from '../hands/types';
import type { Link } from './room';

/** What friends see of a player's table. No picture: only where the hands, buttons and blocks are. */
export type Live = {
  hands: HandState[];
  /** How many coloured buttons are up, and which one is lit, or 0. */
  pads: number;
  chosen: number;
  /** Where the blocks of a sorting question are, in the order of its answers. */
  blocks: { x: number; y: number }[];
  /** What was just pressed: 0 for the red button, 1 to 4 for the coloured ones. */
  hits: number[];
};

/** The same, as short lists of whole numbers. A hand out of sight is an empty list. */
export type Packet = { hands: number[][]; pads: [number, number]; blocks: [number, number][]; hits: number[] };

const PLACE = 1000;
const FINE = 100;
const PLAIN = 2 + 5;
const POSED = 2 + 1 + 4 + 16 + 9 + 4;
const MOST_HITS = 8;

const round = (n: number, by: number) => Math.round(n * by) || 0;

export function pack({ hands, pads, chosen, blocks, hits }: Live): Packet {
  return {
    hands: hands.map(({ visible, x, y, fingers, pose }) => {
      if (!visible) return [];
      const at = [round(x, PLACE), round(y, PLACE)];
      const held = pose ? [...pose.palm, ...pose.fingers.flat(), ...pose.thumb.flat(), ...pose.touch] : fingers;
      return [...at, ...(pose ? [pose.left ? 1 : 0] : []), ...held.map((n) => round(n, FINE))];
    }),
    pads: [pads, chosen],
    blocks: blocks.map(({ x, y }) => [round(x, PLACE), round(y, PLACE)]),
    hits,
  };
}

/** Another computer may send anything. Null unless it is a packet that can be drawn. */
export function tidyPacket(raw: unknown): Packet | null {
  const { hands, pads, blocks, hits } = Object(raw) as Record<keyof Packet, unknown>;
  const numbers = (list: unknown, most: number): list is number[] =>
    Array.isArray(list) && list.length <= most && list.every((n) => Number.isInteger(n) && Math.abs(n) <= 4 * PLACE);
  const lists = (all: unknown, most: number, sizes: number[]): all is number[][] =>
    Array.isArray(all) && all.length <= most && all.every((list) => numbers(list, POSED) && sizes.includes(list.length));
  if (!lists(hands, 2, [0, PLAIN, POSED]) || !lists(blocks, 6, [2]) || !lists([pads], 1, [2]) || !numbers(hits, MOST_HITS)) return null;
  const small = (n: number) => Math.min(4, Math.max(0, n));
  const [up, chosen] = pads as [number, number];
  return { hands, pads: [small(up), small(chosen)], blocks: blocks as [number, number][], hits: hits.map(small) };
}

export function unpack({ hands, pads: [pads, chosen], blocks, hits }: Packet): Live {
  return {
    pads, chosen, hits,
    blocks: blocks.map(([x, y]) => ({ x: x / PLACE, y: y / PLACE })),
    hands: [0, 1].map((i) => {
      const [x, y, ...rest] = hands[i] ?? [];
      if (x === undefined) return NO_HAND;
      const at = { ...NO_HAND, visible: true, x: x / PLACE, y: y / PLACE };
      if (rest.length === 5) return { ...at, fingers: rest.map((n) => n / FINE) };
      const [left, ...held] = rest;
      const next = held.map((n) => n / FINE);
      const take = (n: number) => next.splice(0, n);
      const palm = take(4);
      const length = Math.hypot(...palm);
      const pose: HandPose = {
        left: left === 1,
        palm: (length > 0.1 ? palm.map((n) => n / length) : [0, 0, 0, 1]) as HandPose['palm'],
        fingers: [0, 1, 2, 3].map(() => take(4)),
        thumb: [0, 1, 2].map(() => take(3)) as HandPose['thumb'],
        touch: take(4),
      };
      return { ...at, pose };
    }),
  };
}

/** Holds the newest look of each table until the line may take it. Older looks are dropped, but never a press. */
export class Outbox {
  private waiting = new Map<string, Packet>();
  private sent = new Map<string, string>();
  private sentAt = -Infinity;

  put(id: string, packet: Packet) {
    const hits = [...(this.waiting.get(id)?.hits ?? []), ...packet.hits].slice(-MOST_HITS);
    this.waiting.set(id, { ...packet, hits });
  }

  /** `send` is called for each table that looks different from what was sent last. */
  flush(t: number, link: Link, send: (id: string, packet: Packet) => void) {
    if (!this.waiting.size || t - this.sentAt < (link.liveEveryMs ?? 80) || link.busy?.()) return;
    for (const [id, packet] of this.waiting) {
      const look = JSON.stringify({ ...packet, hits: [] });
      if (look === this.sent.get(id) && !packet.hits.length) continue;
      this.sent.set(id, look);
      this.sentAt = t;
      send(id, packet);
    }
    this.waiting.clear();
  }
}
