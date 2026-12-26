import type { StageEvent } from './stage/layout';

export type WarmUpStep = 'colours' | 'slam' | 'grab' | 'sign' | 'done';
const COLOURS = 4;

/** What a new player practises, one thing after another. */
export class WarmUp {
  step: WarmUpStep = 'colours';
  /** The coloured buttons touched so far. */
  readonly found = new Set<string>();

  /** Call once per picture. `thumb`: a thumbs up is being held. */
  see(events: StageEvent[], thumb: boolean) {
    const did = (type: StageEvent['type']) => events.some((e) => e.type === type && (e.type !== 'drop' || e.slot !== null));
    if (this.step === 'colours') {
      for (const e of events) if (e.type === 'choose') this.found.add(e.id);
      if (this.found.size === COLOURS) this.step = 'slam';
    } else if (this.step === 'slam' && did('press')) this.step = 'grab';
    else if (this.step === 'grab' && did('drop')) this.step = 'sign';
    else if (this.step === 'sign' && thumb) this.step = 'done';
  }

  skip() {
    this.step = 'done';
  }
}
