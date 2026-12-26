import { describe, expect, it } from 'vitest';
import { inPicture } from '../src/cameraGuide';
import { GestureTracker, palm } from '../src/hands/gestures';
import { BUZZER, World, colourPads } from '../src/stage/layout';
import { ASPECT, FRAME, fakeHand, frame } from './fakeHand';

const targets = [...colourPads(4).map((p) => [p.id, p] as const), ['red', BUZZER] as const];

describe('the see-through buttons on the camera picture', () => {
  it.each(targets)('a palm held on the drawn %s button is on that button in the game', (id, spot) => {
    const drawn = inPicture(spot);
    const probe = palm(fakeHand({ x: 0, y: 0 }).image, ASPECT);
    const hand = fakeHand({ x: drawn.x - probe.x / ASPECT, y: drawn.y - probe.y });
    const tracker = new GestureTracker();
    const world = new World();
    world.pads = colourPads(4);
    const chosen: string[] = [];
    let state;
    for (let t = 0; t < 1500; t += FRAME) {
      state = tracker.update(frame(t, hand));
      for (const e of world.update(state, 0, t)) if (e.type === 'choose') chosen.push(e.id);
    }
    expect(state!.x).toBeCloseTo(spot.x, 1);
    expect(state!.y).toBeCloseTo(spot.y, 1);
    expect(chosen).toEqual(id === 'red' ? [] : [id]);
  });
  it('the drawn buttons fit in the picture and do not overlap', () => {
    const xs = targets.map(([, spot]) => inPicture(spot).x).sort((a, b) => a - b);
    expect(xs[0]).toBeGreaterThan(0.1);
    expect(xs[4]).toBeLessThan(0.9);
    for (let i = 1; i < 5; i++) expect(xs[i] - xs[i - 1]).toBeGreaterThan(0.09);
  });
});
