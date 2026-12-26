import { DEFAULT, tidyCharacter, type Character } from '../character';
import type { Key } from '../i18n';
import { Match, type Game, type Player } from '../match/match';
import type { Round } from '../quiz/types';
import { FriendMatch, play, snapshot, type Move, type Snapshot } from './friendMatch';
import { Outbox, pack, tidyPacket, unpack, type Live, type Packet } from './live';

/** A line to one friend's computer. */
export type Link = {
  send(message: unknown): void;
  close(): void;
  onMessage: (message: unknown) => void;
  onClose: () => void;
  /** How often hands may be sent over this line, in ms. */
  liveEveryMs?: number;
  /** Whether it is still busy with earlier messages. */
  busy?(): boolean;
};

export type Member = { id: string; name: string; ready: boolean; here: boolean; look: Character };
export type Refusal = Extract<Key, 'roomFull' | 'roomPlaying'>;

type ToHost = Move | { type: 'hello'; name: string; token: string; look?: Character } | { type: 'live'; live: Packet } | { type: 'ready'; ready: boolean } | { type: 'ping' };
type ToFriend =
  | { type: 'room'; you: string; members: Member[]; quiz?: string }
  | { type: 'refused'; why: Refusal }
  | { type: 'start'; players: Player[]; rounds: Round[] }
  | { type: 'news'; news: Snapshot }
  | { type: 'live'; id: string; live: Packet }
  | { type: 'ping' };

/** What the page does when something changes. */
export type RoomEvents = { changed(): void; started(match: Game, me: string): void; lost(why: Key): void; seen?(id: string, live: Live): void };

export const MOST = 4;
const PING_MS = 2000;
const SILENT_MS = 9000;
const NAME_LENGTH = 14;

export const tidyName = (name: unknown) => String(name ?? '').replace(/\s+/g, ' ').trim().slice(0, NAME_LENGTH).trim();

type Seat = Member & { token: string; link: Link | null; heard: number; outbox: Outbox };

/** The room on the computer of whoever created it. It is the referee: it runs the match and tells everyone. */
export class HostRoom {
  readonly host = true;
  readonly me = 'p1';
  match: Match | null = null;
  private seats: Seat[];
  private about = '';
  private told = '';
  private pinged = 0;
  private made = 1;

  constructor(name: string, private events: RoomEvents, private now: () => number, look = DEFAULT) {
    this.seats = [{ id: this.me, name: tidyName(name), ready: false, here: true, look, token: '', link: null, heard: 0, outbox: new Outbox() }];
  }

  /** The name of the quiz they will play, or '' for flags and countries. */
  get quiz() {
    return this.about;
  }
  set quiz(name: string) {
    if (name === this.about) return;
    this.about = name;
    this.tellRoom();
  }

  get members(): Member[] {
    return this.seats.map(({ id, name, ready, here, look }) => ({ id, name, ready, here, look }));
  }

  private get playing() {
    return this.match !== null && this.match.view.phase !== 'end';
  }

  get canStart() {
    return !this.playing && this.seats.length > 1 && this.seats.every((s) => s.ready && s.here);
  }

  /** Someone's computer has connected. They come in once they say who they are. */
  accept(link: Link) {
    let seat: Seat | undefined;
    link.onMessage = (raw) => {
      const message = read<ToHost>(raw);
      if (!message) return;
      if (!seat) {
        if (message.type === 'hello') seat = this.welcome(link, tidyName(message.name), String(message.token), tidyCharacter(message.look));
        return;
      }
      if (seat.link !== link) return; // they have come back on another line
      seat.heard = this.now();
      if (message.type === 'ready') {
        seat.ready = message.ready === true;
        this.tellRoom();
      } else if ((message.type === 'buzz' || message.type === 'answer' || message.type === 'skip') && this.match) {
        play(this.match, seat.id, message, this.now());
        this.tellMatch();
      } else if (message.type === 'live') {
        const live = tidyPacket(message.live);
        if (live) this.pass(seat.id, live);
      }
    };
    link.onClose = () => {
      if (seat?.link === link) this.drop(seat);
    };
  }

  private welcome(link: Link, name: string, token: string, look: Character) {
    const known = token ? this.seats.find((s) => s.token === token && !s.here) : undefined;
    const why: Refusal | null = known ? null : this.playing ? 'roomPlaying' : this.seats.length >= MOST ? 'roomFull' : null;
    if (why) {
      send(link, { type: 'refused', why });
      setTimeout(() => link.close(), 500); // lets the message out first
      return;
    }
    const seat: Seat = known ?? { id: 'p' + ++this.made, name: '', ready: false, here: true, look, token, link, heard: 0, outbox: new Outbox() };
    Object.assign(seat, { link, here: true, ready: false, look, heard: this.now(), outbox: new Outbox() });
    if (!known) {
      const taken = (n: string) => this.seats.some((s) => s.name.toLowerCase() === n.toLowerCase());
      const plain = name || '?';
      seat.name = plain;
      for (let i = 2; taken(seat.name); i++) seat.name = `${plain} ${i}`;
      this.seats.push(seat);
    }
    this.tellRoom();
    if (known && this.playing) {
      send(link, { type: 'start', players: this.match!.players, rounds: this.match!.rounds });
      send(link, { type: 'news', news: snapshot(this.match!, this.now()) });
    }
    return seat;
  }

  private drop(seat: Seat) {
    const { link } = seat;
    Object.assign(seat, { link: null, here: false, ready: false });
    link?.close();
    if (!this.playing) this.seats = this.seats.filter((s) => s.here); // during a match their score waits for them
    this.tellRoom();
  }

  setReady(ready: boolean) {
    if (this.seats[0].ready === ready) return;
    this.seats[0].ready = ready;
    this.tellRoom();
  }

  /** Shows friends this player's hands and table. */
  show(live: Live) {
    this.pass(this.me, pack(live));
  }

  private pass(id: string, packet: Packet) {
    for (const seat of this.seats) if (seat.link && seat.id !== id) seat.outbox.put(id, packet);
    if (id !== this.me) this.events.seen?.(id, unpack(packet));
  }

  start(rounds: Round[]) {
    if (!this.canStart) return;
    const t = this.now();
    const players = this.seats.map(({ id, name }) => ({ id, name }));
    this.match = new Match(players, rounds);
    this.match.start(t);
    for (const { link } of this.seats) if (link) send(link, { type: 'start', players, rounds });
    this.told = '';
    this.tellMatch();
    this.events.started(this.match, this.me);
  }

  /** Runs many times a second, also while the page is hidden: friends are waiting. */
  tick() {
    const t = this.now();
    if (this.match) {
      this.match.tick(t);
      this.tellMatch();
      if (!this.playing && this.seats.some((s) => !s.here)) {
        this.seats = this.seats.filter((s) => s.here);
        this.tellRoom();
      }
    }
    if (t - this.pinged >= PING_MS) {
      this.pinged = t;
      for (const { link } of this.seats) if (link) send(link, { type: 'ping' });
    }
    for (const { link, outbox } of this.seats) if (link) outbox.flush(t, link, (id, live) => send(link, { type: 'live', id, live }));
    for (const seat of [...this.seats]) if (seat.link && t - seat.heard > SILENT_MS) this.drop(seat);
  }

  leave() {
    for (const { link } of this.seats) link?.close();
  }

  private tellRoom() {
    const { members } = this;
    for (const { id, link } of this.seats) if (link) send(link, { type: 'room', you: id, members, quiz: this.about });
    this.events.changed();
  }

  /** Tells everyone, but only when something has changed. */
  private tellMatch() {
    const now = JSON.stringify(this.match!.view);
    if (now === this.told) return;
    this.told = now;
    const news = snapshot(this.match!, this.now());
    for (const { link } of this.seats) if (link) send(link, { type: 'news', news });
  }
}

/** The room as seen by someone who joined it. */
export class FriendRoom {
  readonly host = false;
  readonly canStart = false;
  me = '';
  members: Member[] = [];
  quiz = '';
  match: FriendMatch | null = null;
  private ready = false;
  private heard: number;
  private pinged = 0;
  private over = false;
  private outbox = new Outbox();

  constructor(name: string, token: string, private link: Link, private events: RoomEvents, private now: () => number, look = DEFAULT) {
    this.heard = now();
    link.onMessage = (raw) => this.hear(raw);
    link.onClose = () => this.end('roomClosed');
    send(link, { type: 'hello', name: tidyName(name), token, look });
  }

  private hear(raw: unknown) {
    const message = read<ToFriend>(raw);
    if (!message || this.over) return;
    this.heard = this.now();
    if (message.type === 'refused') this.end(message.why === 'roomFull' ? 'roomFull' : 'roomPlaying');
    if (message.type === 'room') {
      const first = !this.me;
      this.me = message.you;
      this.members = message.members;
      this.quiz = String(message.quiz ?? '').slice(0, 40);
      if (first && this.ready) send(this.link, { type: 'ready', ready: true });
      this.events.changed();
    }
    if (message.type === 'start') {
      this.match = new FriendMatch(message.players, message.rounds, (move) => send(this.link, move));
      this.events.started(this.match, this.me);
    }
    if (message.type === 'live') {
      const live = tidyPacket(message.live);
      if (live && message.id !== this.me) this.events.seen?.(String(message.id), unpack(live));
    }
    if (message.type === 'news') this.match?.take(message.news, this.me, this.now());
  }

  setReady(ready: boolean) {
    if (this.ready === ready) return;
    this.ready = ready;
    if (this.me) send(this.link, { type: 'ready', ready });
  }

  /** Shows friends this player's hands and table. */
  show(live: Live) {
    if (this.me) this.outbox.put(this.me, pack(live));
  }

  tick() {
    const t = this.now();
    if (this.over) return;
    this.outbox.flush(t, this.link, (_, live) => send(this.link, { type: 'live', live }));
    if (t - this.pinged >= PING_MS) {
      this.pinged = t;
      send(this.link, { type: 'ping' });
    }
    if (t - this.heard > SILENT_MS) this.end('roomClosed');
  }

  leave() {
    this.over = true;
    this.link.close();
  }

  private end(why: Key) {
    if (this.over) return;
    this.leave();
    if (this.match && this.match.view.phase !== 'end') this.match.stop();
    this.events.lost(why);
  }
}

export type Room = HostRoom | FriendRoom;

/** Text is sent, so a strange message can only ever be text. */
const send = (link: Link, message: ToHost | ToFriend) => link.send(JSON.stringify(message));

function read<T>(raw: unknown): T | null {
  try {
    const message: unknown = JSON.parse(String(raw));
    return message && typeof message === 'object' ? (message as T) : null;
  } catch {
    return null;
  }
}
