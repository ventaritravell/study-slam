import { expect, it } from 'vitest';
import { GoNoGo } from '../src/goNoGo';
import type { StageEvent } from '../src/stage/layout';

/** Plays the whole test at 20 steps per second, succeeding a chosen number of times. */
function play(slams: number, grabs: number, accidents: number) {
  const g = new GoNoGo();
  let t = 5000;
  g.start(t);
  let accidentsLeft = accidents;
  let steps = 0;
  while (g.view.step !== 'done' && steps++ < 20 * 600) {
    t += 50;
    const events: StageEvent[] = [];
    let slammed = false;
    const v = g.view;
    if (v.step === 'slams' && v.prompting && v.slams < slams) events.push({ type: 'press', t });
    if (v.step === 'grabs' && v.prompting && v.grabs < grabs) events.push({ type: 'drop', id: 'test', inSlot: true });
    if (v.step === 'calm' && v.prompting && accidentsLeft > 0) {
      accidentsLeft--;
      slammed = true;
    }
    g.update(t, events, slammed);
  }
  return g.view;
}

it.each([
  [20, 20, 0, true],
  [18, 18, 1, true],
  [17, 20, 0, false],
  [20, 17, 0, false],
  [20, 20, 2, false],
])('%i slams, %i grabs, %i accidents: passed = %s', (s, g, a, passed) => {
  expect(play(s, g, a)).toMatchObject({ step: 'done', slams: s, grabs: g, accidents: a, passed });
});

it('gives 3 s per slam, 8 s per block and a 120 s calm part', () => {
  const g = new GoNoGo();
  g.start(0);
  const spent = { slams: 0, grabs: 0, calm: 0 };
  let rounds = 0;
  let was = false;
  for (let t = 50; g.view.step !== 'done'; t += 50) {
    const v = g.view;
    if (v.prompting && !was) rounds++;
    was = v.prompting;
    if (v.prompting) spent[v.step as keyof typeof spent] += 50;
    g.update(t, [], false);
  }
  expect(rounds).toBe(41);
  expect(spent.slams / 20).toBeCloseTo(3000, -2);
  expect(spent.grabs / 20).toBeCloseTo(8000, -2);
  expect(spent.calm).toBeCloseTo(120000, -2);
});

it('a slam between prompts counts for nothing, and a missed drop can be retried', () => {
  const g = new GoNoGo();
  g.start(0);
  g.update(10, [{ type: 'press', t: 10 }], true);
  expect(g.view).toMatchObject({ slams: 0, accidents: 0 });
  let t = 10;
  while (!(g.view.step === 'grabs' && g.view.prompting)) g.update((t += 50), [], false);
  const round = g.view.round;
  g.update((t += 50), [{ type: 'drop', id: 'test', inSlot: false }], false);
  expect(g.view).toMatchObject({ round, prompting: true, grabs: 0 });
});

const calmPart = () => {
  const g = new GoNoGo();
  g.start(0);
  let t = 0;
  while (!(g.view.step === 'calm' && g.view.prompting)) g.update((t += 50), [], false);
  return { g, t };
};
it('the calm part only counts time with a hand in view and the page open', () => {
  const a = calmPart();
  a.g.update(a.t + 130000, [], false);
  expect(a.g.view.step).toBe('calm');
  const b = calmPart();
  for (let i = 0; i < 20 * 130; i++) b.g.update((b.t += 50), [], false, false);
  expect(b.g.view.step).toBe('calm');
});
it('a swing from before the prompt does not count, and reaction time uses the time of the swing', () => {
  const g = new GoNoGo();
  g.start(0);
  let t = 0;
  while (!g.view.prompting) g.update((t += 10), [], false);
  g.update(t + 20, [{ type: 'press', t: t - 15 }], true);
  expect(g.view).toMatchObject({ slams: 0, prompting: true });
  g.update(t + 400, [{ type: 'press', t: t + 330 }], true);
  expect(g.view).toMatchObject({ slams: 1, reactionMs: 330 });
});
