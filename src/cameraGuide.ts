import type { HandState } from './hands/types';
import { REACH } from './hands/gestures';
import { COLOURS } from './stage/label';
import { BUZZER, type World } from './stage/layout';

type Spot = { x: number; y: number };

/** Where a place on the stage is in the camera picture, 0..1. The game only uses the middle of the picture. */
export const inPicture = ({ x, y }: Spot): Spot => ({
  x: REACH.x0 + x * (REACH.x1 - REACH.x0),
  y: REACH.y0 + y * (REACH.y1 - REACH.y0),
});

type Show = { red: boolean; redLit: boolean; found?: ReadonlySet<string>; practice: boolean };

/** See-through buttons drawn over the camera picture, so players see where to put their hands. */
export class CameraGuide {
  private made = new Map<string, HTMLElement>();

  constructor(private readonly box: HTMLElement) {}

  render(world: World, hands: HandState[], { red, redLit, found, practice }: Show) {
    const used = new Set<string>();
    const put = (id: string, kind: string, at: Spot, text = '', colour = '') => {
      used.add(id);
      let el = this.made.get(id);
      if (!el) {
        el = document.createElement('i');
        this.made.set(id, el);
        this.box.append(el);
      }
      const { x, y } = inPicture(at);
      if (el.className !== kind) el.className = kind;
      if (el.textContent !== text) el.textContent = text;
      el.style.left = `${x * 100}%`;
      el.style.top = `${y * 100}%`;
      if (colour) el.style.setProperty('--colour', colour);
    };
    const over = hands.filter((hand) => hand.visible).map((hand) => world.padUnder(hand)?.id);
    for (const pad of world.pads) {
      const done = found?.has(pad.id);
      put(`pad${pad.id}`, `pad${pad.chosen ? ' lit' : ''}${over.includes(pad.id) ? ' over' : ''}`, pad, done ? '✓' : String(pad.number), COLOURS[pad.number - 1]);
    }
    if (red) put('red', `red${redLit ? ' lit' : ''}`, BUZZER);
    if (practice) {
      if (world.blocks.size) for (const slot of world.slots) put(`slot${slot.id}`, 'ring', slot);
      for (const [id, block] of world.blocks) put(`block${id}`, `block${block.held ? ' lit' : ''}`, block);
    }
    hands.forEach((hand, i) => hand.visible && put(`hand${i}`, 'palm', hand));
    for (const [id, el] of this.made) el.hidden = !used.has(id);
  }
}
