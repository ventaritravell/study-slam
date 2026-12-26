/** Flag pictures from flag-icons (MIT). Flag emoji are no use: Windows does not show them. */
const files = import.meta.glob<string>('/node_modules/flag-icons/flags/4x3/*.svg', { query: '?raw', import: 'default' });
const pictures = new Map<string, HTMLImageElement>();

/** Loads these flags. One that fails is left out, and its name is shown instead. */
export async function loadFlags(codes: string[]) {
  await Promise.allSettled(
    codes.map(async (code) => {
      const drawing = await files[`/node_modules/flag-icons/flags/4x3/${code}.svg`]();
      const picture = new Image();
      // Some browsers only paint a drawing that says how big it is.
      picture.src = URL.createObjectURL(new Blob([drawing.replace('<svg ', '<svg width="640" height="480" ')], { type: 'image/svg+xml' }));
      await picture.decode();
      pictures.set(code, picture);
    }),
  );
}

/** How many are ready, so that something painted too early is painted again. */
export const flagsReady = () => pictures.size;

/** Paints a flag around a point, `wide` across. Says no if its picture is missing. */
export function drawFlag(c: CanvasRenderingContext2D, code: string, x: number, y: number, wide: number) {
  const picture = pictures.get(code);
  if (!picture) return false;
  const high = wide * 0.75;
  c.save();
  c.beginPath();
  c.roundRect(x - wide / 2, y - high / 2, wide, high, 14);
  c.clip();
  c.drawImage(picture, x - wide / 2, y - high / 2, wide, high);
  c.restore();
  if (code === 'np') return true; // the only one that is not a rectangle
  c.save();
  c.strokeStyle = '#04101f';
  c.lineWidth = 6;
  c.beginPath();
  c.roundRect(x - wide / 2, y - high / 2, wide, high, 14);
  c.stroke();
  c.restore();
  return true;
}

export const hasFlag = (code: string) => `/node_modules/flag-icons/flags/4x3/${code}.svg` in files;
