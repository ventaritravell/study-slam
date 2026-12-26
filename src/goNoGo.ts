import type { StageEvent } from './stage/layout';

export type GoNoGoView = {
  step: 'slams' | 'grabs' | 'calm' | 'done';
  round: number;
  prompting: boolean;
  slams: number;
  grabs: number;
  accidents: number;
  secondsLeft: number;
  passed: boolean;
};

const ROUNDS = 20;
const NEEDED = 18;
const MAX_ACCIDENTS = 1;
const LIMIT = { slams: 3000, grabs: 8000, calm: 120000 };

/** Decides whether hand controls are good enough: 20 slams, 20 blocks, then two minutes without slamming. */
export class GoNoGo {
  readonly view: GoNoGoView = {
    step: 'slams', round: 0, prompting: false, slams: 0, grabs: 0, accidents: 0, secondsLeft: 0, passed: false,
  };
  private changeAt = 0;

  start(tMs: number) {
    this.rest(tMs);
  }

  update(tMs: number, events: StageEvent[], slammed: boolean) {
    const v = this.view;
    if (v.step === 'done') return;
    v.secondsLeft = Math.max(0, Math.ceil((this.changeAt - tMs) / 1000));
    if (!v.prompting) {
      if (tMs >= this.changeAt) {
        v.prompting = true;
        this.changeAt = tMs + LIMIT[v.step];
      }
      return;
    }
    if (v.step === 'calm') {
      if (slammed) v.accidents++;
      if (tMs >= this.changeAt) this.finish();
      return;
    }
    const success = events.some((e) => (v.step === 'slams' ? e.type === 'press' : e.type === 'drop' && e.inSlot));
    if (success) v[v.step]++;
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
