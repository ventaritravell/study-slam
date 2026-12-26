import { describe, expect, it } from 'vitest';
import { BUZZER, colourPads } from '../src/stage/layout';
import { DESK, PRESS_MS, armFor, buttonX, hover, pressArm, pressing, pushed } from '../src/stage/deskPlan';

const hand = (x: number, pose: unknown = null) => ({ visible: true, x, pose });
const none = { visible: false, x: 0.5, pose: null };

describe('the desk of somebody else', () => {
  it('has all buttons on it, side by side', () => {
    const at = [1, 2, 0, 3, 4].map(buttonX);
    expect(at).toEqual([...at].sort((a, b) => a - b));
    for (const x of at) expect(Math.abs(x) + 0.14).toBeLessThan(DESK.wide / 2);
    for (let i = 1; i < 5; i++) expect(at[i] - at[i - 1]).toBeGreaterThan(0.27);
  });
  it('a hand over a button is over the same button there', () => {
    for (const { x, y, number } of colourPads(4)) expect(hover(x, y).x).toBeCloseTo(buttonX(number!));
    expect(hover(BUZZER.x, BUZZER.y).x).toBeCloseTo(0);
    expect(hover(BUZZER.x, BUZZER.y).y).toBeGreaterThan(DESK.y);
  });
  it('a raised hand is beside the face, not in front of it', () => expect(hover(0.74, 0.4).x).toBeGreaterThan(0.9));
  it('a raised hand is higher', () => expect(hover(0.8, 0.1).y).toBeGreaterThan(hover(0.8, 0.8).y + 0.8));
});

describe('a press', () => {
  it('goes all the way down, stays and comes back', () => {
    expect([pressing(-1), pressing(0), pressing(200), pressing(330), pressing(PRESS_MS), pressing(Infinity)]).toEqual([0, 0, 1, 1, 0, 0]);
    expect(pressing(60)).toBeGreaterThan(0.2);
  });
  it('the button waits for the hand', () => expect([pushed(0.5), pushed(1)]).toEqual([0, 1]));
  it('with the mouse, the arm on that side does it', () => {
    expect([1, 2, 3, 4].map((hit) => pressArm([hand(colourPads(4)[hit - 1].x), none], hit, 0))).toEqual([1, 1, 0, 0]);
    expect(armFor([hand(0.51), none], 1)).toBe(1); // in the middle it does not jump between arms
  });
  it('with the camera, the nearest hand does it', () => {
    expect(pressArm([hand(0.9, {}), hand(0.5, {})], 0, 0)).toBe(1);
    expect(pressArm([none, hand(0.9, {})], 4, 0)).toBe(1);
    expect(armFor([hand(0.2, {}), none], 0)).toBeNull();
  });
  it('without a hand in sight, the arm on that side does it', () => expect(pressArm([none, none], 1, 0)).toBe(1));
});
