import type { Round, Shown } from '../quiz/types';

export type Player = { id: string; name: string; ghost?: boolean };
export type Phase = 'read' | 'buzz' | 'answer' | 'steal' | 'reveal' | 'teach' | 'followup' | 'checked' | 'end';
export type Outcome = 'right' | 'wrong' | 'nobody';
/** How someone did on a question: time to buzz, and whether the answer was right. */
export type Records = Record<string, { ms: number; right: boolean }>;

export type MatchView = {
  phase: Phase;
  index: number;
  /** What is being asked now: the question, or its follow-up. */
  task: Shown | null;
  /** When this phase began and ends. For buzz and steal, `openedAt` is when buzzers went live. */
  openedAt: number;
  endsAt: number;
  askedTo: string | null;
  outcome: Outcome | null;
  /** Who gave the last answer, and what they put. */
  by: string | null;
  given: string[];
  points: number;
  learner: string | null;
  teacher: string | null;
  /** Who slammed too soon a moment ago. */
  early: string | null;
  scores: Record<string, number>;
};

/** What the stage needs from a match, whether it is run here or on a friend's computer. */
export type Game = Pick<Match, 'view' | 'players' | 'rounds' | 'round' | 'buzz' | 'mayBuzz' | 'answer' | 'skip' | 'tick' | 'missed' | 'records'>;

export const mayBuzz = (v: MatchView, id: string) => v.phase === 'buzz' || (v.phase === 'steal' && id !== v.learner);

export const TIMES = {
  buzz: 15000, steal: 5000, pick: 12000, sort: 15000, teach: 20000, checked: 3500, earlyLock: 500, noSkip: 800,
};
const POINTS = { first: 100, steal: 50, followup: 50 };
const MAX_TEACH = 3;

/**
 * The rules of a match, with no screen, camera or network. Everything that happens comes in through
 * buzz, answer, skip and tick, always with the time. Times are in ms on one shared clock.
 */
export class Match {
  readonly view: MatchView;
  private buzzes = new Map<string, number>();
  private decideAt = Infinity;
  private lockedUntil = new Map<string, number>();
  private missedBy = new Map<string, Round[]>();
  private kept = new Map<string, Records>();
  private reaction = 0;
  private stealing = false;
  private taught = 0;
  private alone: boolean;

  /** `waitMs`: after the first buzz arrives, how long to wait for a quicker one that is still on its way. */
  constructor(readonly players: Player[], readonly rounds: Round[], private waitMs = 400) {
    this.alone = players.filter((p) => !p.ghost).length === 1;
    this.view = {
      phase: 'read', index: 0, task: null, openedAt: 0, endsAt: 0, askedTo: null, outcome: null, by: null, given: [],
      points: 0, learner: null, teacher: null, early: null, scores: Object.fromEntries(players.map((p) => [p.id, 0])),
    };
  }

  get round() {
    return this.rounds[this.view.index];
  }

  start(t: number) {
    this.ask(0, t);
  }

  /** `pressedAt` is when the player slammed, `t` is when we heard about it. */
  buzz(id: string, pressedAt: number, t: number) {
    const v = this.view;
    if (!this.mayBuzz(id) && v.phase !== 'read') return;
    if (v.phase === 'read' || pressedAt < v.openedAt) {
      v.early = id;
      this.lockedUntil.set(id, Math.max(pressedAt, v.phase === 'read' ? t : v.openedAt) + TIMES.earlyLock);
      return;
    }
    if (pressedAt < (this.lockedUntil.get(id) ?? -Infinity)) return;
    // A key is stamped later than it was pressed, so only what is heard after the end is too late.
    if (this.buzzes.has(id) || (pressedAt > v.endsAt && t > v.endsAt)) return;
    this.buzzes.set(id, pressedAt);
    this.decideAt = Math.min(this.decideAt, t + this.waitMs);
  }

  mayBuzz(id: string) {
    return mayBuzz(this.view, id);
  }

  answer(id: string, given: string[], t: number) {
    const v = this.view;
    if (!v.task || id !== v.askedTo || (v.phase !== 'answer' && v.phase !== 'followup')) return;
    const { right } = v.task;
    const correct = given.length === right.length && given.every((g, i) => g === right[i]);
    v.by = id;
    v.given = given;
    v.askedTo = null;
    v.outcome = correct ? 'right' : 'wrong';
    v.points = 0;

    if (v.phase === 'followup') {
      if (correct) {
        this.score(id, POINTS.followup);
        if (v.teacher) this.score(v.teacher, POINTS.followup);
      }
      this.go('checked', t, TIMES.checked);
      return;
    }
    if (!this.stealing) {
      const kept = this.kept.get(id) ?? {};
      this.kept.set(id, { ...kept, [this.round.id]: { ms: Math.round(this.reaction), right: correct } });
    }
    if (correct) {
      this.score(id, this.stealing ? POINTS.steal : POINTS.first);
      if (this.stealing) v.teacher = id;
      this.reveal(t);
      return;
    }
    this.miss(id);
    if (this.stealing || this.players.length === 1) {
      this.reveal(t);
      return;
    }
    v.learner = id;
    this.stealing = true;
    this.open('steal', t, TIMES.steal);
  }

  /** Moves on from an explanation. Ignored for a moment, so the slam that led here does not skip it. */
  skip(id: string, t: number) {
    const v = this.view;
    if (t - v.openedAt < TIMES.noSkip) return;
    if (v.phase === 'teach' ? id === v.learner || id === v.teacher : v.phase === 'reveal' || v.phase === 'checked') {
      this.next(t);
    }
  }

  tick(t: number) {
    const v = this.view;
    if (v.early && t >= (this.lockedUntil.get(v.early) ?? 0)) v.early = null;
    if (v.phase === 'end') return;
    if (t >= this.decideAt) {
      const [first] = [...this.buzzes].sort((a, b) => a[1] - b[1]);
      this.reaction = first[1] - v.openedAt;
      this.giveTurn(first[0], 'answer', t);
    } else if (t >= v.endsAt && this.buzzes.size === 0) this.next(t);
  }

  /** Questions this player did not get right, whoever else did. */
  missed(id: string): Round[] {
    return this.missedBy.get(id) ?? [];
  }

  records(id: string): Records {
    return this.kept.get(id) ?? {};
  }

  /** What follows when the time for a phase is up, or it is skipped. */
  private next(t: number) {
    const v = this.view;
    switch (v.phase) {
      case 'read':
        return this.open('buzz', t, TIMES.buzz);
      case 'buzz':
        v.outcome = 'nobody';
        return this.reveal(t);
      case 'steal':
        v.outcome = 'wrong';
        return this.reveal(t);
      case 'answer':
      case 'followup':
        return this.answer(v.askedTo!, [], t);
      case 'reveal': {
        const learner = this.players.find((p) => p.id === v.learner);
        if (learner && !learner.ghost && this.alone) return this.giveTurn(learner.id, 'followup', t);
        const teacher = this.players.find((p) => p.id === v.teacher);
        if (learner && teacher && !learner.ghost && !teacher.ghost && this.taught < MAX_TEACH) {
          this.taught++;
          return this.go('teach', t, TIMES.teach);
        }
        return this.ask(v.index + 1, t);
      }
      case 'teach':
        return this.giveTurn(v.learner!, 'followup', t);
      case 'checked':
        return this.ask(v.index + 1, t);
    }
  }

  private ask(index: number, t: number) {
    const v = this.view;
    Object.assign(v, { learner: null, teacher: null, outcome: null, by: null, given: [], askedTo: null, points: 0 });
    this.stealing = false;
    if (index >= this.rounds.length) return this.go('end', t, Infinity);
    v.index = index;
    v.task = this.round.main;
    this.go('read', t, readingTime(v.task.text, 1200, 6000));
  }

  private open(phase: 'buzz' | 'steal', t: number, ms: number) {
    this.go(phase, t, ms);
  }

  private giveTurn(id: string, phase: 'answer' | 'followup', t: number) {
    const v = this.view;
    if (phase === 'followup') {
      v.task = this.round.next;
      // A ghost can be the one who stole the point, but it teaches nobody.
      if (this.players.find((p) => p.id === v.teacher)?.ghost) v.teacher = null;
    }
    v.askedTo = id;
    v.outcome = null;
    const extra = phase === 'followup' ? readingTime(v.task!.text, 0, 4000) : 0;
    this.go(phase, t, TIMES[v.task!.kind] + extra);
  }

  private reveal(t: number) {
    for (const { id } of this.players) if (this.view.outcome !== 'right' || this.view.by !== id) this.miss(id);
    this.view.askedTo = null;
    // Playing alone, any miss deserves the follow-up, also one while stealing from the ghost.
    if (this.alone && this.view.outcome === 'wrong' && this.view.by) {
      const by = this.players.find((p) => p.id === this.view.by);
      if (by && !by.ghost) this.view.learner = by.id;
    }
    this.go('reveal', t, readingTime(this.round.why, 3000, 10000));
  }

  private go(phase: Phase, t: number, ms: number) {
    this.buzzes.clear();
    this.decideAt = Infinity;
    Object.assign(this.view, { phase, openedAt: t, endsAt: t + ms });
  }

  private score(id: string, points: number) {
    this.view.scores[id] += points;
    this.view.points = points;
  }

  private miss(id: string) {
    const list = this.missedBy.get(id) ?? [];
    if (!list.includes(this.round)) this.missedBy.set(id, [...list, this.round]);
  }
}

function readingTime(text: { en: string; es: string }, base: number, most: number) {
  return Math.min(most, base + 50 * Math.max(text.en.length, text.es.length));
}
