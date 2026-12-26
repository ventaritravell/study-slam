import { expect, it, vi } from 'vitest';
import { firstWay, type Way } from '../src/net/ways';

const way = (): Way => ({ link: {} as never, close: vi.fn() });
const later = <T,>(ms: number, value: T) => new Promise<T>((done) => setTimeout(() => done(value), ms));
const fails = (ms: number, why: string) => new Promise<never>((_, no) => setTimeout(() => no(new Error(why)), ms));

it('does not go round when the direct line is quick', async () => {
  const [direct, round] = [way(), vi.fn()];
  expect(await firstWay(later(5, direct), round, 30)).toBe(direct);
  await later(50, 0);
  expect(round).not.toHaveBeenCalled();
});
it('goes round when the direct line takes long, and drops the direct one if it still comes', async () => {
  const [direct, relay] = [way(), way()];
  expect(await firstWay(later(80, direct), () => later(5, relay), 20)).toBe(relay);
  await later(100, 0);
  expect(direct.close).toHaveBeenCalled();
  expect(relay.close).not.toHaveBeenCalled();
});
it('goes round at once when the direct line fails', async () => {
  const relay = way();
  const start = performance.now();
  expect(await firstWay(fails(5, 'x'), () => later(5, relay), 5000)).toBe(relay);
  expect(performance.now() - start).toBeLessThan(1000);
});
it('says why the direct line failed when neither works', async () => {
  await expect(firstWay(fails(5, 'no such room'), () => fails(5, 'took too long'), 20)).rejects.toThrow('no such room');
});
