import type { HandState, Slam } from '../hands/types';
import { BUZZER } from '../stage/layout';

/** A key is quicker than swinging a hand, so key buzzes are stamped later. Tuned with the owner in stage 1. */
export const KEY_DELAY_MS = 250;

/** Mouse and keyboard in place of a hand: move, hold the button to grab, Space to slam the buzzer. */
export class MouseInput {
  private x = 0.5;
  private y = 0.4;
  private grabbing = false;
  private slam: Slam | null = null;
  private listeners = new AbortController();

  constructor(target: EventTarget, toStage: (clientX: number, clientY: number) => { x: number; y: number }) {
    const on = <E extends Event>(type: string, handle: (e: E) => void) =>
      target.addEventListener(type, handle as EventListener, { signal: this.listeners.signal });
    const move = (e: PointerEvent) => Object.assign(this, toStage(e.clientX, e.clientY));
    on<PointerEvent>('pointermove', move);
    on<PointerEvent>('pointerdown', (e) => {
      if (e.button !== 0) return;
      move(e);
      this.grabbing = true;
    });
    on('pointerup', () => (this.grabbing = false));
    on('pointercancel', () => (this.grabbing = false));
    on<KeyboardEvent>('keydown', (e) => {
      if (e.code !== 'Space') return;
      e.preventDefault(); // Space would also press a focused button
      if (e.repeat) return;
      this.slam = { t: performance.now() + KEY_DELAY_MS, x: BUZZER.x };
    });
  }

  /** The current state. A slam is handed over once. */
  state(): HandState {
    const { x, y, grabbing, slam } = this;
    this.slam = null;
    return { visible: true, x, y, curl: grabbing ? 1 : 0, grabbing, slam };
  }

  stop() {
    this.listeners.abort();
  }
}
