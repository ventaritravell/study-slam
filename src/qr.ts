import qrcode from 'qrcode-generator';

const EDGE = 4; // the white border that scanners need

/** Draws an address as a QR code, one dot per square. The page makes it larger. */
export function drawQr(canvas: HTMLCanvasElement, text: string) {
  const code = qrcode(0, 'M');
  code.addData(text);
  code.make();
  const count = code.getModuleCount();
  canvas.width = canvas.height = count + EDGE * 2;
  const c = canvas.getContext('2d')!;
  c.fillStyle = '#fff';
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.fillStyle = '#04101f';
  for (let y = 0; y < count; y++) for (let x = 0; x < count; x++) if (code.isDark(y, x)) c.fillRect(x + EDGE, y + EDGE, 1, 1);
}
