import type { Key } from '../i18n';

/** Reads what someone is studying: books, slides, notes and photos of pages. All of it happens on their own computer. */
export type Part = { name: string; text: string };
export type Book = { name: string; parts: Part[] };

export class ReadError extends Error {
  constructor(readonly why: Extract<Key, 'badFile' | 'emptyFile' | 'lockedFile' | 'photoPdf' | 'bigFile'>) {
    super(why);
  }
}

/** For the window where files are chosen. */
export const ACCEPTS = '.pdf,.epub,.docx,.pptx,.odt,.txt,.md,.csv,.tsv,.html,.htm,image/*';
const LARGEST = 150e6;
const LARGEST_TEXT = 40e6; // of one page inside a zipped book

type Progress = (share: number) => void;

export async function readFiles(files: File[], lang: string, progress: Progress = () => {}): Promise<Book> {
  const parts: Part[] = [];
  for (const [i, file] of files.entries()) parts.push(...(await readFile(file, lang, (share) => progress((i + share) / files.length))));
  const full = parts.map((p) => ({ name: p.name.trim(), text: tidy(p.text) })).filter((p) => p.text.length > 1);
  if (!full.length) throw new ReadError('emptyFile');
  return { name: files[0].name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').trim(), parts: full };
}

async function readFile(file: File, lang: string, progress: Progress): Promise<Part[]> {
  if (file.size > LARGEST) throw new ReadError('bigFile');
  const kind = file.name.toLowerCase().split('.').pop() ?? '';
  try {
    if (file.type.startsWith('image/')) return [{ name: file.name, text: await readPhoto(file, lang, progress) }];
    if (kind === 'pdf' || file.type === 'application/pdf') return await readPdf(new Uint8Array(await file.arrayBuffer()), progress);
    if (['epub', 'docx', 'pptx', 'odt'].includes(kind)) return await readZip(new Uint8Array(await file.arrayBuffer()), kind);
    if (['txt', 'md', 'csv', 'tsv', 'html', 'htm'].includes(kind) || file.type.startsWith('text/')) {
      const text = decode(new Uint8Array(await file.arrayBuffer()));
      return [{ name: file.name, text: kind.startsWith('htm') ? pageText(parse(text, 'text/html').body) : kind === 'csv' ? text.replace(/^("?)([^",;\n]+)\1[,;]\s*/gm, '$2\t') : text }];
    }
  } catch (error) {
    if (error instanceof ReadError) throw error;
    if ((error as Error)?.name === 'PasswordException') throw new ReadError('lockedFile');
    console.warn('Could not read the file:', error);
  }
  throw new ReadError('badFile');
}

const decode = (bytes: Uint8Array) => {
  const text = new TextDecoder('utf-8').decode(bytes);
  return text.includes('\ufffd') ? new TextDecoder('windows-1252').decode(bytes) : text; // older Windows notes
};

export function tidy(text: string) {
  return text.normalize('NFC').replace(/\r\n?/g, '\n').replace(/\u00ad/g, '').replace(/[\u00a0\u2000-\u200a\u202f]/g, ' ')
    .replace(/[\u200b-\u200f\ufeff]/g, '').replace(/ +/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

// ---------- PDF

async function readPdf(data: Uint8Array, progress: Progress): Promise<Part[]> {
  const [pdfjs, { default: worker }] = await Promise.all([import('pdfjs-dist'), import('pdfjs-dist/build/pdf.worker.min.mjs?url')]);
  pdfjs.GlobalWorkerOptions.workerSrc = worker;
  const loading = pdfjs.getDocument({ data });
  try {
    const pdf = await loading.promise;
    const parts: Part[] = [];
    for (let n = 1; n <= pdf.numPages; n++) {
      const page = await pdf.getPage(n);
      const { items } = await page.getTextContent();
      parts.push({ name: String(n), text: lines(items as PdfPiece[]) });
      page.cleanup();
      progress(n / pdf.numPages);
    }
    if (parts.reduce((sum, p) => sum + p.text.length, 0) < 20 * parts.length) throw new ReadError('photoPdf');
    return parts;
  } finally {
    void loading.destroy();
  }
}

type PdfPiece = { str?: string; hasEOL?: boolean; transform?: number[]; height?: number };

/** Puts the pieces of a page together, with an empty line where there is a wider gap between two lines. */
export function lines(pieces: PdfPiece[]) {
  let text = '';
  let last: number | null = null;
  for (const { str = '', hasEOL, transform, height = 0 } of pieces) {
    const y = transform?.[5];
    if (str.trim() && y !== undefined) {
      if (last !== null && text.endsWith('\n') && Math.abs(last - y) > Math.max(height, 6) * 1.75) text += '\n';
      last = y;
    }
    text += str + (hasEOL ? '\n' : '');
  }
  return text;
}

// ---------- Books, documents and slides: zipped pages

async function readZip(data: Uint8Array, kind: string): Promise<Part[]> {
  const { unzipSync } = await import('fflate');
  const files = unzipSync(data, { filter: (f) => /\.(xml|x?html?|opf|rels)$/i.test(f.name) && f.originalSize < LARGEST_TEXT });
  const open = (name: string) => (files[name] ? decode(files[name]) : null);
  const xml = (name: string) => {
    const text = open(name);
    return text === null ? null : parse(text, 'application/xml');
  };
  if (kind === 'epub') return readEpub(xml, open);
  if (kind === 'docx') return byHeading(all(need(xml('word/document.xml')), 'p').map((p) => ({ text: wordText(p), heading: /^(heading|t.{1,2}tulo|title)/i.test(all(p, 'pStyle')[0]?.getAttribute('w:val') ?? '') })));
  if (kind === 'odt') return byHeading(all(need(xml('content.xml')), 'p', 'h').map((p) => ({ text: p.textContent ?? '', heading: p.localName === 'h' })));
  const slides = Object.keys(files).filter((f) => /^ppt\/slides\/slide\d+\.xml$/.test(f)).sort((a, b) => number(a) - number(b));
  return slides.map((f) => ({ name: String(number(f)), text: all(need(xml(f)), 'p').map(wordText).join('\n') }));
}

const number = (name: string) => Number(name.match(/(\d+)\.xml$/)![1]);
const need = <T>(thing: T | null): T => {
  if (thing === null) throw new ReadError('badFile');
  return thing;
};
const parse = (text: string, type: DOMParserSupportedType) => new DOMParser().parseFromString(text, type);
const all = (from: Document | Element, ...names: string[]) => [...from.getElementsByTagName('*')].filter((e) => names.includes(e.localName));
const wordText = (p: Element) => all(p, 't', 'tab', 'br').map((e) => (e.localName === 't' ? e.textContent : e.localName === 'tab' ? '\t' : '\n')).join('');

/** Starts a new part at every heading, if there are any. */
function byHeading(paragraphs: { text: string; heading: boolean }[]) {
  const parts: Part[] = [];
  for (const { text, heading } of paragraphs) {
    if (!text.trim()) continue;
    if (heading || !parts.length) parts.push({ name: text.trim().slice(0, 60), text: '' });
    parts[parts.length - 1].text += text + '\n\n';
  }
  return parts;
}

function readEpub(xml: (name: string) => Document | null, open: (name: string) => string | null): Part[] {
  const locks = xml('META-INF/encryption.xml');
  if (locks && all(locks, 'CipherReference').some((e) => /\.x?html?$/i.test(e.getAttribute('URI') ?? ''))) throw new ReadError('lockedFile');
  const main = need(all(need(xml('META-INF/container.xml')), 'rootfile')[0]?.getAttribute('full-path') ?? null);
  const book = need(xml(main));
  const places = new Map(all(book, 'item').map((e) => [e.getAttribute('id'), e.getAttribute('href') ?? '']));
  const parts: Part[] = [];
  for (const ref of all(book, 'itemref')) {
    const href = places.get(ref.getAttribute('idref'));
    const page = href && open(decodeURIComponent(new URL(href, `http://book/${main}`).pathname.slice(1)));
    if (!page) continue;
    const { body } = parse(page, 'text/html');
    const text = pageText(body);
    if (text.trim().length < 200) continue; // covers and title pages
    const name = body.querySelector('h1, h2, h3')?.textContent?.replace(/\s+/g, ' ').trim();
    parts.push({ name: (name || text.trim().split('\n')[0]).slice(0, 60), text });
  }
  return parts;
}

const BLOCKS = new Set('address article aside blockquote body dd div dl dt figcaption footer h1 h2 h3 h4 h5 h6 header li main ol p pre section table tr ul'.split(' '));
const SKIPPED = new Set('script style nav noscript svg math button sup'.split(' '));

function pageText(from: Node): string {
  let text = '';
  for (const child of from.childNodes) {
    if (child.nodeType === 3) text += child.nodeValue!.replace(/\s+/g, ' ');
    if (child.nodeType !== 1) continue;
    const name = (child as Element).localName;
    if (SKIPPED.has(name)) continue;
    if (name === 'br') text += '\n';
    else if (name === 'td' || name === 'th') text += pageText(child).trim() + '\t';
    else if (name === 'tr' || name === 'li') text += '\n' + pageText(child).trim() + '\n';
    else text += BLOCKS.has(name) ? `\n\n${pageText(child)}\n\n` : pageText(child);
  }
  return text;
}

// ---------- Photos of pages

async function readPhoto(file: File, lang: string, progress: Progress) {
  const [{ createWorker }, { default: workerPath }] = await Promise.all([import('tesseract.js'), import('tesseract.js/dist/worker.min.js?url')]);
  const here = new URL('ocr/', document.baseURI).href;
  // Pages in the other language are read too, only a little less well.
  const worker = await createWorker(lang === 'es' ? 'spa' : 'eng', 1, {
    workerPath: new URL(workerPath, document.baseURI).href, workerBlobURL: false, corePath: here + 'tesseract-core-simd-lstm.wasm.js', langPath: here.slice(0, -1),
    logger: (m) => m.status === 'recognizing text' && progress(m.progress),
  });
  try {
    return (await worker.recognize(await smaller(file))).data.text;
  } finally {
    void worker.terminate();
  }
}

/** Phones take far larger photos than are needed to read a page, and slow computers would take minutes. */
async function smaller(file: File) {
  const picture = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, 2200 / Math.max(picture.width, picture.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(picture.width * scale);
  canvas.height = Math.round(picture.height * scale);
  canvas.getContext('2d')!.drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();
  return canvas;
}
