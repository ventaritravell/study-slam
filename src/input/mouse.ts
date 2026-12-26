import { NO_HAND, type HandState, type SignName, type Slam } from '../hands/types';
import { BUZZER, CLICK_NEAR } from '../stage/layout';

/** A key or a click is quicker than swinging a hand, so these buzzes are stamped later. A first guess, still to be tuned. */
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

/** Mouse and keyboard in place of a hand: a click hits what is on the table, holding it grabs, Space slams, 1 to 4 and Enter for signs. */
export class MouseInput {
  private x = 0.74; // not in front of the friend across the table
  private y = 0.4;
  private grabbing = false;
  /** Not handed over yet. More than one when the picture was stuck for a moment. */
  private slams: Slam[] = [];
  private sign: SignName | null = null;
  private shown: { name: SignName; until: number } | null = null;
  private listeners = new AbortController();

  /** `tileAt`: the number of the answer on the big screen at a point, or 0. */
  constructor(
    target: EventTarget, toStage: (clientX: number, clientY: number) => { x: number; y: number },
    tileAt: (clientX: number, clientY: number) => number = () => 0,
  ) {
    const on = <E extends Event>(type: string, handle: (e: E) => void) =>
      target.addEventListener(type, handle as EventListener, { signal: this.listeners.signal });
    const move = (e: PointerEvent) => Object.assign(this, toStage(e.clientX, e.clientY));
    const press = (e: PointerEvent) => {
      if (e.button !== 0 || (e.target as Element | null)?.closest?.('button, input, a')) return;
      move(e);
      this.grabbing = true;
      const tile = tileAt(e.clientX, e.clientY);
      if (tile) this.sign = SIGN_KEYS[`Digit${tile}`];
      // Kept until the next picture: a quick click is over before that.
      if (this.y > CLICK_NEAR) this.hit(this.x);
    };
    on<PointerEvent>('pointerdown', press);
    on<PointerEvent>('pointermove', (e) => {
      // While another button is down, or stuck, the left one is only told about in a move.
      if (e.button === 0 && e.buttons & 1) return press(e);
      if (e.button === 0) this.grabbing = false;
      move(e);
    });
    on('pointerup', () => (this.grabbing = false));
    on('pointercancel', () => (this.grabbing = false));
    on<KeyboardEvent>('keydown', (e) => {
      const sign = SIGN_KEYS[e.code];
      const on = (e.target as Element | null)?.tagName;
      if (on && ['INPUT', 'TEXTAREA', 'SELECT', 'SUMMARY'].includes(on)) return; // someone is typing
      const onButton = on === 'BUTTON';
      if (e.code !== 'Space' && !sign) return;
      if (sign === 'thumbsUp' && onButton) return; // Enter still works buttons for people who use the keyboard
      e.preventDefault(); // Space would also press a focused button
      if (e.repeat) return;
      if (sign) {
        this.sign = sign;
        this.shown = { name: sign, until: performance.now() + 700 };
      }
      else this.hit(BUZZER.x);
    });
  }

  private hit(x: number) {
    const now = performance.now();
    this.slams.push({ t: now + KEY_DELAY_MS, x, pressedAt: now });
  }

  /** The current state. A slam or sign is handed over once. */
  state(): HandState {
    const { x, y, grabbing, sign } = this;
    const slam = this.slams.shift() ?? null;
    this.sign = null;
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
