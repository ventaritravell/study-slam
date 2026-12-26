import type { HandState, Sign, SignName } from '../hands/types';
import { t as say, type Key, type Lang } from '../i18n';
import type { Round, Shown } from '../quiz/types';
import type { BoardView, Tile } from '../stage/board';
import { colourPads } from '../stage/layout';
import type { StageEvent, World } from '../stage/layout';
import { Ghost } from './ghost';
import { Match, type Records } from './match';

const ME = 'me';
const GHOST = 'ghost';
const THUMB_HOLD_MS = 500;
const SORT_SETTLE_MS = 1000;
const FINGERS: Partial<Record<SignName, number>> = { one: 1, two: 2, three: 3, four: 4 };

export type Hud = BoardView & { scores: { name: string; points: number; active: boolean }[] };

/** Puts a match on the stage: which blocks are out, what a hand does to them, and what the page says. */
export class MatchScene {
  readonly match: Match;
  buzzerUp = true;
  buzzerLit = false;
  lang: Lang = 'en';
  private ghost: Ghost;
  private shown = '';
  private now = 0;
  private last = 0;
  private paused = 0;
  private fullSince = Infinity;
  private order = '';
  private padsFor = '';
  private chosen = 0;

  constructor(private world: World, rounds: Round[], ghostRecords: Records) {
    this.match = new Match([{ id: ME, name: ME }, { id: GHOST, name: GHOST, ghost: true }], rounds, 200);
    this.ghost = new Ghost(GHOST, ghostRecords);
  }

  start(t: number) {
    this.last = this.now = t;
    this.match.start(t);
    this.arrange();
  }

  /** `sign` is the sign the player is making with a hand that holds nothing. */
  update({ sign }: Pick<HandState, 'sign'>, events: StageEvent[], t: number) {
    // A hidden page stops sending pictures. The match waits for the player to come back.
    if (t - this.last > 500) this.paused += t - this.last;
    this.last = t;
    this.now = t - this.paused;
    const { match, now } = this;

    for (const e of events) {
      if (e.type === 'press') this.press(e.t - this.paused, e.pressedAt === undefined ? undefined : e.pressedAt - this.paused);
      if (e.type === 'choose' && this.myTurn) this.choose(Number(e.id));
    }
    if (this.myTurn) this.keys(sign);
    else if (sign?.name === 'thumbsUp' && this.heldHere(sign.ms) && sign.ms >= THUMB_HOLD_MS) match.skip(ME, now);
    if (this.myTurn && match.view.task!.kind === 'sort') this.checkOrder();

    if (this.myTurn && match.view.task!.kind === 'pick' && now >= match.view.endsAt) this.send(); // what is lit when time runs out counts

    this.ghost.update(match, now);
    match.tick(now);
    this.arrange();
  }

  private get myTurn() {
    return this.match.view.askedTo === ME;
  }

  private press(t: number, pressedAt = t) {
    const v = this.match.view;
    if (this.myTurn && v.task!.kind === 'pick') return this.send();
    if (v.phase === 'read' || this.match.mayBuzz(ME)) this.match.buzz(ME, pressedAt < v.openedAt ? pressedAt : t, this.now);
    else this.match.skip(ME, this.now);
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
    if (option) this.match.answer(ME, [option.id], this.now);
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
    if (this.now - this.fullSince >= SORT_SETTLE_MS || this.now >= this.match.view.endsAt) this.match.answer(ME, row.map((id) => optionOf(id!)), this.now);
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
      this.fullSince = Infinity;
      if (about && v.task!.kind === 'sort') this.putOut(v.task!, about);
    }
    const [picking, sorting] = ['pick', 'sort'].map((kind) => answering && this.myTurn && v.task?.kind === kind);
    world.slots = sorting ? slotsFor(v.task!) : [];
    // The list stays the same object for one choice, so a hand has to be raised again for the next.
    this.buzzerUp = !sorting;
    if (!picking) world.pads = [];
    else if (!world.pads.length || this.padsFor !== about) {
      this.padsFor = about;
      this.chosen = 0;
      world.pads = colourPads(v.task!.options.length);
    }
    for (const pad of world.pads) pad.chosen = pad.number === this.chosen;
    this.buzzerLit = match.mayBuzz(ME) || (picking && this.chosen > 0);

    const over = v.phase === 'reveal' || v.phase === 'checked';
    for (const [id, block] of world.blocks) {
      const option = v.task!.options.find((o) => o.id === optionOf(id))!;
      block.look.label = option.label[this.lang];
      if (!(answering && this.myTurn)) {
        Object.assign(block, block.home, { slot: null, flying: null }); // clear of the buzzer, which comes back up
      }
      if (over) {
        const place = v.task!.right.indexOf(option.id);
        block.look.tone = place >= 0 ? 'right' : 'wrong';
        // A sorted answer is shown in its right order.
        Object.assign(block, { x: across(place, v.task!.right.length), y: ROW, slot: null });
      } else {
        block.look.tone = answering && !this.myTurn ? 'dim' : 'plain';
      }
    }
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
    const over = phase === 'reveal' || phase === 'checked';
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
    const timed = ['buzz', 'steal', 'answer', 'followup'].includes(v.phase);
    const hud: Hud = {
      kicker: `${v.index + 1} / ${match.rounds.length}`,
      title: v.task?.text[lang] ?? '',
      detail: '',
      mood: 'ask',
      time: timed ? Math.max(0, (v.endsAt - now) / (v.endsAt - v.openedAt)) : null,
      tiles: this.tiles(lang),
      flag: v.task?.flag,
      scores: match.players.map((p) => ({
        name: say1(p.id === ME ? 'you' : 'ghost'), points: v.scores[p.id], active: v.askedTo === p.id,
      })),
    };
    const how = say1(v.task?.kind === 'sort' ? 'sortHow' : this.chosen ? (keys ? 'sendKeys' : 'sendHow') : keys ? 'pickKeys' : 'pickHow');
    if (v.phase === 'read') hud.detail = say1('getReady');
    if (v.phase === 'buzz') hud.detail = say1('slamWhenYouKnow');
    if (v.phase === 'steal') hud.detail = say1(match.mayBuzz(ME) ? 'ghostMissed' : 'youMissed');
    if (v.phase === 'answer') hud.detail = this.myTurn ? how : say1('ghostFirst');
    if (v.phase === 'followup') {
      hud.kicker = say1('secondChance');
      hud.detail = how;
    }
    if (v.phase === 'reveal' || v.phase === 'checked') {
      const mine = v.by === ME;
      hud.mood = v.outcome === 'right' && mine ? 'good' : v.outcome === 'right' ? 'plain' : 'bad';
      hud.kicker = hud.title;
      hud.title =
        v.outcome === 'nobody' ? say1('nobody')
        : v.outcome === 'wrong' ? say1(v.phase === 'checked' ? 'nearly' : 'thisIsIt')
        : mine ? `${say1('rightAnswer')} +${v.points}`
        : say1('ghostRight');
      if (v.phase === 'reveal') hud.detail = match.round.why[lang]; // it explains the question, not the follow-up
    }
    if (v.early === ME) hud.detail = say1('tooEarly');
    return hud;
  }
}

const ROW = 0.44;
const across = (i: number, n: number) => 0.5 + (i - (n - 1) / 2) * 0.235;
const optionOf = (blockId: string) => blockId.split(':')[1];

const slotsFor = (task: Shown) => task.right.map((_, i) => ({ id: 'place' + i, x: across(i, task.right.length), y: 0.75 }));

/** The number key that was pressed, if any. Fingers held up in front of a camera never last for ever. */
export const keyNumber = (sign: Sign | null) => (sign?.ms === Infinity ? FINGERS[sign.name] : undefined);
