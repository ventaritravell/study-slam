import { expect, it } from 'vitest';
import { FurPace } from '../src/stage/furPace';

const play = (pace: FurPace, from: number, seconds: number, rate: number) => {
  for (let t = from; t < from + seconds * 1000; t += 1000 / rate) pace.seen(t);
  return from + seconds * 1000;
};

it('keeps all the fur on a computer that runs well', () => {
  const pace = new FurPace();
  play(pace, 0, 30, 60);
  expect(pace.share).toBe(1);
});
it('does not mind a slow start', () => {
  const pace = new FurPace();
  play(pace, play(pace, 0, 5, 8), 30, 60);
  expect(pace.share).toBe(1);
});
it('thins the fur while the game is slow, but never takes it all', () => {
  const pace = new FurPace();
  const t = play(pace, 0, 10, 20);
  expect(pace.share).toBeCloseTo(0.6);
  play(pace, t, 60, 20);
  expect(pace.share).toBe(0.25);
});
it('a short hiccup or a tab in the background changes nothing', () => {
  const pace = new FurPace();
  let t = play(pace, 0, 10, 60);
  t = play(pace, t, 2, 15);
  t = play(pace, t, 5, 60);
  t = play(pace, t, 20, 1);
  play(pace, t, 5, 60);
  expect(pace.share).toBe(1);
});
