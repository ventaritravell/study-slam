import { beforeEach, describe, expect, it } from 'vitest';
import { NO_HAND } from '../src/hands/types';
import type { Game } from '../src/match/match';
import { MatchScene, PLAYER_COLOURS } from '../src/match/scene';
import { newCode, tidyCode } from '../src/net/peer';
import { FriendRoom, HostRoom, tidyName, type Link } from '../src/net/room';
import { GEOGRAPHY } from '../src/quiz/geography';
import { prepare } from '../src/quiz/prepare';
import { toQuestions } from '../src/study/draft';
import { World } from '../src/stage/layout';

/** Every computer has its own clock. The friend's is far ahead of the host's. */
let t: number;
const AHEAD = 500000;
let line: { at: number; deliver: () => void }[];

/** Two ends of a line on which every message takes `lag` ms. */
function wire(lag: () => number): [Link, Link] {
  const end = (): Link => ({ send() {}, close() {}, onMessage() {}, onClose() {} });
  const [a, b] = [end(), end()];
  let open = true;
  for (const [from, to] of [[a, b], [b, a]]) {
    from.send = (m) => open && line.push({ at: t + lag(), deliver: () => open && to.onMessage(m) });
    from.close = () => {
      if (!open) return;
      open = false;
      a.onClose();
      b.onClose();
    };
  }
  return [a, b];
}

type Seat = { room: HostRoom | FriendRoom; match: Game | null; lost: string | null };
let host: Seat & { room: HostRoom };
let friends: (Seat & { room: FriendRoom })[];
const seat = () => ({ match: null as Game | null, lost: null as string | null });
const events = (s: { match: Game | null; lost: string | null }) => ({
  changed() {}, started: (m: Game) => void (s.match = m), lost: (why: string) => void (s.lost = why),
});
const run = (ms: number) => {
  for (const end = t + ms; t < end; ) {
    t += 10;
    const due = line.filter((m) => m.at <= t);
    line = line.filter((m) => m.at > t);
    due.forEach((m) => m.deliver());
    host.room.tick();
    friends.forEach((f) => f.room.tick());
  }
};
const join = (name: string, token = name, lag = () => 60) => {
  const [here, there] = wire(lag);
  host.room.accept(here);
  const s = seat();
  const friend = Object.assign(s, { room: new FriendRoom(name, token, there, events(s), () => t + AHEAD) });
  friends.push(friend);
  run(300);
  return Object.assign(friend, { cut: () => there.close(), here });
};
const rounds = (kind: 'pick' | 'sort' = 'pick', n = 3) => prepare(GEOGRAPHY.filter((q) => q.kind === kind), n, () => 0.4);
const begin = (kind: 'pick' | 'sort' = 'pick') => {
  host.room.setReady(true);
  friends.forEach((f) => f.room.setReady(true));
  run(300);
  host.room.start(rounds(kind));
  run(200);
};
const until = (phase: string) => {
  for (let i = 0; i < 30000 && host.match!.view.phase !== phase; i++) run(10);
  expect(host.match!.view.phase).toBe(phase);
};
const right = (m: Game) => m.view.task!.right;
const wrong = (m: Game) => [m.view.task!.options.find((o) => !right(m).includes(o.id))!.id];

beforeEach(() => {
  t = 1000;
  line = [];
  friends = [];
  const s = seat();
  host = Object.assign(s, { room: new HostRoom('Ana', events(s), () => t) });
});

describe('a room', () => {
  it('shows everyone the same people, and starts once all are ready', () => {
    const bo = join('Bo');
    expect(bo.room.members.map((m) => m.name)).toEqual(['Ana', 'Bo']);
    expect(host.room.members).toEqual(bo.room.members);
    host.room.setReady(true);
    host.room.start(rounds());
    expect(host.match).toBeNull();
    bo.room.setReady(true);
    run(200);
    expect(host.room.canStart).toBe(true);
    host.room.start(rounds());
    run(200);
    expect(bo.match!.view.task!.text).toEqual(host.match!.view.task!.text);
    expect(bo.match!.players.map((p) => p.name)).toEqual(['Ana', 'Bo']);
  });

  it('tells everyone which quiz it is, also later and to whoever comes later', () => {
    const bo = join('Bo');
    expect(bo.room.quiz).toBe('');
    host.room.quiz = 'The water cycle';
    run(200);
    expect(bo.room.quiz).toBe('The water cycle');
    expect(join('Cy').room.quiz).toBe('The water cycle');
  });

  it('plays a quiz that the host made', () => {
    const bo = join('Bo');
    host.room.setReady(true);
    bo.room.setReady(true);
    run(200);
    const drafts = [1, 2, 3, 4].map((n) => ({ ask: `Question ${n}?`, answers: ['yes', 'no', 'maybe', 'never'], why: '' }));
    host.room.start(prepare(toQuestions(drafts, 'mine'), 8));
    run(200);
    expect(bo.match!.view.task!.text.en).toMatch(/^Question \d\?$/);
  });

  it('does not start with nobody else there', () => {
    host.room.setReady(true);
    expect(host.room.canStart).toBe(false);
  });

  it('takes four people, and tells the fifth it is full', () => {
    for (const name of ['Bo', 'Cy', 'Di']) join(name);
    expect(join('Ed').lost).toBe('roomFull');
    expect(host.room.members).toHaveLength(4);
  });

  it('lets no stranger into a match that is going on', () => {
    join('Bo');
    begin();
    expect(join('Cy').lost).toBe('roomPlaying');
  });

  it('gives a second person with the same name a number, and keeps names short', () => {
    join('ana');
    expect(host.room.members[1].name).toBe('ana 2');
    expect(tidyName('  a   very very long name indeed ')).toBe('a very very lo');
  });

  it('frees the place of someone who leaves before the start', () => {
    join('Bo').cut();
    run(100);
    expect(host.room.members.map((m) => m.name)).toEqual(['Ana']);
  });

  it('notices a friend who goes silent', () => {
    const bo = join('Bo');
    friends = [];
    bo.here.onClose = () => {};
    run(12000);
    expect(host.room.members).toHaveLength(1);
  });

  it('ignores nonsense', () => {
    const bo = join('Bo');
    for (const m of ['{', 'null', '{"type":"answer"}', '{"type":"buzz","moment":"0:buzz"}']) bo.here.onMessage(m);
    begin();
    for (const m of ['{"type":"answer","moment":"0:read"}', '{"type":"buzz","moment":"0:buzz","ms":"x"}', '{"type":"skip"}', '7']) bo.here.onMessage(m);
    until('buzz');
    expect(host.room.members).toHaveLength(2);
  });
});

describe('a match between two computers', () => {
  it('gives the turn to the quicker person, however slow their connection is', () => {
    const bo = join('Bo', 'Bo', () => 150);
    begin();
    until('buzz');
    while (bo.match!.view.phase !== 'buzz') run(10);
    const seen = t; // Bo sees the buzzer later than Ana
    run(host.match!.view.openedAt + 500 - t);
    host.match!.buzz('p1', t, t); // Ana takes 500 ms
    run(seen + 400 - t);
    bo.match!.buzz('p2', t + AHEAD, t + AHEAD); // Bo takes 400 ms
    until('answer');
    expect(host.match!.view.askedTo).toBe('p2');
    run(300);
    bo.match!.answer('p2', right(bo.match!), t + AHEAD);
    run(600);
    expect(host.match!.view.scores).toEqual({ p1: 0, p2: 100 });
    expect(bo.match!.view.scores).toEqual({ p1: 0, p2: 100 });
  });

  it('cannot be won by claiming a time that has not passed yet, or by slamming before the start', () => {
    const bo = join('Bo');
    begin();
    bo.match!.buzz('p2', t + AHEAD, t + AHEAD);
    run(200);
    expect(host.match!.view.early).toBe('p2');
    expect(host.match!.view.phase).toBe('read');
  });

  it('lets the one who knew explain it, then asks the one who missed', () => {
    const bo = join('Bo');
    begin();
    until('buzz');
    run(300);
    host.match!.buzz('p1', t, t);
    until('answer');
    host.match!.answer('p1', wrong(host.match!), t);
    run(300);
    bo.match!.buzz('p2', t + AHEAD, t + AHEAD);
    until('answer');
    run(200);
    bo.match!.answer('p2', right(bo.match!), t + AHEAD);
    until('teach');
    run(1500);
    expect(bo.match!.view.teacher).toBe('p2');
    bo.match!.skip('p2', 0);
    until('followup');
    host.match!.answer('p1', right(host.match!), t);
    run(300);
    expect(bo.match!.view.scores).toEqual({ p1: 50, p2: 100 });
  });

  it('counts an answer sent at the last moment by a friend', () => {
    const bo = join('Bo', 'Bo', () => 150);
    begin();
    until('buzz');
    run(300);
    bo.match!.buzz('p2', t + AHEAD, 0);
    until('answer');
    run(200);
    while (t + AHEAD < bo.match!.view.endsAt) run(10);
    bo.match!.answer('p2', right(bo.match!), 0);
    run(400);
    expect(host.match!.view.scores.p2).toBe(100);
  });

  it('keeps the score of someone who drops out and comes back', () => {
    const bo = join('Bo');
    begin();
    until('buzz');
    run(300);
    bo.match!.buzz('p2', t + AHEAD, 0);
    until('answer');
    run(200);
    bo.match!.answer('p2', right(bo.match!), 0);
    run(300);
    bo.cut();
    run(300);
    expect(bo.lost).toBe('roomClosed');
    expect(bo.match!.view.phase).toBe('end');
    expect(host.room.members[1].here).toBe(false);
    const again = join('Bo');
    expect(again.room.me).toBe('p2');
    expect(again.match!.view.scores.p2).toBe(100);
    expect(again.match!.view.index).toBe(host.match!.view.index);
  });

  it('goes on to the end without someone who left, and can be played again by those still there', () => {
    const bo = join('Bo');
    join('Cy');
    begin();
    bo.cut();
    until('end');
    run(300);
    expect(host.room.members.map((m) => m.name)).toEqual(['Ana', 'Cy']);
    expect(friends[1].match!.view.phase).toBe('end');
    expect(friends[1].match!.missed('p3')).toHaveLength(3);
    host.room.start(rounds());
    run(200);
    expect(friends[1].match!.view.phase).toBe('read');
  });
});

describe('what each player reads', () => {
  const screens = () => {
    const bo = friends[0];
    const make = (match: Game, me: string, now: number) => {
      const s = new MatchScene(new World(), { match, me });
      s.start(now);
      s.update({ sign: null }, [], now);
      return s;
    };
    return [make(host.match!, 'p1', t), make(bo.match!, 'p2', t + AHEAD)];
  };

  it('names the friend who got it right, in the same colour for everyone', () => {
    const bo = join('Bo');
    begin();
    until('buzz');
    run(300);
    bo.match!.buzz('p2', t + AHEAD, 0);
    until('answer');
    run(200);
    expect(screens().map((s) => s.hud('en').detail)).toEqual([
      'Bo was quicker. Wait for your chance.', expect.stringContaining('Push down'),
    ]);
    bo.match!.answer('p2', right(bo.match!), 0);
    run(300);
    const [ana, bos] = screens().map((s) => s.hud('en'));
    expect(ana.title).toBe('Bo got it! +100');
    expect(ana.star).toEqual({ name: 'Bo', colour: PLAYER_COLOURS[1] });
    expect(bos.title).toBe('You got it! +100');
    expect(bos.star).toEqual({ name: 'You', colour: PLAYER_COLOURS[1] });
    expect(bos.scores.map((s) => s.name)).toEqual(['Ana', 'You']);
  });

  it('does not lose time when a page was hidden', () => {
    join('Bo');
    begin();
    const [ana] = screens();
    run(4000);
    ana.update(NO_HAND, [], t);
    expect(ana.hud('en').time ?? 0).toBeCloseTo((host.match!.view.endsAt - t) / (host.match!.view.endsAt - host.match!.view.openedAt), 1);
  });
});

it('makes codes that are easy to read out, and forgives how they are typed', () => {
  expect(newCode()).toMatch(/^[A-HJKMNP-Z2-9]{6}$/);
  expect(tidyCode(' abc-d23 ')).toBe('ABCD23');
});
