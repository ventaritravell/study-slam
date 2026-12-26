// Two players answer: for looking at long questions. In two.html's console, once a match is on.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const press = (frame, code) => frame.contentWindow.dispatchEvent(new frame.contentWindow.KeyboardEvent('keydown', { code, bubbles: true }));
export async function answer(frame, digit) {
  press(frame, 'Space');
  await wait(700);
  press(frame, 'Digit' + digit);
  await wait(300);
  press(frame, 'Space');
}
/** Creates a room in frame a, joins from b, and starts with the mouse. */
export async function meet() {
  const frames = ['a', 'b'].map((id) => document.getElementById(id));
  const [a, b] = frames.map((f) => (s) => f.contentDocument.querySelector(s));
  const until = async (ready) => { for (let i = 0; i < 80 && !ready(); i++) await wait(250); };
  a('#friends').click(); a('#name').value = 'Ana'; a('#create').click();
  await until(() => a('.room .code').textContent.trim());
  b('#friends').click(); b('#name').value = 'Bo'; b('#code').value = a('.room .code').textContent.trim(); b('#join').click();
  await until(() => a('.people').children.length > 1);
  a('#roomMouse').click(); b('#roomMouse').click();
  await until(() => !a('#startRoom').disabled);
  a('#startRoom').click();
  return frames;
}
