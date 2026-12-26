import type { HandState, Sign, SignName } from '../hands/types';
import { t as say, type Key, type Lang } from '../i18n';
import type { Round, Shown } from '../quiz/types';
import type { BoardView, Tile } from '../stage/board';
import { colourPads } from '../stage/layout';
import type { StageEvent, World } from '../stage/layout';
import { Ghost } from './ghost';
import { Match, type Game, type Player, type Records } from './match';

const ME = 'me';
const GHOST = 'ghost';
const THUMB_HOLD_MS = 500;
const SORT_SETTLE_MS = 1000;
const FINGERS: Partial<Record<SignName, number>> = { one: 1, two: 2, three: 3, four: 4 };

/** Each player's own colour, in the order they joined. */
export const PLAYER_COLOURS = ['#ffd23f', '#4fe0d8', '#ff9166', '#c9a2ff'];

export type Score = { name: string; points: number; active: boolean; colour: string; away: boolean };
export type Hud = BoardView & { scores: Score[] };
/** Who is playing here, and in which match. The ghost is there only when playing alone. */
export type Table = { match: Game; me: string; ghost?: Ghost };

export const alone = (rounds: Round[], records: Records): Table & { match: Match } => ({
  match: new Match([{ id: ME, name: ME }, { id: GHOST, name: GHOST, ghost: true }], rounds, 200),
  me: ME,
  ghost: new Ghost(GHOST, records),
});

/** Puts a match on the stage: which blocks are out, what a hand does to them, and what the page says. */
export class MatchScene {
  readonly match: Game;
  readonly me: string;
  /** Friends whose connection dropped. */
  away = new Set<string>();
  /** Where a friend who is sorting has the blocks now. */
  private watched: { x: number; y: number }[] = [];
  buzzerUp = true;
  buzzerLit = false;
  lang: Lang = 'en';
  private ghost?: Ghost;
  private shown = '';
  private now = 0;
  private last = 0;
  private paused = 0;
  private fullSince = Infinity;
  private order = '';
  private padsFor = '';
  private chosen = 0;

  constructor(private world: World, { match, me, ghost }: Table) {
    this.match = match;
    this.me = me;
    this.ghost = ghost;
  }

  start(t: number) {
    this.last = this.now = t;
    if (this.ghost) (this.match as Match).start(t); // with friends, the room starts it for everyone
    this.arrange();
  }

  /** `sign` is the sign the player is making with a hand that holds nothing. */
  update({ sign }: Pick<HandState, 'sign'>, events: StageEvent[], t: number) {
    // A hidden page stops sending pictures. Alone, the match waits for the player to come back. Friends do not wait.
    const stuck = this.ghost && t - this.last > 500;
    if (stuck) this.paused += t - this.last;
    // What was pressed meanwhile was pressed on the last picture, not before it.
    const earliest = stuck ? this.now : -Infinity;
    const when = (real: number) => Math.max(real - this.paused, earliest);
    this.last = t;
    this.now = t - this.paused;
    const { match, now } = this;

    for (const e of events) {
      if (e.type === 'press') this.press(when(e.t), e.pressedAt === undefined ? undefined : when(e.pressedAt));
      if (e.type === 'choose' && this.myTurn) this.choose(Number(e.id));
    }
    if (this.myTurn) this.keys(sign);
    else if (sign?.name === 'thumbsUp' && this.heldHere(sign.ms) && sign.ms >= THUMB_HOLD_MS) match.skip(this.me, now);
    if (this.myTurn && match.view.task!.kind === 'sort') this.checkOrder();

    if (this.myTurn && match.view.task!.kind === 'pick' && now >= match.view.endsAt) this.send(); // what is lit when time runs out counts

    if (this.ghost) this.ghost.update(match as Match, now);
    match.tick(now);
    this.arrange();
  }

  /** A friend moved their blocks: they move here too while it is their turn. */
  watch(id: string, blocks: { x: number; y: number }[]) {
    if (id === this.match.view.askedTo) this.watched = blocks;
  }

  private get myTurn() {
    return this.match.view.askedTo === this.me;
  }

  private press(t: number, pressedAt = t) {
    const v = this.match.view;
    if (this.myTurn && v.task!.kind === 'pick') return this.send();
    if (v.phase === 'read' || this.match.mayBuzz(this.me)) this.match.buzz(this.me, pressedAt < v.openedAt ? pressedAt : t, this.now);
    else this.match.skip(this.me, this.now);
  }

  /** Whether a sign was started after this moment of the match began. */
  private heldHere(ms: number) {
    return ms === Infinity || this.now - ms >= this.match.view.openedAt;
  }

  /** Number keys. Fingers held up do not answer: a hand on its way to a button often looks like a number. */
  private keys(sign: Sign | null) {
    const number = keyNumber(sign);
    if (number) this.choose(number);
  }

  /** Lights up an answer. It can change until it is sent. */
  private choose(number: number) {
    const { task } = this.match.view;
    if (task?.kind === 'pick' && task.options[number - 1]) this.chosen = number;
  }

  private send() {
    const option = this.match.view.task!.options[this.chosen - 1];
    if (option) this.match.answer(this.me, [option.id], this.now);
  }

  /** Accepts a full row once it has been left alone for a moment, or when time is up. */
  private checkOrder() {
    const row = this.world.inSlots();
    const order = row.join();
    const holding = [...this.world.blocks.values()].some((b) => b.held || b.flying);
    if (order !== this.order || holding || row.includes(null)) {
      this.order = order;
      this.fullSince = row.includes(null) || holding ? Infinity : this.now;
      if (this.fullSince === Infinity) return;
    }
    if (this.now - this.fullSince >= SORT_SETTLE_MS || this.now >= this.match.view.endsAt) this.match.answer(this.me, row.map((id) => optionOf(id!)), this.now);
  }

  /** Puts out the right blocks and frames for this moment. */
  private arrange() {
    const { world, match } = this;
    const v = match.view;
    const answering = v.phase === 'answer' || v.phase === 'followup';
    world.locked = !(answering && this.myTurn);

    // Blocks stay the same objects while the same thing is being asked.
    const about = v.phase === 'read' || v.phase === 'end' || v.phase === 'teach' || !v.task ? '' : `${v.index}${v.task === match.round.next ? 'n' : 'q'}`;
    if (about !== this.shown) {
      this.shown = about;
      world.clear();
      this.order = '';
      this.watched = [];
      this.fullSince = Infinity;
      if (about && v.task!.kind === 'sort') this.putOut(v.task!, about);
    }
    const [picking, sorting] = ['pick', 'sort'].map((kind) => answering && this.myTurn && v.task?.kind === kind);
    if (!answering) this.watched = [];
    const watching = answering && !this.myTurn && v.task?.kind === 'sort' && this.watched.length === world.blocks.size;
    world.slots = sorting || watching ? slotsFor(v.task!) : [];
    // The list stays the same object for one choice, so a hand has to be raised again for the next.
    this.buzzerUp = !sorting && !watching;
    if (!picking) world.pads = [];
    else if (!world.pads.length || this.padsFor !== about) {
      this.padsFor = about;
      this.chosen = 0;
      world.pads = colourPads(v.task!.options.length);
    }
    for (const pad of world.pads) pad.chosen = pad.number === this.chosen;
    this.buzzerLit = match.mayBuzz(this.me) || (picking && this.chosen > 0);

    const over = v.phase === 'reveal' || v.phase === 'checked';
    [...world.blocks].forEach(([id, block], i) => {
      const option = v.task!.options.find((o) => o.id === optionOf(id))!;
      block.look.label = option.label[this.lang];
      if (!(answering && this.myTurn)) {
        Object.assign(block, watching ? this.watched[i] : block.home, { slot: null, flying: null }); // clear of the buzzer, which comes back up
      }
      if (over) {
        const place = v.task!.right.indexOf(option.id);
        block.look.tone = place >= 0 ? 'right' : 'wrong';
        // A sorted answer is shown in its right order.
        Object.assign(block, { x: across(place, v.task!.right.length), y: ROW, slot: null });
      } else {
        block.look.tone = answering && !this.myTurn && !watching ? 'dim' : 'plain';
      }
    });
  }

  private putOut(task: Shown, about: string) {
    task.options.forEach((o, i) => {
      this.world.placeBlock(`${about}:${o.id}`, across(i, task.options.length), ROW, { label: o.label[this.lang] });
    });
  }

  /** The answers on the big screen, which come up once the question has been read. */
  private tiles(lang: Lang): Tile[] {
    const { phase, task, given } = this.match.view;
    if (task?.kind !== 'pick' || phase === 'read') return [];
    const over = phase === 'reveal' || phase === 'teach' || phase === 'checked';
    return task.options.map(({ id, label }, i) => ({
      label: label[lang], flag: label.flag, number: i + 1,
      tone: over && task.right.includes(id) ? 'right' : phase !== 'followup' && given.includes(id) ? 'wrong' : over ? 'dim' : this.myTurn && i + 1 === this.chosen ? 'chosen' : 'plain',
    }));
  }

  /** `keys`: playing with mouse and keyboard, so the help says that instead of fingers. */
  hud(lang: Lang, keys = false): Hud {
    const { match, now } = this;
    const v = match.view;
    const say1 = (key: Key) => say(key, lang);
    const about = (key: Key, id: string | null) => say(key, lang).replace('{name}', () => match.players.find((p) => p.id === id)?.name ?? '');
    const timed = ['buzz', 'steal', 'answer', 'followup', 'teach'].includes(v.phase);
    const hud: Hud = {
      kicker: `${v.index + 1} / ${match.rounds.length}`,
      title: v.task?.text[lang] ?? '',
      detail: '',
      mood: 'ask',
      time: timed ? Math.max(0, (v.endsAt - now) / (v.endsAt - v.openedAt)) : null,
      tiles: this.tiles(lang),
      flag: v.task?.flag,
      scores: match.players.map((p) => ({
        name: this.nameOf(p, lang), points: v.scores[p.id], active: v.askedTo === p.id, colour: this.colourOf(p.id), away: this.away.has(p.id),
      })),
    };
    const how = say1(v.task?.kind === 'sort' ? 'sortHow' : this.chosen ? (keys ? 'sendKeys' : 'sendHow') : keys ? 'pickKeys' : 'pickHow');
    if (v.phase === 'read') hud.detail = say1('getReady');
    if (v.phase === 'buzz') hud.detail = say1('slamWhenYouKnow');
    if (v.phase === 'steal') hud.detail = match.mayBuzz(this.me) ? (this.ghost ? say1('ghostMissed') : about('nameMissed', v.by)) : say1(this.ghost ? 'youMissed' : 'youMissedFriends');
    if (v.phase === 'answer') hud.detail = this.myTurn ? how : this.ghost ? say1('ghostFirst') : about('nameFirst', v.askedTo);
    if (v.phase === 'followup') {
      hud.kicker = this.myTurn ? say1('secondChance') : '';
      hud.detail = this.myTurn ? how : about('secondChanceOf', v.askedTo);
    }
    if (v.phase === 'teach') {
      hud.kicker = hud.title;
      const teaching = v.teacher === this.me;
      const other = match.players.find((p) => p.id === (teaching ? v.learner : v.teacher))!;
      this.headline(hud, say1(teaching ? 'teachThem' : 'teachesYou'), other, lang);
      hud.detail = teaching || v.learner === this.me ? say1('teachHow') : match.round.why[lang];
    }
    if (v.phase === 'reveal' || v.phase === 'checked') {
      const mine = v.by === this.me;
      hud.mood = v.outcome === 'right' && mine ? 'good' : v.outcome === 'right' ? 'plain' : 'bad';
      hud.kicker = hud.title;
      hud.title =
        v.outcome === 'nobody' ? say1('nobody')
        : v.outcome === 'wrong' ? say1(v.phase === 'checked' ? 'nearly' : 'thisIsIt')
        : '';
      if (v.outcome === 'right') this.headline(hud, `${say1(mine ? 'youRight' : 'nameRight')} +${v.points}`, match.players.find((p) => p.id === v.by)!, lang);
      if (v.phase === 'reveal') hud.detail = match.round.why[lang]; // it explains the question, not the follow-up
    }
    if (v.early === this.me) hud.detail = say1('tooEarly');
    return hud;
  }

  /** A title about one player, with their name in their own colour. */
  private headline(hud: Hud, text: string, player: Player, lang: Lang) {
    const name = player.ghost ? say('theGhost', lang) : this.nameOf(player, lang);
    hud.title = text.replace('{name}', () => name);
    hud.star = { name, colour: this.colourOf(player.id) };
  }

  private nameOf(player: Player, lang: Lang) {
    return player.id === this.me ? say('you', lang) : player.ghost ? say('ghost', lang) : player.name;
  }

  private colourOf(id: string) {
    return PLAYER_COLOURS[this.match.players.findIndex((p) => p.id === id) % PLAYER_COLOURS.length];
  }
}

const ROW = 0.47;
const across = (i: number, n: number) => 0.5 + (i - (n - 1) / 2) * 0.235;
const optionOf = (blockId: string) => blockId.split(':')[1];

const slotsFor = (task: Shown) => task.right.map((_, i) => ({ id: 'place' + i, x: across(i, task.right.length), y: 0.75 }));

/** The number key that was pressed, if any. Fingers held up in front of a camera never last for ever. */
export const keyNumber = (sign: Sign | null) => (sign?.ms === Infinity ? FINGERS[sign.name] : undefined);
