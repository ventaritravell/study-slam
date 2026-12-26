// For checking the real hand tracker without a person: replaces the webcam with a drawn hand.
// In the page's console: const { hand, glide } = await import('/tests/browser/fakeCamera.js')
const canvas = document.createElement('canvas');
canvas.width = 640;
canvas.height = 480;
const g = canvas.getContext('2d');
/** `up`: which fingers are straight, from thumb to little finger. */
export const hand = { x: 320, y: 190, shown: true, up: [1, 1, 1, 1, 1], turn: 0 };
/** The other hand, drawn as its mirror image. */
export const other = { x: 480, y: 220, shown: false, up: [1, 1, 1, 1, 1], turn: 0 };
export let stream;
/** Photos of real hands instead of the drawing: [{ image, x, y, height, mirror }]. */
export const photos = [];
/** Google's own pictures for testing its hand tracker, such as 'victory' or 'thumb_up'. */
export async function photo(name) {
  const file = await fetch(`https://storage.googleapis.com/mediapipe-assets/${name}.jpg`);
  if (!file.ok) throw new Error(`${name}: ${file.status}`);
  return createImageBitmap(await file.blob());
}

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
  for (const { image, x, y, height, mirror } of photos) {
    const width = (image.width / image.height) * height;
    g.save();
    g.translate(x, y);
    if (mirror) g.scale(-1, 1);
    g.drawImage(image, -width / 2, -height / 2, width, height);
    g.restore();
  }
  if (photos.length) return;
  draw(hand, 1);
  draw(other, -1);
}
function draw(hand, side) {
  if (!hand.shown) return;
  g.save();
  g.translate(hand.x, hand.y);
  g.rotate(hand.turn);
  g.scale(0.7 * side, 0.7);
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
  const fingers = [[25, -38, -15, -54, -105], [26, -13, -20, -17, -125], [25, 13, -20, 19, -115], [21, 38, -12, 53, -85]];
  const folded = [];
  fingers.forEach(([w, x, y, x2, y2], i) => (hand.up[i + 1] ? line(w, x, y, x2, y2) : folded.push([w, x, y])));
  // Folded fingers: seen from the front, curled down over the palm.
  for (const [w, x, y] of folded) {
    g.strokeStyle = '#a86f50';
    line(w + 5, x, y - 6, x * 0.92, y + 44);
    g.strokeStyle = skin;
    line(w, x, y - 6, x * 0.92, y + 44);
  }
  if (hand.up[0]) line(29, -35, 55, -78, 15, -98, -25);
  else {
    g.strokeStyle = '#a86f50';
    line(32, -38, 62, -22, 38, 16, 34);
    g.strokeStyle = skin;
    line(27, -38, 62, -22, 38, 16, 34);
  }
  g.strokeStyle = '#a86f50';
  [[-46, -60], [-15, -72], [16, -66], [46, -48]].forEach(([x, y], i) => hand.up[i + 1] && line(2, x - 9, y, x + 9, y));
  line(3, -40, 20, 0, 8, 35, 14);
  line(3, -30, 60, -12, 30, -30, 5);
  g.restore();
}
paint();
navigator.mediaDevices.getUserMedia = async () => (stream = canvas.captureStream(30));

const thisHand = hand;
/** Moves the hand to a height, starting and stopping smoothly like an arm. */
export async function glide(to, ms, hand = thisHand) {
  const from = hand.y;
  const began = performance.now();
  for (let k = 0; k < 1; ) {
    await new Promise(requestAnimationFrame);
    k = Math.min(1, (performance.now() - began) / ms);
    hand.y = from + (to - from) * (10 * k ** 3 - 15 * k ** 4 + 6 * k ** 5);
  }
}
