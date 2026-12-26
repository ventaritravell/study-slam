import { beforeEach, expect, it } from 'vitest';
import { KEY_DELAY_MS, MouseInput } from '../src/input/mouse';
import { BUZZER, World, colourPads } from '../src/stage/layout';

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
/** What the table hears when the mouse is pressed and let go here, before the next picture. */
const click = (clientX: number, clientY: number, props: object = {}) => {
  send('pointerdown', { clientX, clientY, button: 0, ...props });
  send('pointerup', { button: 0 });
};
it('a click on the red button hits it, even when it is quicker than a picture', () => {
  const world = new World();
  world.update(mouse.state(), 0, 0);
  click(50, 82);
  expect(world.update(mouse.state(), 0, 16)).toEqual([expect.objectContaining({ type: 'press' })]);
  expect(world.update(mouse.state(), 0, 32)).toEqual([]);
});
it('a click is timed like a key', () => {
  click(50, 82);
  const { slam } = mouse.state();
  expect(slam!.t - slam!.pressedAt!).toBeCloseTo(KEY_DELAY_MS, 0);
});
it('a quick click on each coloured button chooses it, and red sends', () => {
  const world = new World();
  world.pads = colourPads(4);
  for (const pad of world.pads) {
    click(pad.x * 100, 82);
    expect(world.update(mouse.state(), 0, 16)).toEqual([{ type: 'choose', id: pad.id }]);
    expect(world.update(mouse.state(), 0, 32)).toEqual([]);
  }
  click(50, 82);
  expect(world.update(mouse.state(), 0, 48)).toEqual([expect.objectContaining({ type: 'press' })]);
});
it('a button held down chooses once', () => {
  const world = new World();
  world.pads = colourPads(4);
  send('pointerdown', { clientX: world.pads[1].x * 100, clientY: 82, button: 0 });
  expect(world.update(mouse.state(), 0, 16)).toHaveLength(1);
  expect(world.update(mouse.state(), 0, 32)).toEqual([]);
});
it('a click above the table hits nothing', () => {
  click(50, 40);
  expect(mouse.state().slam).toBeNull();
});
it('a click on something of the page, such as Leave, does not reach the table behind it', () => {
  const page = new EventTarget();
  const over = new MouseInput(page, (x, y) => ({ x: x / 100, y: y / 100 }));
  const e = Object.assign(new Event('pointerdown'), { clientX: 90, clientY: 90, button: 0 });
  Object.defineProperty(e, 'target', { value: { tagName: 'BUTTON', closest: () => ({}) } });
  page.dispatchEvent(e);
  expect(over.state()).toMatchObject({ slam: null, grabbing: false });
});
it('a click on an answer on the big screen chooses it, like its number key', () => {
  const page = new EventTarget();
  const over = new MouseInput(page, (x, y) => ({ x: x / 100, y: y / 100 }), (x) => (x === 60 ? 3 : 0));
  const press = (clientX: number) => page.dispatchEvent(Object.assign(new Event('pointerdown'), { clientX, clientY: 40, button: 0 }));
  press(60);
  expect(over.state()).toMatchObject({ slam: null, sign: { name: 'three', ms: Infinity } });
  press(20);
  expect(over.state().sign).toBeNull();
});
it('clicks made while the picture was stuck all count, in order', () => {
  click(12, 82);
  click(50, 82);
  expect([mouse.state().slam?.x, mouse.state().slam?.x, mouse.state().slam]).toEqual([0.12, 0.5, null]);
});
it('a left click counts while another button of the mouse is down or stuck', () => {
  // The browser then sends no pointerdown or pointerup, only a move that names the button.
  const world = new World();
  send('pointerdown', { clientX: 50, clientY: 82, button: 3, buttons: 8 });
  expect(mouse.state()).toMatchObject({ slam: null, grabbing: false });
  send('pointermove', { clientX: 50, clientY: 82, button: 0, buttons: 9 });
  const pressed = mouse.state();
  expect(pressed.grabbing).toBe(true);
  expect(world.update(pressed, 0, 16)).toEqual([expect.objectContaining({ type: 'press' })]);
  send('pointermove', { clientX: 51, clientY: 82, button: -1, buttons: 9 });
  expect(mouse.state()).toMatchObject({ slam: null, grabbing: true });
  send('pointermove', { clientX: 51, clientY: 82, button: 0, buttons: 8 });
  expect(mouse.state()).toMatchObject({ slam: null, grabbing: false });
});
it('leaves the keys alone while someone types', () => {
  for (const tagName of ['INPUT', 'TEXTAREA', 'SELECT', 'SUMMARY']) {
    const e = Object.assign(new Event('keydown', { cancelable: true }), { code: 'Space' });
    Object.defineProperty(e, 'target', { value: { tagName } });
    target.dispatchEvent(e);
    expect([tagName, e.defaultPrevented, mouse.state().slam]).toEqual([tagName, false, null]);
  }
});
