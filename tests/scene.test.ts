import { beforeEach, describe, expect, it } from 'vitest';
import { NO_HAND, type HandState, type SignName } from '../src/hands/types';
import { MatchScene } from '../src/match/scene';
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
  s.update(hand, world.update(hand), t);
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
const hold = (name: SignName, ms: number) => {
  for (let held = 0; held < ms; held += 33) frame({ sign: { name, ms: held } });
};
const start = (kind: 'pick' | 'sort', records = {}) => {
  world = new World();
  s = new MatchScene(world, prepare([question(kind)], 1, () => 0.4), records);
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

  it('shows nothing to grab while reading, then locked blocks, then lets the winner answer', () => {
    frame();
    expect(world.blocks.size).toBe(0);
    until('buzz');
    frame();
    expect(world.blocks.size).toBe(3);
    expect(world.locked).toBe(true);
    expect(s.buzzerUp && s.buzzerLit).toBe(true);
    getTurn();
    frame();
    expect(world.locked).toBe(false);
    expect(s.buzzerUp).toBe(false);
  });
  it('dropping the right block in the frame scores 100', () => {
    getTurn();
    frame();
    carry('o0');
    expect(s.match.view).toMatchObject({ phase: 'reveal', outcome: 'right', scores: { me: 100 } });
    frame();
    expect(world.blocks.get(blockOf('o0'))!.look.tone).toBe('right');
  });
  it('holding up fingers picks that number, after a moment', () => {
    getTurn();
    frame();
    const number = [...world.blocks.values()].find((b) => b.look.label === '1')!.look.number!;
    const name = (['one', 'two', 'three', 'four'] as const)[number - 1];
    hold(name, 500);
    expect(s.match.view.phase).toBe('answer');
    expect(world.blocks.get(blockOf('o0'))!.look.charge).toBeGreaterThan(0.4);
    hold(name, 1000);
    expect(s.match.view).toMatchObject({ outcome: 'right', scores: { me: 100 } });
  });
  it('fingers already up when the turn begins count from that moment', () => {
    until('buzz');
    wait(400);
    slam();
    let held = 5000;
    const keep = (ms: number) => { for (const end = t + ms; t < end; held += 33) frame({ sign: { name: 'one', ms: held } }); };
    while (s.match.view.phase === 'buzz') keep(33);
    keep(600);
    expect(s.match.view.phase).toBe('answer');
    keep(400);
    expect(s.match.view.phase).not.toBe('answer');
  });
  it('fingers still up from before do not answer the follow-up unread', () => {
    start('pick', { pick: { ms: 9000, right: false } });
    getTurn();
    frame();
    carry('o1');
    until('followup');
    for (let i = 0; i < 60; i++) frame({ sign: { name: 'one', ms: 5000 + i * 33 } });
    expect(s.match.view.phase).toBe('followup');
  });
  it('a chosen block goes back to its row, so the buzzer does not hide it', () => {
    getTurn();
    frame();
    carry('o0');
    frame();
    const b = world.blocks.get(blockOf('o0'))!;
    expect([b.x, b.y]).toEqual([b.home.x, b.home.y]);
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
  it('four fingers with three answers does nothing', () => {
    getTurn();
    frame();
    hold('four', 2000);
    expect(s.match.view.phase).toBe('answer');
  });
  it('a key answers at once', () => {
    getTurn();
    frame();
    frame({ sign: { name: 'one', ms: Infinity } });
    expect(s.match.view.phase).not.toBe('answer');
  });
  it('time running out with a block in the hand is a miss and puts it back', () => {
    getTurn();
    frame();
    const b = world.blocks.get(blockOf('o0'))!;
    frame({ x: b.x, y: b.y });
    frame({ grabbing: true });
    wait(9000, { grabbing: true });
    expect(s.match.missed('me')).toHaveLength(1);
    expect([...world.blocks.values()].some((x) => x.held)).toBe(false);
  });
  it('switching language changes the words, not the order', () => {
    until('buzz');
    frame();
    const before = [...world.blocks.keys()];
    expect(s.hud('en').title).toBe('English?');
    expect(s.hud('es').title).toBe('¿Español?');
    s.lang = 'es';
    frame();
    expect([...world.blocks.keys()]).toEqual(before);
  });
  it('slam or thumbs up moves on from the explanation', () => {
    getTurn();
    frame();
    carry('o0');
    wait(1000);
    hold('thumbsUp', 700);
    expect(s.match.view.phase).toBe('end');
    start('pick');
    getTurn();
    frame();
    carry('o0');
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
  it('a hidden page pauses the match instead of using up the time', () => {
    until('buzz');
    frame({}, 60000);
    expect(s.match.view.phase).toBe('buzz');
    wait(300);
    slam();
    until('answer');
    expect(s.match.records('me')).toEqual({});
    frame();
    carry('o0');
    expect(s.match.records('me').pick.ms).toBeLessThan(1500);
  });
});

describe('a miss alone', () => {
  it('explains, then asks the follow-up with new blocks for 50', () => {
    start('pick', { pick: { ms: 9000, right: false } });
    getTurn();
    frame();
    carry('o1');
    until('followup');
    frame();
    expect(s.hud('en').title).toBe('Next?');
    expect(world.locked).toBe(false);
    carry('o0');
    expect(s.match.view.scores.me).toBe(50);
    expect(s.hud('en').detail).not.toContain('because'); // that explained the first question
  });
});

it('while the ghost can steal, the wrong choice is marked and nothing gives the answer away', () => {
  start('pick', { pick: { ms: 9000, right: false } });
  getTurn();
  frame();
  hold('one', 900);
  frame();
  const looks = [...world.blocks.values()].map((b) => b.look);
  expect(s.match.view.phase).toBe('steal');
  expect(looks.map((l) => l.tone)).toEqual(['wrong', 'plain', 'plain']);
  expect(looks.every((l) => !l.charge)).toBe(true);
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
