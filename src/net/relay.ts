import type { Link } from './room';

/** A place where anyone can post to a topic and everyone listening to it hears it. */
export type Board = {
  publish(topic: string, bytes: Uint8Array<ArrayBuffer>): void;
  subscribe(topic: string, hear: (bytes: Uint8Array<ArrayBuffer>) => void): Promise<void>;
  close(): void;
};

/** Free public message servers. Everything goes through both, so the game goes on when one of them fails. */
export const SERVERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
const HELLO_MS = 700;
/** Time for a last word to leave before the line is cut. */
const LAST_WORD_MS = 400;

type Note = { from: string; n: number; kind: 'hello' | 'welcome' | 'data' | 'bye'; body?: unknown };

/** Opens a line to the public servers. It works as long as one of them does. */
export async function publicBoard(): Promise<Board> {
  const { default: mqtt } = await import('mqtt');
  const clients = SERVERS.map((url) => mqtt.connect(url, { connectTimeout: 8000, reconnectPeriod: 2000, resubscribe: false }));
  const ears = new Map<string, { hear: (bytes: Uint8Array<ArrayBuffer>) => void; ready: () => void }>();
  const ask = (client: (typeof clients)[number], topic: string) =>
    client.subscribeAsync(topic, { qos: 1 }).then(() => ears.get(topic)?.ready(), () => {}); // asked again on the next connection
  for (const client of clients) {
    client.on('error', () => {}); // it tries again by itself
    client.on('connect', () => [...ears.keys()].forEach((topic) => ask(client, topic)));
    client.on('message', (topic, bytes) => ears.get(topic)?.hear(new Uint8Array(bytes)));
  }
  return {
    publish: (topic, bytes) => {
      for (const client of clients) if (client.connected) client.publish(topic, bytes as never, { qos: 1 });
    },
    /** Done as soon as one server listens. */
    subscribe: (topic, hear) => new Promise<void>((ready) => {
      ears.set(topic, { hear, ready });
      for (const client of clients) if (client.connected) ask(client, topic);
    }),
    close: () => clients.forEach((client) => client.end(true)),
  };
}

/**
 * The servers are public, so everything is locked with a key made from the room code, and the topic does not give the code
 * away. Making the key is slow on purpose: guessing codes takes too long to be worth it.
 */
async function lockFor(code: string) {
  const text = new TextEncoder();
  const secret = await crypto.subtle.importKey('raw', text.encode(code), 'PBKDF2', false, ['deriveBits']);
  const bits = new Uint8Array(await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: text.encode('study-slam room'), iterations: 200000 }, secret, 512,
  ));
  const key = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
  return {
    topic: 'study-slam/' + Array.from(bits.slice(32, 48), (b) => b.toString(16).padStart(2, '0')).join(''),
    async lock(note: Note) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const hidden = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, text.encode(JSON.stringify(note))));
      const bytes = new Uint8Array(12 + hidden.length);
      bytes.set(iv);
      bytes.set(hidden, 12);
      return bytes;
    },
    /** Null for anything that was not locked with this room's code. */
    async unlock(bytes: Uint8Array<ArrayBuffer>): Promise<Note | null> {
      try {
        const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12) }, key, bytes.slice(12));
        return JSON.parse(new TextDecoder().decode(plain)) as Note;
      } catch {
        return null;
      }
    },
  };
}
type Lock = Awaited<ReturnType<typeof lockFor>>;

/** One side of a line. `say` posts to the other side, `take` gets what they post. */
function lineOver(board: Board, lock: Lock, to: string, from: string) {
  let said = 0;
  let last = 0;
  let open = true;
  let posting = Promise.resolve(); // locking takes time, and the order has to stay
  const early: unknown[] = [];
  let hear: ((message: unknown) => void) | null = null;
  const say = (kind: Note['kind'], body?: unknown) => {
    const note: Note = { from, n: ++said, kind, body };
    posting = posting.then(async () => board.publish(to, await lock.lock(note)));
  };
  const link: Link = {
    send: (message) => open && say('data', message),
    close: () => {
      if (open) say('bye');
      open = false;
    },
    get onMessage() {
      return hear ?? (() => {});
    },
    set onMessage(listener) {
      hear = listener;
      early.splice(0).forEach(listener);
    },
    onClose: () => {},
    liveEveryMs: 120, // these servers are free and shared by everyone
  };
  return {
    link, say,
    take({ n, kind, body }: Note) {
      if (n <= last) return; // the other server's copy
      last = n;
      if (!open) return;
      if (kind === 'data') hear ? hear(body) : early.push(body);
      if (kind === 'bye') {
        open = false;
        link.onClose();
      }
    },
  };
}

/** Hears notes one at a time, in the order in which they came. */
function inTurn(lock: Lock, take: (note: Note) => void) {
  let turn = Promise.resolve();
  return (bytes: Uint8Array<ArrayBuffer>) => {
    turn = turn.then(async () => {
      const note = await lock.unlock(bytes);
      if (note) take(note);
    });
  };
}

/** The room's side: `arrive` is called with a line to each friend who comes this way. */
export async function listen(code: string, arrive: (link: Link) => void, board?: Board): Promise<{ close(): void }> {
  const [there, lock] = await Promise.all([board ?? publicBoard(), lockFor(code)]);
  const lines = new Map<string, ReturnType<typeof lineOver>>();
  await there.subscribe(`${lock.topic}/room`, inTurn(lock, (note) => {
    let line = lines.get(note.from);
    if (!line) {
      if (note.kind !== 'hello') return;
      line = lineOver(there, lock, `${lock.topic}/${note.from}`, 'room');
      lines.set(note.from, line);
      arrive(line.link);
    }
    if (note.kind === 'hello') line.say('welcome'); // again if they ask again: the first may be lost
    line.take(note);
  }));
  return {
    close: () => {
      for (const { link } of lines.values()) link.close();
      setTimeout(() => there.close(), LAST_WORD_MS);
    },
  };
}

/** A friend's side. Fails if the room does not answer in time. */
export async function dial(code: string, waitMs: number, board?: Board): Promise<{ link: Link; close(): void }> {
  const [there, lock] = await Promise.all([board ?? publicBoard(), lockFor(code)]);
  const me = crypto.randomUUID();
  const line = lineOver(there, lock, `${lock.topic}/room`, me);
  let again: ReturnType<typeof setInterval> | undefined;
  let late: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      new Promise((_, fail) => (late = setTimeout(() => fail(new Error('took too long')), waitMs))),
      new Promise<void>((done, fail) => {
        there.subscribe(`${lock.topic}/${me}`, inTurn(lock, (note) => {
          if (note.kind === 'welcome') done();
          line.take(note);
        })).then(() => {
          line.say('hello');
          again = setInterval(() => line.say('hello'), HELLO_MS);
        }, fail);
      }),
    ]);
  } catch (error) {
    there.close();
    throw error;
  } finally {
    clearInterval(again);
    clearTimeout(late);
  }
  return {
    link: line.link,
    close: () => {
      line.link.close();
      setTimeout(() => there.close(), LAST_WORD_MS);
    },
  };
}
