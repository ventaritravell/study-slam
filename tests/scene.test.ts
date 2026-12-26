import { beforeEach, describe, expect, it } from 'vitest';
import { NO_HAND, type HandState, type SignName } from '../src/hands/types';
import { Match } from '../src/match/match';
import { MatchScene, alone } from '../src/match/scene';
import { prepare } from '../src/quiz/prepare';
import type { Question } from '../src/quiz/types';
import { BUZZER, HOLD_LIFT, World } from '../src/stage/layout';

const same = (s: string) => ({ en: s, es: s });
const question = (kind: 'pick' | 'sort'): Question => ({
  id: kind, kind, text: { en: 'English?', es: '¿Español?' }, why: same('because'), answers: ['1', '2', '3'].map(same),
  next: { kind, text: same('Next?'), answers: ['4', '5', '6'].map(same) },
});

let world: World;
let s: MatchScene;
let t: number;
let hand: HandState;
const frame = (o: Partial<HandState> = {}, ms = 33) => {
  t += ms;
  hand = { ...hand, slam: null, sign: null, ...o };
  s.update(hand, world.update(hand, 0, t), t);
};
const wait = (ms: number, o: Partial<HandState> = {}) => {
  for (const end = t + ms; t < end; ) frame(o);
};
const until = (phase: string) => {
  for (let i = 0; i < 2000 && s.match.view.phase !== phase; i++) frame();
  expect(s.match.view.phase).toBe(phase);
};
const slam = () => frame({ slam: { t: t + 20, x: BUZZER.x } });
const blockOf = (option: string) => [...world.blocks.keys()].find((k) => k.endsWith(':' + option))!;
const carry = (option: string, slot = 0) => {
  const b = world.blocks.get(blockOf(option))!;
  frame({ x: b.x, y: b.y, grabbing: false });
  frame({ grabbing: true });
  const to = world.slots[slot];
  frame({ x: to.x, y: to.y + HOLD_LIFT });
  frame({ grabbing: false });
};
/** Raises a hand and brings it down on the big red button. */
const send = () => {
  wait(100, { x: BUZZER.x, y: 0.4, grabbing: false });
  frame({ x: BUZZER.x, y: 0.9 });
};
/** Presses the button of an answer, then sends it. */
const press = (option: string) => {
  choose(option);
  send();
};
const choose = (option: string) => {
  const i = s.match.view.task!.options.findIndex((o) => o.id === option);
  const { x } = world.pads[i];
  wait(500, { x, y: 0.4, grabbing: false });
  frame({ x, y: 0.9 });
};
const toneOf = (label: string) => s.hud('en').tiles.find((o) => o.label === label)!.tone;
const hold = (name: SignName, ms: number) => {
  for (let held = 0; held < ms; held += 33) frame({ sign: { name, ms: held } });
};
const start = (kind: 'pick' | 'sort', records = {}) => {
  world = new World();
  s = new MatchScene(world, alone(prepare([question(kind)], 1, () => 0.4), records));
  t = 5000;
  hand = { ...NO_HAND, visible: true };
  s.start(t);
};
/** Slams first and gets the turn. */
const getTurn = () => {
  until('buzz');
  wait(400);
  slam();
  until('answer');
  expect(s.match.view.askedTo).toBe('me');
};

describe('pick', () => {
  beforeEach(() => start('pick'));

  it('shows the answers after reading, and the buttons only to the winner', () => {
    frame();
    expect(s.hud('en').tiles).toEqual([]);
    until('buzz');
    frame();
    expect(s.hud('en').tiles.map((o) => o.label).sort()).toEqual(['1', '2', '3']);
    expect(world.pads).toHaveLength(0);
    expect(s.buzzerUp && s.buzzerLit).toBe(true);
    getTurn();
    frame();
    expect(world.pads.map((p) => p.number)).toEqual([1, 2, 3]);
    expect(world.blocks.size).toBe(0);
    expect(s.buzzerUp).toBe(true); // it sends the answer
    expect(s.buzzerLit).toBe(false);
  });
  it('pressing the button of the right answer scores 100', () => {
    getTurn();
    frame();
    press('o0');
    expect(s.match.view).toMatchObject({ phase: 'reveal', outcome: 'right', scores: { me: 100 } });
    frame();
    expect(toneOf('1')).toBe('right');
    expect(toneOf('2')).toBe('dim');
    expect(world.pads).toHaveLength(0);
  });
  it('a coloured button only chooses; the choice can change until the red button sends it', () => {
    getTurn();
    frame();
    choose('o1');
    frame();
    expect(s.match.view.phase).toBe('answer');
    expect(toneOf('2')).toBe('chosen');
    expect(s.buzzerLit).toBe(true);
    choose('o0');
    frame();
    expect([toneOf('1'), toneOf('2')]).toEqual(['chosen', 'plain']);
    expect(world.pads.filter((p) => p.chosen)).toHaveLength(1);
    send();
    expect(s.match.view).toMatchObject({ outcome: 'right', scores: { me: 100 } });
  });
  it('the red button without a choice sends nothing', () => {
    getTurn();
    wait(500);
    send();
    expect(s.match.view.phase).toBe('answer');
  });
  it('what is chosen when time runs out counts', () => {
    getTurn();
    frame();
    choose('o0');
    wait(13000);
    expect(s.match.view.scores.me).toBe(100);
  });
  it('a choice is forgotten for the next question', () => {
    start('pick', { pick: { ms: 9000, right: false } });
    getTurn();
    frame();
    press('o1');
    until('followup');
    frame();
    expect(s.hud('en').tiles.every((o) => o.tone === 'plain')).toBe(true);
    wait(600);
    send();
    expect(s.match.view.phase).toBe('followup');
  });
  it('the slam that wins the tur does not answer as well', () => {
    until('buzz');
    wait(400, { x: 0.5, y: 0.4 });
    frame({ x: 0.5, y: 0.7, slam: { t: t + 20, x: BUZZER.x } });
    wait(1500, { x: 0.5, y: 0.9 });
    expect(s.match.view).toMatchObject({ phase: 'answer', askedTo: 'me' });
  });
  it('fingers held up do not answer: a pointing hand is on its way to a button', () => {
    getTurn();
    frame();
    hold('one', 3000);
    expect(s.match.view.phase).toBe('answer');
  });
  it('a hand still down does not answer the follow-up', () => {
    start('pick', { pick: { ms: 9000, right: false } });
    getTurn();
    frame();
    press('o1');
    until('followup');
    wait(2000);
    expect(s.match.view.phase).toBe('followup');
  });
  it('a key pressed just before the buzz clock ends still counts', () => {
    start('pick', { pick: { ms: 60000, right: false } });
    until('buzz');
    const { endsAt } = s.match.view;
    while (t < endsAt - 80) frame();
    frame({ slam: { t: t + 283, x: BUZZER.x, pressedAt: t + 33 } });
    expect(['buzz', 'answer']).toContain(s.match.view.phase);
    wait(400);
    expect(s.match.view.askedTo).toBe('me');
  });
  it('key 4 with three answers does nothing', () => {
    getTurn();
    frame();
    frame({ sign: { name: 'four', ms: Infinity } });
    expect(s.match.view.phase).toBe('answer');
  });
  it('number keys choose and Space sends', () => {
    getTurn();
    frame();
    frame({ clicks: true, sign: { name: 'one', ms: Infinity } });
    expect(s.match.view.phase).toBe('answer');
    frame({ clicks: true, slam: { t: t + 283, x: BUZZER.x, pressedAt: t + 33 } });
    expect(s.match.view.phase).not.toBe('answer');
  });
  it('time running out is a miss and takes the buttons away', () => {
    getTurn();
    wait(13000);
    expect(s.match.missed('me')).toHaveLength(1);
    expect(world.pads).toHaveLength(0);
  });
  it('switching language changes the words, not the order', () => {
    until('buzz');
    frame();
    const before = s.hud('en').tiles.map((o) => o.label);
    expect(s.hud('en').title).toBe('English?');
    expect(s.hud('es').title).toBe('¿Español?');
    expect(s.hud('es').tiles.map((o) => o.label)).toEqual(before);
  });
  it('slam or thumbs up moves on from the explanation', () => {
    getTurn();
    frame();
    press('o0');
    wait(1000);
    hold('thumbsUp', 700);
    expect(s.match.view.phase).toBe('end');
    start('pick');
    getTurn();
    frame();
    press('o0');
    wait(1000);
    slam();
    expect(s.match.view.phase).toBe('end');
  });
  it('a key pressed just before the buzzers open is too early, despite its later stamp', () => {
    until('buzz');
    const opened = s.match.view.openedAt;
    frame({ slam: { t: opened + 200, x: BUZZER.x, pressedAt: opened - 50 } }, 5);
    expect(s.match.view.early).toBe('me');
  });
  it('a click made while the picture was stuck is not too early', () => {
    until('buzz');
    const pressedAt = t + 880;
    frame({ clicks: true, slam: { t: pressedAt + 250, x: BUZZER.x, pressedAt } }, 900);
    until('answer');
    expect(s.match.view.askedTo).toBe('me');
  });
  it('a hidden page pauses the match instead of using up the time', () => {
    until('buzz');
    frame({}, 60000);
    expect(s.match.view.phase).toBe('buzz');
    wait(300);
    slam();
    until('answer');
    expect(s.match.records('me')).toEqual({});
    frame();
    press('o0');
    expect(s.match.records('me').pick.ms).toBeLessThan(1500);
  });
});

describe('a miss alone', () => {
  it('explains, then asks the follow-up with new answers for 50', () => {
    start('pick', { pick: { ms: 9000, right: false } });
    getTurn();
    frame();
    press('o1');
    until('followup');
    frame();
    expect(s.hud('en').title).toBe('Next?');
    expect(s.hud('en').tiles.map((o) => o.label).sort()).toEqual(['4', '5', '6']);
    press('o0');
    expect(s.match.view.scores.me).toBe(50);
    expect(s.hud('en').detail).not.toContain('because'); // that explained the first question
  });
});

it('while the ghost can steal, the wrong choice is marked and nothing gives the answer away', () => {
  start('pick', { pick: { ms: 9000, right: false } });
  getTurn();
  frame();
  press('o1');
  frame();
  expect(s.match.view.phase).toBe('steal');
  expect([toneOf('1'), toneOf('2'), toneOf('3')]).toEqual(['plain', 'wrong', 'plain']);
});

describe('sort', () => {
  it('a full, right row still counts when time runs out during the last second', () => {
    start('sort');
    getTurn();
    frame();
    carry('o0', 0);
    carry('o1', 1);
    while (t < s.match.view.endsAt - 500) frame();
    carry('o2', 2);
    wait(600);
    expect(s.match.view).toMatchObject({ phase: 'reveal', outcome: 'right' });
  });
  it('accepts a full order after a second, and lets you correct it before that', () => {
    start('sort');
    getTurn();
    frame();
    expect(world.slots).toHaveLength(3);
    carry('o1', 0);
    carry('o0', 1);
    carry('o2', 2);
    wait(500);
    expect(s.match.view.phase).toBe('answer');
    carry('o0', 0); // sends o1 home
    carry('o1', 1);
    wait(1200);
    expect(s.match.view).toMatchObject({ phase: 'reveal', outcome: 'right' });
  });
});

it('a whole match without touching anything reaches the end and leaves the stage clear', () => {
  start('pick');
  until('end');
  frame();
  expect(world.blocks.size).toBe(0);
  expect(s.buzzerUp).toBe(true);
});

it('while a friend sorts, the blocks move here as they do there', () => {
  const sort = prepare([question('sort')], 1);
  const world = new World();
  const match = new Match([{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }], sort, 0);
  const scene = new MatchScene(world, { match, me: 'a' });
  match.start(0);
  scene.start(0);
  const step = (t: number) => scene.update({ sign: null }, [], t);
  let t = 0;
  while (match.view.phase !== 'buzz') step((t += 100));
  match.buzz('b', t + 10, t + 10);
  while (match.view.askedTo !== 'b') step((t += 50));
  const count = world.blocks.size;
  scene.watch('a', Array(count).fill({ x: 0, y: 0 })); // not the one who is asked
  step((t += 50));
  expect([...world.blocks.values()][0].y).not.toBe(0);
  scene.watch('b', Array(count).fill({ x: 0.3, y: 0.7 }));
  step((t += 50));
  expect([...world.blocks.values()].map((b) => [b.x, b.y])).toEqual(Array(count).fill([0.3, 0.7]));
  expect([world.locked, scene.buzzerUp]).toEqual([true, false]);
});
