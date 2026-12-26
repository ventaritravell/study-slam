import { expect, it } from 'vitest';
import { tileIn } from '../src/stage/tiles';

it('finds the answer under a point of the big screen', () => {
  expect([0.13, 0.38, 0.62, 0.87].map((x) => tileIn(x, 0.75, 4))).toEqual([1, 2, 3, 4]);
  expect([0.38, 0.62].map((x) => tileIn(x, 0.75, 2))).toEqual([1, 2]);
});
it('finds nothing beside, between or above the answers', () => {
  expect([[0.01, 0.75], [0.5, 0.75], [0.13, 0.3], [0.13, 0.99]].map(([x, y]) => tileIn(x, y, 4))).toEqual([0, 0, 0, 0]);
  expect(tileIn(0.13, 0.75, 2)).toBe(0);
  expect(tileIn(0.5, 0.75, 0)).toBe(0);
});
