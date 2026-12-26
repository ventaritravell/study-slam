import { mayBuzz, type Game, type Match, type MatchView, type Player, type Records } from '../match/match';
import type { Round } from '../quiz/types';

/** What a player tells the referee. `moment` says what they were looking at. */
export type Move =
  | { type: 'buzz'; moment: string; ms: number }
  | { type: 'answer'; moment: string; given: string[] }
  | { type: 'skip'; moment: string };

/** The state of a match as it travels. Clocks differ between computers, so it says how long ago and how long left. */
export type Snapshot = {
  view: Omit<MatchView, 'task' | 'openedAt' | 'endsAt'>;
  task: 'main' | 'next' | null;
  since: number;
  /** Null when there is no end. */
  left: number | null;
  missed: Record<string, string[]>;
};

/** An answer sent as time runs out still has to travel, so a friend's clock ends a little earlier. */
const TRAVEL_MS = 400;
/** News older than this is not news: the player came back in the middle of something. */
const FRESH_MS = 1000;

export const momentOf = (v: MatchView) => `${v.index}:${v.phase}`;

export function snapshot(match: Match, t: number): Snapshot {
  const { task, openedAt, endsAt, ...view } = match.view;
  return {
    view,
    task: task && (task === match.round.next ? 'next' : 'main'),
    since: t - openedAt,
    left: endsAt === Infinity ? null : endsAt - t,
    missed: Object.fromEntries(match.players.map((p) => [p.id, match.missed(p.id).map((r) => r.id)])),
  };
}

/** A friend's move, as told by their computer. Anything that no longer fits is left out. */
export function play(match: Match, id: string, move: Move, t: number) {
  const v = match.view;
  if (move.type === 'buzz') {
    // Timed on their own computer, from when the buzzer came on there. So a slow connection costs nobody the point.
    const [index, phase] = move.moment.split(':');
    const live = v.phase === phase || (phase === 'read' && v.phase === 'buzz');
    if (Number(index) !== v.index || !live || !Number.isFinite(move.ms)) return;
    match.buzz(id, v.openedAt + (phase === 'read' ? -1 : Math.min(move.ms, t - v.openedAt)), t);
  } else if (move.moment !== momentOf(v)) return;
  else if (move.type === 'answer' && Array.isArray(move.given)) match.answer(id, move.given.map(String), t);
  else if (move.type === 'skip') match.skip(id, t);
}

/** A match that runs on a friend's computer: shows what they say, and tells them what this player does. */
export class FriendMatch implements Game {
  view: MatchView;
  private lost: Snapshot['missed'] = {};
  private answered = '';

  constructor(readonly players: Player[], readonly rounds: Round[], private tell: (move: Move) => void) {
    this.view = {
      phase: 'read', index: 0, task: rounds[0].main, openedAt: 0, endsAt: Infinity, askedTo: null, outcome: null, by: null, given: [],
      points: 0, learner: null, teacher: null, early: null, scores: Object.fromEntries(players.map((p) => [p.id, 0])),
    };
  }

  get round() {
    return this.rounds[this.view.index];
  }

  /** The referee keeps the time. */
  tick() {}

  /** News from the referee, for the player `me`. */
  take({ view, task, since, left, missed }: Snapshot, me: string, t: number) {
    const before = momentOf(this.view);
    const round = this.rounds[view.index];
    const next: MatchView = { ...view, task: task && round[task], openedAt: t - since, endsAt: left === null ? Infinity : t + left };
    if (before === momentOf(next) && this.view.openedAt > 0) next.openedAt = this.view.openedAt;
    // The buzzer goes live here when this player sees it, not when it did elsewhere.
    else if (since < FRESH_MS) next.openedAt = t;
    if (view.askedTo === me) next.endsAt = Math.max(t, next.endsAt - TRAVEL_MS);
    this.view = next;
    this.lost = missed;
  }

  /** The room is gone: stop with the scores as they are. */
  stop() {
    this.view = { ...this.view, phase: 'end', askedTo: null, endsAt: Infinity };
  }

  buzz(_: string, pressedAt: number) {
    const { view } = this;
    this.tell({ type: 'buzz', moment: momentOf(view), ms: Math.round(pressedAt - view.openedAt) });
  }

  mayBuzz(id: string) {
    return mayBuzz(this.view, id);
  }

  answer(_: string, given: string[]) {
    const moment = momentOf(this.view);
    if (this.answered === moment) return; // said once; the news is on its way back
    this.answered = moment;
    this.tell({ type: 'answer', moment, given });
  }

  skip() {
    const moment = momentOf(this.view);
    if (['reveal', 'teach', 'checked'].includes(this.view.phase)) this.tell({ type: 'skip', moment });
  }

  missed(id: string) {
    return this.rounds.filter((r) => this.lost[id]?.includes(r.id));
  }

  records(): Records {
    return {};
  }
}
