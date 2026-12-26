import { expect, it } from 'vitest';
import { tileIn } from '../src/stage/tiles';

it('finds the answer under a point of the column', () => {
  expect([0.1, 0.38, 0.62, 0.9].map((y) => tileIn(0.5, y, 4))).toEqual([1, 2, 3, 4]);
  expect([0.1, 0.38].map((y) => tileIn(0.5, y, 2))).toEqual([1, 2]);
});
it('finds nothing beside, between or below the answers', () => {
  expect([[-0.01, 0.1], [1.01, 0.1], [0.5, 0.245]].map(([x, y]) => tileIn(x, y, 4))).toEqual([0, 0, 0]);
  expect(tileIn(0.5, 0.75, 2)).toBe(0);
  expect(tileIn(0.5, 0.1, 0)).toBe(0);
});
