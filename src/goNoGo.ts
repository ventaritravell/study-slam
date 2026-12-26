import type { StageEvent } from './stage/layout';

export type GoNoGoView = {
  step: 'slams' | 'grabs' | 'calm' | 'done';
  round: number;
  prompting: boolean;
  slams: number;
  grabs: number;
  accidents: number;
  secondsLeft: number;
  /** Middle value of the times from prompt to slam. */
  reactionMs: number;
  passed: boolean;
};

const ROUNDS = 20;
const NEEDED = 18;
const MAX_ACCIDENTS = 1;
const LIMIT = { slams: 3000, grabs: 8000 };
const CALM_MS = 120000;
const LONGEST_STEP_MS = 250; // a longer pause means the page was hidden, which is not playing

/** Decides whether hand controls are good enough: 20 slams, 20 blocks, then two minutes without slamming. */
export class GoNoGo {
  readonly view: GoNoGoView = {
    step: 'slams', round: 0, prompting: false, slams: 0, grabs: 0, accidents: 0, secondsLeft: 0, reactionMs: 0, passed: false,
  };
  private changeAt = 0;
  private promptedAt = 0;
  private lastT = 0;
  private calmLeft = CALM_MS;
  private reactions: number[] = [];

  start(tMs: number) {
    this.lastT = tMs;
    this.rest(tMs);
  }

  update(tMs: number, events: StageEvent[], slammed: boolean, visible = true) {
    const v = this.view;
    if (v.step === 'done') return;
    const step = tMs - this.lastT;
    this.lastT = tMs;
    v.secondsLeft = Math.ceil(this.calmLeft / 1000);
    if (!v.prompting) {
      if (tMs >= this.changeAt) {
        v.prompting = true;
        this.promptedAt = tMs;
        if (v.step !== 'calm') this.changeAt = tMs + LIMIT[v.step];
      }
      return;
    }
    if (v.step === 'calm') {
      if (slammed) v.accidents++;
      if (visible && step <= LONGEST_STEP_MS) this.calmLeft -= step;
      if (this.calmLeft <= 0) this.finish();
      return;
    }
    const press = events.find((e) => e.type === 'press' && e.t >= this.promptedAt);
    if (v.step === 'slams' && press?.type === 'press') {
      v.slams++;
      this.reactions.push(press.t - this.promptedAt);
      const sorted = [...this.reactions].sort((a, b) => a - b);
      v.reactionMs = Math.round(sorted[Math.floor(sorted.length / 2)]);
    } else if (v.step === 'grabs' && events.some((e) => e.type === 'drop' && e.slot !== null)) v.grabs++;
    else if (tMs < this.changeAt) return;
    v.round++;
    if (v.round === ROUNDS) {
      v.round = 0;
      v.step = v.step === 'slams' ? 'grabs' : 'calm';
    }
    this.rest(tMs);
  }

  /** A pause before each prompt, uneven so players react instead of keeping a rhythm. */
  private rest(tMs: number) {
    this.view.prompting = false;
    const newPart = this.view.round === 0;
    this.changeAt = tMs + (newPart ? 3500 : 800 + ((this.view.round * 37) % 5) * 200);
  }

  private finish() {
    const v = this.view;
    v.prompting = false;
    v.step = 'done';
    v.passed = v.slams >= NEEDED && v.grabs >= NEEDED && v.accidents <= MAX_ACCIDENTS;
  }
}
