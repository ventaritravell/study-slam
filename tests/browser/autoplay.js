// Plays a whole match with mouse and keys, for checking the page without a person.
// In the page's console: (await import('/tests/browser/autoplay.js')).play()
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const key = (code) => dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true }));
const text = (selector) => document.querySelector(selector).textContent;
const pointer = (type, x, y) =>
  dispatchEvent(new PointerEvent(type, { clientX: x * innerWidth, clientY: y * innerHeight, button: 0, bubbles: true }));

/** Drags between two places given as shares of the window. */
export async function drag(x, y, toX, toY) {
  pointer('pointermove', x, y);
  await wait(60);
  pointer('pointerdown', x, y);
  for (let k = 0; k <= 1; k += 0.1) {
    pointer('pointermove', x + (toX - x) * k, y + (toY - y) * k);
    await wait(16);
  }
  pointer('pointerup', toX, toY);
  await wait(60);
}

export const log = [];
/** `reply` is called when it is this player's turn. */
export async function play(reply = () => key('Digit' + (1 + Math.floor(Math.random() * 3)))) {
  log.length = 0;
  let last = '';
  while (document.querySelector('#end').hidden) {
    const now = [text('.prompt .kicker'), text('.prompt h2'), text('.prompt .detail')].join(' | ');
    if (now !== last) {
      log.push(`${now} | ${[...document.querySelectorAll('.scores b')].map((b) => b.textContent)}`);
      last = now;
      if (/Slam when|Slam to steal/.test(now)) {
        await wait(200);
        key('Space');
      } else if (/Click its button|Fill the frames/.test(now)) {
        await wait(250);
        await reply(now);
        await wait(100);
        key('Space'); // sends what is chosen
      } else if (!/Read it|quicker|may steal/.test(now)) {
        await wait(900);
        key('Space');
      }
    }
    await wait(50);
  }
  log.push('END ' + document.querySelector('#end').innerText);
  return log;
}
