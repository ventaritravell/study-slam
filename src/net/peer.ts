import type { DataConnection, Peer } from 'peerjs';
import type { Key } from '../i18n';
import type { Link } from './room';

/** No letters or numbers that look alike, because codes get read out loud. */
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const CODE_LENGTH = 6;
const PREFIX = 'study-slam-';
const WAIT_MS = 20000;

export const tidyCode = (text: string) => text.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, CODE_LENGTH);
export const newCode = () =>
  Array.from(crypto.getRandomValues(new Uint32Array(CODE_LENGTH)), (n) => LETTERS[n % LETTERS.length]).join('');

/** Something went wrong, with the text that explains it. */
export class RoomError extends Error {
  constructor(readonly why: Key) {
    super(why);
  }
}

/**
 * PeerJS introduces two computers to each other by room code. From then on the game talks directly between them.
 * Its free relay helps when a network blocks that.
 */
export async function meet(id?: string): Promise<Peer> {
  const { Peer } = await import('peerjs');
  const peer = id ? new Peer(id, { debug: 0 }) : new Peer({ debug: 0 });
  await within(new Promise<void>((done, fail) => {
    peer.once('open', () => done());
    peer.once('error', fail);
  }), peer);
  return peer;
}

/** Losing the introduction service does not touch those who are connected already. Come back for the next one. */
export function stay(peer: Peer) {
  peer.on('disconnected', () => setTimeout(() => !peer.destroyed && peer.disconnected && peer.reconnect(), 1500));
  peer.on('error', (error) => console.warn('Room:', error.type));
}

/** Opens a room. `arrive` is called with a line to each friend who comes in. */
export async function openRoom(arrive: (link: Link) => void): Promise<{ code: string; close(): void }> {
  for (let tries = 0; ; tries++) {
    const code = newCode();
    try {
      const peer = await meet(PREFIX + code);
      peer.on('connection', (line) => line.on('open', () => arrive(linkOver(line))));
      stay(peer);
      return { code, close: () => peer.destroy() };
    } catch (error) {
      if ((error as { type?: string }).type !== 'unavailable-id' || tries > 3) throw new RoomError('noConnection');
    }
  }
}

export async function joinRoom(code: string): Promise<{ link: Link; close(): void }> {
  try {
    const peer = await meet();
    const line = peer.connect(PREFIX + code, { reliable: true });
    await within(new Promise<void>((done, fail) => {
      line.once('open', () => done());
      line.once('error', fail);
      peer.once('error', fail);
    }), peer);
    peer.on('error', (error) => console.warn('Room:', error.type));
    return { link: linkOver(line), close: () => peer.destroy() };
  } catch (error) {
    throw new RoomError((error as { type?: string }).type === 'peer-unavailable' ? 'noRoom' : 'noConnection');
  }
}

/** Waits for a while, and tidies up if it fails. */
export async function within(what: Promise<void>, peer: Peer) {
  let timer: ReturnType<typeof setTimeout>;
  try {
    await Promise.race([what, new Promise((_, fail) => (timer = setTimeout(() => fail(new Error('took too long')), WAIT_MS)))]);
  } catch (error) {
    peer.destroy();
    throw error;
  } finally {
    clearTimeout(timer!);
  }
}

function linkOver(line: DataConnection): Link {
  // What arrives before the room listens is kept, so a quick first word is not lost.
  const early: unknown[] = [];
  let hear: ((message: unknown) => void) | null = null;
  const link: Link = {
    send: (message) => line.open && void line.send(message),
    close: () => line.close(),
    get onMessage() {
      return hear ?? (() => {});
    },
    set onMessage(listener) {
      hear = listener;
      early.splice(0).forEach(listener);
    },
    onClose: () => {},
  };
  line.on('data', (message) => (hear ? hear(message) : early.push(message)));
  line.on('close', () => link.onClose());
  line.on('error', () => link.onClose());
  return link;
}
