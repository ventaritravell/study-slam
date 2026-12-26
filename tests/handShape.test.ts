import { expect, it } from 'vitest';
import { FINGER, FINGER_CHAINS, THUMB, THUMB_CHAIN, sculptHand } from '../src/stage/handShape';

const shape = sculptHand(0.05);
const near = (x: number, y: number, z: number, within: number) =>
  Array.from({ length: shape.positions.length / 3 }, (_, n) => n).filter(
    (n) => Math.hypot(shape.positions[n * 3] - x, shape.positions[n * 3 + 1] - y, shape.positions[n * 3 + 2] - z) < within,
  );
/** Share of the pull on a point that comes from these three bones. */
const pull = (n: number, first: number) =>
  [0, 1, 2, 3].reduce((sum, i) => sum + (Math.floor((shape.bones[n * 4 + i] - first) / 3) === 0 ? shape.weights[n * 4 + i] : 0), 0);

it.each([['thumb', THUMB_CHAIN, THUMB], ...FINGER_CHAINS.map((c, f) => ['finger ' + f, c, FINGER(f)] as const)] as const)(
  'the skin of the %s moves only with its own bones',
  (_, chain, first) => {
    for (const j of [2, 3]) {
      const { x, y, z } = chain.joints[j];
      const points = near(x, y, z, 0.19);
      expect(points.length).toBeGreaterThan(5);
      for (const n of points) expect(pull(n, first)).toBeGreaterThan(0.93);
    }
  },
);
it('is one skin without holes, open only inside the sleeve', () => {
  expect([...shape.positions, ...shape.normals, ...shape.weights].every(Number.isFinite)).toBe(true);
  const edges = new Map<string, number>();
  for (let i = 0; i < shape.index.length; i += 3)
    for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) {
      const key = [shape.index[i + a], shape.index[i + b]].sort((p, q) => p - q).join();
      edges.set(key, (edges.get(key) ?? 0) + 1);
    }
  const loose = [...edges].filter(([, n]) => n === 1).flatMap(([key]) => key.split(',').map(Number));
  for (const n of loose) expect(shape.positions[n * 3 + 1]).toBeLessThan(-0.85);
});
