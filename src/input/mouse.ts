import { NO_HAND, type HandState, type SignName, type Slam } from '../hands/types';
import { BUZZER } from '../stage/layout';

/** A key is quicker than swinging a hand, so key buzzes are stamped later. A first guess, still to be tuned. */
export const KEY_DELAY_MS = 250;

const SIGN_KEYS: Record<string, SignName> = {
  Digit1: 'one', Digit2: 'two', Digit3: 'three', Digit4: 'four',
  Numpad1: 'one', Numpad2: 'two', Numpad3: 'three', Numpad4: 'four',
  Enter: 'thumbsUp',
};

/** What the hand on screen does for each sign: thumb, index, middle, ring, little. */
const SHAPES: Record<SignName, number[]> = {
  one: [1, 0, 1, 1, 1], two: [1, 0, 0, 1, 1], three: [1, 0, 0, 0, 1], four: [1, 0, 0, 0, 0], thumbsUp: [0, 1, 1, 1, 1],
};

/** Mouse and keyboard in place of a hand: hold the button to grab, Space to slam, 1 to 4 and Enter for signs. */
export class MouseInput {
  private x = 0.5;
  private y = 0.4;
  private grabbing = false;
  private slam: Slam | null = null;
  private sign: SignName | null = null;
  private shown: { name: SignName; until: number } | null = null;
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
      const sign = SIGN_KEYS[e.code];
      const on = (e.target as Element | null)?.tagName;
      if (on === 'INPUT') return; // someone is typing
      const onButton = on === 'BUTTON';
      if (e.code !== 'Space' && !sign) return;
      if (sign === 'thumbsUp' && onButton) return; // Enter still works buttons for people who use the keyboard
      e.preventDefault(); // Space would also press a focused button
      if (e.repeat) return;
      if (sign) {
        this.sign = sign;
        this.shown = { name: sign, until: performance.now() + 700 };
      }
      else this.slam = { t: performance.now() + KEY_DELAY_MS, x: BUZZER.x, pressedAt: performance.now() };
    });
  }

  /** The current state. A slam or sign is handed over once. */
  state(): HandState {
    const { x, y, grabbing, slam, sign } = this;
    this.slam = this.sign = null;
    const curl = grabbing ? 1 : 0;
    const show = !grabbing && this.shown && performance.now() < this.shown.until ? this.shown.name : null;
    return {
      ...NO_HAND, visible: true, clicks: true, x, y, curl, grabbing, slam,
      fingers: show ? SHAPES[show] : Array(5).fill(curl),
      sign: sign && { name: sign, ms: Infinity },
    };
  }

  stop() {
    this.listeners.abort();
  }
}
