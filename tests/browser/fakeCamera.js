// For checking the real hand tracker without a person: replaces the webcam with a drawn hand.
// In the page's console: const { hand, glide } = await import('/tests/browser/fakeCamera.js')
const canvas = document.createElement('canvas');
canvas.width = 640;
canvas.height = 480;
const g = canvas.getContext('2d');
export const hand = { x: 320, y: 190, shown: true };
export let stream;

function line(width, ...points) {
  g.lineWidth = width;
  g.beginPath();
  for (let i = 0; i < points.length; i += 2) g.lineTo(points[i], points[i + 1]);
  g.stroke();
}
function paint() {
  requestAnimationFrame(paint);
  g.fillStyle = '#8d9aa5';
  g.fillRect(0, 0, 640, 480);
  if (!hand.shown) return;
  g.save();
  g.translate(hand.x, hand.y);
  g.scale(0.75, 0.75);
  const skin = g.createLinearGradient(-80, 0, 80, 0);
  skin.addColorStop(0, '#d9a07c');
  skin.addColorStop(0.5, '#efbd9a');
  skin.addColorStop(1, '#c98d6a');
  g.strokeStyle = g.fillStyle = skin;
  g.lineCap = g.lineJoin = 'round';
  line(62, 0, 440, 0, 70);
  g.beginPath();
  g.roundRect(-52, -30, 104, 112, 34);
  g.fill();
  line(25, -38, -15, -54, -105);
  line(26, -13, -20, -17, -125);
  line(25, 13, -20, 19, -115);
  line(21, 38, -12, 53, -85);
  line(29, -35, 55, -78, 15, -98, -25);
  g.strokeStyle = '#a86f50';
  for (const [x, y] of [[-46, -60], [-15, -72], [16, -66], [46, -48]]) line(2, x - 9, y, x + 9, y);
  line(3, -40, 20, 0, 8, 35, 14);
  line(3, -30, 60, -12, 30, -30, 5);
  g.restore();
}
paint();
navigator.mediaDevices.getUserMedia = async () => (stream = canvas.captureStream(30));

/** Moves the hand to a height, starting and stopping smoothly like an arm. */
export async function glide(to, ms) {
  const from = hand.y;
  const began = performance.now();
  for (let k = 0; k < 1; ) {
    await new Promise(requestAnimationFrame);
    k = Math.min(1, (performance.now() - began) / ms);
    hand.y = from + (to - from) * (10 * k ** 3 - 15 * k ** 4 + 6 * k ** 5);
  }
}
