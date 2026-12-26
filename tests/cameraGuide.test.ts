import { describe, expect, it } from 'vitest';
import { inPicture } from '../src/cameraGuide';
import { GestureTracker, palm } from '../src/hands/gestures';
import { BUZZER, World, colourPads } from '../src/stage/layout';
import type { Hand } from '../src/hands/types';
import { ASPECT, FRAME, fakeHand, frame } from './fakeHand';

const targets = [...colourPads(4).map((p) => [p.id, p] as const), ['red', BUZZER] as const];

const tipped = (hand: Hand, degrees: number): Hand => {
  const wrist = hand.image[0].y;
  return { ...hand, image: hand.image.map((p) => ({ ...p, y: wrist + (p.y - wrist) * Math.cos((degrees * Math.PI) / 180) })) };
};

describe('the see-through buttons on the camera picture', () => {
  it.each(targets)('a wrist that bends down over the drawn %s button presses that one in the game', (id, spot) => {
    const drawn = inPicture(spot);
    const probe = palm(fakeHand({ x: 0, y: 0 }).image, ASPECT);
    const hand = fakeHand({ x: drawn.x - probe.x / ASPECT, y: drawn.y - probe.y });
    const tracker = new GestureTracker();
    const world = new World();
    world.pads = colourPads(4);
    const pressed: string[] = [];
    const show = (h: typeof hand, t: number) => {
      const state = tracker.update(frame(t, h));
      for (const e of world.update(state, 0, t)) pressed.push(e.type === 'choose' ? e.id : 'red');
      return state;
    };
    let t = 0;
    let state;
    for (; t < 1500; t += FRAME) state = show(hand, t);
    expect(state!.x).toBeCloseTo(spot.x, 1);
    expect(state!.y).toBeCloseTo(spot.y, 1);
    expect(pressed).toEqual([]);
    // The wrist stays where it is and the hand tips forward by 50 degrees.
    for (let i = 1; i <= 20; i++, t += FRAME) show(tipped(hand, Math.min(1, i / 6) * 50), t);
    expect(pressed).toEqual([id]);
  });
  it('the drawn buttons fit in the picture and do not overlap', () => {
    const xs = targets.map(([, spot]) => inPicture(spot).x).sort((a, b) => a - b);
    expect(xs[0]).toBeGreaterThan(0.1);
    expect(xs[4]).toBeLessThan(0.9);
    for (let i = 1; i < 5; i++) expect(xs[i] - xs[i - 1]).toBeGreaterThan(0.09);
  });
});
