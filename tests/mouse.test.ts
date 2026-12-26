import { beforeEach, expect, it } from 'vitest';
import { KEY_DELAY_MS, MouseInput } from '../src/input/mouse';
import { BUZZER } from '../src/stage/layout';

let target: EventTarget;
let mouse: MouseInput;
const send = (type: string, props: object = {}) => target.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), props));
beforeEach(() => {
  target = new EventTarget();
  mouse = new MouseInput(target, (x, y) => ({ x: x / 100, y: y / 100 }));
});

it('moves with the pointer and grabs while pressed', () => {
  send('pointermove', { clientX: 30, clientY: 60 });
  expect(mouse.state()).toMatchObject({ visible: true, x: 0.3, y: 0.6, grabbing: false });
  send('pointerdown', { clientX: 30, clientY: 60, button: 0 });
  expect(mouse.state().grabbing).toBe(true);
  send('pointerup', { button: 0 });
  expect(mouse.state().grabbing).toBe(false);
});
it('Space slams the buzzer once, 250 ms after the key', () => {
  const before = performance.now();
  send('keydown', { code: 'Space' });
  const { slam } = mouse.state();
  expect(KEY_DELAY_MS).toBe(250);
  expect(slam!.x).toBe(BUZZER.x);
  expect(slam!.t - before).toBeGreaterThanOrEqual(249);
  expect(slam!.t - before).toBeLessThan(400);
  expect(mouse.state().slam).toBeNull();
});
it('holding Space down does not repeat', () => {
  send('keydown', { code: 'Space', repeat: true });
  expect(mouse.state().slam).toBeNull();
});
it('stops listening', () => {
  mouse.stop();
  send('keydown', { code: 'Space' });
  expect(mouse.state().slam).toBeNull();
});
it('Space does not also press a focused button', () => {
  const e = Object.assign(new Event('keydown', { cancelable: true }), { code: 'Space' });
  target.dispatchEvent(e);
  expect(e.defaultPrevented).toBe(true);
});
it('number keys make finger signs once, and Enter a thumbs up', () => {
  send('keydown', { code: 'Digit3' });
  expect(mouse.state().sign).toEqual({ name: 'three', ms: Infinity });
  expect(mouse.state().sign).toBeNull();
  send('keydown', { code: 'Enter' });
  expect(mouse.state().sign?.name).toBe('thumbsUp');
});
it('a key slam remembers when the key really went down', () => {
  send('keydown', { code: 'Space' });
  const { slam } = mouse.state();
  expect(slam!.t - slam!.pressedAt!).toBeCloseTo(KEY_DELAY_MS, 0);
});
