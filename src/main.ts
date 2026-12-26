import '@fontsource/bowlby-one';
import '@fontsource-variable/atkinson-hyperlegible-next';
import './style.css';
import { CameraGuide } from './cameraGuide';
import { loadCharacter, saveCharacter, DEFAULT, type Character } from './character';
import { characterPanel } from './characterPanel';
import { GoNoGo } from './goNoGo';
import { BothHands, clearestSign } from './hands/both';
import { NO_HAND, type HandState } from './hands/types';
import { t, type Key, type Lang } from './i18n';
import type { CameraInput } from './input/camera';
import { cameraProblem } from './input/cameraProblem';
import { drawQr } from './qr';
import { MouseInput } from './input/mouse';
import { loadRecords, saveRecords } from './match/ghost';
import { MatchScene, PLAYER_COLOURS, alone, keyNumber, type Score } from './match/scene';
import type { Phone } from './net/phone';
import { phoneLink, readPhoneLink } from './net/phoneLink';
import { RoomError, joinRoom, openRoom, tidyCode } from './net/peer';
import { FriendRoom, HostRoom, tidyName, type Room, type RoomEvents } from './net/room';
import { FLAGS, GEOGRAPHY } from './quiz/geography';
import { prepare } from './quiz/prepare';
import { loadFlags } from './stage/flags';
import { toQuestions } from './study/draft';
import { studyPanel } from './study/panel';
import { fontReady } from './stage/label';
import { SLOT, World, colourPads } from './stage/layout';
import { Sound } from './sound';
import type { Mood, Person } from './stage/contestant';
import { Stage } from './stage/stage';
import { WarmUp, type WarmUpStep } from './warmUp';

const QUESTIONS = 8;
const PACK = 'geography';
/** After the last question, ignore slams for a moment so nobody starts a new match by accident. */
const REMATCH_AFTER_MS = 1500;
const THUMB_MS = 500;

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
$('#ui').innerHTML = `
  <section class="welcome">
    <h1><span>Study</span><span>Slam</span></h1>
    <p class="tagline" data-t="tagline"></p>
    <p class="problem" role="alert" hidden></p>
    <div class="start">
      <button class="go" id="play"><b data-t="play"></b><span data-t="quizFlags"></span></button>
      <button class="go" id="playUnit"><b data-t="playUnit"></b><span data-t="playUnitHow"></span></button>
    </div>
  </section>
  <section class="welcome setup" hidden>
    <h2 data-t="chooseInput"></h2>
    <div class="playing"><span class="which"></span></div>
    <p class="problem" role="alert" hidden></p>
    <div class="actions">
      <button class="button" id="camera" data-t="useCamera"></button>
      <button class="button" id="phone" data-t="usePhone"></button>
      <button class="button quiet" id="mouse" data-t="useMouse"></button>
    </div>
    <p class="light" data-t="goodLight"></p>
    <p class="safe" data-t="cameraWhy"></p>
    <div class="actions">
      <button class="button quiet" id="friends" data-t="inviteFriend"></button>
      <button class="button quiet" id="setupBack" data-t="back"></button>
    </div>
  </section>
  <section class="welcome phone" hidden>
    <h2 data-t="phoneTitlePc"></h2>
    <div class="scan">
      <canvas id="qr" role="img"></canvas>
      <ol><li data-t="phoneStep1"></li><li data-t="phoneStep2"></li><li data-t="phoneStep3"></li></ol>
    </div>
    <p class="waiting" aria-live="polite"></p>
    <p class="light" data-t="goodLight"></p>
    <p class="safe" data-t="phoneSafe"></p>
    <div class="actions"><button class="button quiet" id="phoneBack" data-t="back"></button></div>
  </section>
  <section class="welcome friends" hidden>
    <h2 data-t="friends"></h2>
    <p data-t="friendsHow"></p>
    <p class="problem" role="alert" hidden></p>
    <form id="naming">
      <label for="name" data-t="yourName"></label>
      <input id="name" maxlength="14" autocomplete="off" spellcheck="false" />
      <button class="button" id="create" data-t="createRoom"></button>
    </form>
    <form id="joining">
      <label for="code" data-t="roomCode"></label>
      <input id="code" maxlength="9" autocomplete="off" spellcheck="false" />
      <button class="button" id="join" data-t="joinRoom"></button>
    </form>
    <p class="safe" data-t="friendsSafe"></p>
    <div class="actions"><button class="button quiet" id="back" data-t="back"></button></div>
  </section>
  <section class="welcome room" hidden>
    <h2><span data-t="yourRoom"></span> <span class="code"></span></h2>
    <button class="button" id="copy" data-t="copyLink"></button>
    <p class="problem" role="alert" hidden></p>
    <ul class="people"></ul>
    <div class="playing"><span class="which"></span><button class="button quiet" id="roomQuiz" data-t="changeQuiz"></button></div>
    <p class="waiting" aria-live="polite"></p>
    <div class="actions choosing">
      <p class="light" data-t="goodLight"></p>
      <button class="button" id="roomCamera" data-t="useCamera"></button>
      <button class="button" id="roomPhone" data-t="usePhone"></button>
      <button class="button quiet" id="roomMouse" data-t="useMouse"></button>
    </div>
    <div class="actions">
      <button class="button" id="startRoom" data-t="startRoom"></button>
      <button class="button quiet" id="practise" data-t="practiseFirst"></button>
      <button class="button quiet" id="leaveRoom" data-t="leaveRoom"></button>
    </div>
  </section>
  <section class="welcome study" hidden></section>
  <section class="character" hidden>
    <h2 data-t="character"></h2>
    <p class="how" data-t="characterHow"></p>
    <div class="rows"></div>
    <div class="actions">
      <button class="button" id="ready" data-t="ready"></button>
      <button class="button quiet" id="surprise" data-t="surprise"></button>
    </div>
  </section>
  <ul class="scores" hidden></ul>
  <section class="prompt" aria-live="polite" hidden>
    <p class="kicker"></p><h2></h2><p class="detail"></p>
    <div class="clock" aria-hidden="true"><i></i></div>
  </section>
  <aside class="corner" hidden><div class="picture"></div><span class="hint"></span></aside>
  <div class="next">
    <button class="button quiet" id="switch" data-t="useMouse"></button>
    <button class="button" id="skip" data-t="skipWarmUp"></button>
    <button class="button quiet" id="leave" data-t="leaveMatch"></button>
    <button class="button quiet" id="test" data-t="startTest"></button>
    <div class="mine">
      <div class="always">
        <button class="button quiet lang" data-t="language"></button>
        <button class="button quiet" id="music"></button>
      </div>
      <button class="button quiet" id="dress" data-t="changeCharacter"></button>
    </div>
  </div>
  <section class="result" id="end" hidden><div>
    <h2></h2>
    <ul class="final"></ul>
    <h3></h3>
    <ol class="review" tabindex="0"></ol>
    <div class="actions"><button class="button" id="rematch" data-t="rematch"></button><button class="button quiet" id="toRoom" data-t="toRoom"></button><span class="again"></span></div>
  </div></section>
  <section class="result" id="tested" hidden><div>
    <h2></h2>
    <dl>
      <dt data-t="slams"></dt><dd id="r-slams"></dd>
      <dt data-t="grabs"></dt><dd id="r-grabs"></dd>
      <dt data-t="accidents"></dt><dd id="r-accidents"></dd>
      <dt data-t="reaction"></dt><dd id="r-reaction"></dd>
      <dt data-t="speed"></dt><dd id="r-speed"></dd>
    </dl>
    <div class="actions">
      <button class="button" id="again" data-t="again"></button>
      <button class="button quiet" id="practice" data-t="practice"></button>
    </div>
  </div></section>`;

type Screen = 'welcome' | 'setup' | 'friends' | 'room' | 'phone' | 'study' | 'character' | 'warmUp' | 'lobby' | 'match' | 'end' | 'handTest' | 'tested';

/** The hand test is a tool for checking a camera, not part of the game: open the page with ?handtest. */
const offersTest = new URLSearchParams(location.search).has('handtest');
/** Pages before a match, with nothing on the table. */
const PAGES: Screen[] = ['welcome', 'setup', 'friends', 'room', 'phone', 'study'];
let screen: Screen = 'welcome';
let lang: Lang = navigator.language.startsWith('es') ? 'es' : 'en';
let problem: Key | null = null;
let starting: CameraInput | 'loading' | null = null;
const world = new World();
const tracker = new BothHands();
let hands: HandState[] = [NO_HAND, NO_HAND];
let camera: CameraInput | null = null;
let mouse: MouseInput | null = null;
let scene: MatchScene | null = null;
let endedAt = 0;
let test: GoNoGo | null = null;
let testBlockRound = -1;
let nextBlock = 0;
/** An empty stage to choose a character on. A match that was interrupted keeps its blocks. */
const nowhere = new World();
nowhere.slots = [];
const warm = new WarmUp();
const sound = new Sound();
let room: Room | null = null;
let roomCode = '';
/** Hangs up the line to the introduction service. */
let hangUp = () => {};
let connecting = false;
/** Whether this computer has a camera. Unknown counts as yes. */
let hasCamera = true;
/** The code a phone uses to become the camera. It stays the same, so a phone can come back. */
let phoneCode = '';
/** The phone that is the camera now. */
let phone: Phone | null = null;
/** The room closed while playing: the end screen says so. */
let cutShort = false;
let look = loadCharacter();
/** How friends look. Kept after they leave, so they stay the same person until the match is over. */
const looks = new Map<string, Character>();
const study = studyPanel($('.study'), () => {
  if (room instanceof HostRoom) room.quiz = quizName();
  if (room) goToRoom();
  else go('setup');
}, () => (room ? goToRoom() : go('welcome')));
/** What a match is about. Flags and countries go by '', because each player reads that in their own language. */
const quizName = () => study.quiz?.name ?? '';
const pack = () => (study.quiz ? `mine:${study.quiz.id}` : PACK);
const questions = () => (study.quiz ? toQuestions(study.quiz.drafts, study.quiz.id) : GEOGRAPHY);
/** The one played last, for the ghost to remember. */
let played = PACK;
const guide = new CameraGuide($('.picture'));

/** Where practice blocks appear: spread over the left and the top, never on top of the ring. */
const HOMES = [[0.18, 0.5], [0.3, 0.25], [0.5, 0.3], [0.2, 0.72], [0.38, 0.5]] as const;

const panel = characterPanel(
  $('.character'),
  look,
  (next) => {
    look = next;
    stage.wear(look);
    saveCharacter(look);
  },
  () => go('welcome'),
);

function translate() {
  document.documentElement.lang = lang;
  document.querySelectorAll<HTMLElement>('[data-t]').forEach((el) => (el.textContent = t(el.dataset.t as Key, lang)));
  document.querySelectorAll<HTMLElement>('.problem').forEach((el) => {
    el.hidden = !problem;
    el.textContent = problem && t(problem, lang);
  });
  showInputs();
  if (starting) $('#camera').textContent = $('#roomCamera').textContent = t('loading', lang);
  if (scene) scene.lang = lang;
  panel.setLang(lang);
  study.setLang(lang);
  $('#music').textContent = t(sound.on ? 'musicOn' : 'musicOff', lang);
  if (screen === 'end' && scene) showEnd();
  showQuiz();
  showRoom();
  showPhone();
}

function showQuiz() {
  const name = (room ? room.quiz : quizName()) || t('quizFlags', lang);
  document.querySelectorAll('.playing .which').forEach((el) => (el.textContent = t('playing', lang).replace('{quiz}', () => name)));
  $('#roomQuiz').hidden = !room?.host;
}
translate();
go('welcome');
const stage = openStage();
stage.wear(look);
void fontReady().then(() => stage.invite([])); // names painted too early are painted again
void loadFlags(FLAGS);

function openStage() {
  try {
    return new Stage($('#stage'));
  } catch (error) {
    problem = 'noGraphics';
    $('.start').hidden = true;
    translate();
    throw error;
  }
}

$('.lang').onclick = () => {
  lang = lang === 'en' ? 'es' : 'en';
  translate();
  dropFocus();
};

$('#music').onclick = () => {
  sound.toggle();
  translate();
  dropFocus();
};
// Browsers allow sound only after the first click or key.
for (const kind of ['pointerdown', 'keydown']) addEventListener(kind, () => sound.wake(), { once: true });

/** Otherwise keys would keep pressing whichever button was clicked last. */
function dropFocus() {
  (document.activeElement as HTMLElement | null)?.blur();
}

function go(to: Screen) {
  screen = to;
  const on = (selector: string, ...screens: Screen[]) => ($(selector).hidden = !screens.includes(to));
  on('.welcome', 'welcome');
  on('.setup', 'setup');
  on('.friends', 'friends');
  on('.room', 'room');
  on('.phone', 'phone');
  on('.study', 'study');
  on('.character', 'character');
  on('#dress', 'welcome'); // never during the game
  on('.prompt', 'warmUp', 'lobby', 'match', 'handTest');
  on('.scores', 'match');
  // A panel that is open carries the language button along with its own buttons.
  const panels: Partial<Record<Screen, string>> = { character: '.character .actions', end: '#end .actions', tested: '#tested .actions' };
  if (panels[to]) $(panels[to]).append($('.always'));
  else $('.mine').prepend($('.always'));
  on('#skip', 'warmUp');
  $('#skip').dataset.t = room ? 'toRoom' : 'skipWarmUp';
  $('#skip').textContent = t(room ? 'toRoom' : 'skipWarmUp', lang);
  on('#leave', 'match', 'handTest');
  on('#end', 'end');
  on('#tested', 'tested');
  $('#switch').hidden = to !== 'warmUp' && to !== 'lobby';
  $('#switch').dataset.t = camera ? 'useMouse' : 'useCamera';
  $('#switch').textContent = t(camera ? 'useMouse' : 'useCamera', lang);
  $('#test').hidden = !offersTest || (to !== 'warmUp' && to !== 'lobby');
  $('.corner').hidden = !camera || PAGES.includes(to);
  if (to === 'setup') void findCamera();
  // An interrupted match only needs a camera or a mouse to go on.
  $('#friends').hidden = $('#setupBack').hidden = scene !== null;
  sound.quiet(to === 'match');
  room?.setReady(canPlay() && ['room', 'match', 'end'].includes(to));
  showQuiz();
  showRoom();
  dropFocus();
}

function newBlock(index = nextBlock++) {
  const [x, y] = HOMES[index % HOMES.length];
  world.placeBlock('block', x, y);
}

/** Empties the stage and puts back the practice ring. */
function clearStage() {
  world.clear();
  world.locked = false;
  world.pads = [];
  world.slots = [{ id: 'ring', ...SLOT }];
}

/** With a camera or mouse ready: carry on with a match that was interrupted, or warm up. */
function begin() {
  problem = null;
  translate();
  if (scene) go('match');
  else if (room) goToRoom();
  else warmUp();
}

$('#dress').onclick = () => go('character');
$('#play').onclick = () => {
  study.choose('');
  go('setup');
};
$('#playUnit').onclick = () => {
  study.open(false);
  go('study');
};
$('#roomQuiz').onclick = () => {
  study.open(true);
  go('study');
};
$('#setupBack').onclick = goHome;

/** The first page, to choose what to play. */
function goHome() {
  scene = null;
  problem = null;
  go('welcome');
  translate();
}

async function findCamera() {
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    hasCamera = devices.some((d) => d.kind === 'videoinput');
  } catch {
    hasCamera = true;
  }
  showInputs();
}

/** Without a camera on the computer, the phone takes its place. */
function showInputs() {
  const on = camera !== null;
  for (const [cameraId, phoneId] of [['#camera', '#phone'], ['#roomCamera', '#roomPhone']]) {
    $(cameraId).hidden = !hasCamera && !on;
    $(phoneId).hidden = on;
    $(phoneId).classList.toggle('quiet', hasCamera);
    $(phoneId).textContent = t(hasCamera ? 'noCamera' : 'usePhone', lang);
    if (!starting) $(cameraId).textContent = t(on ? 'playCamera' : 'useCamera', lang);
  }
}

function warmUp() {
  test = null;
  scene = null;
  clearStage();
  practise();
}

/** Puts out what the current warm-up step needs. */
function practise() {
  world.clear();
  world.pads = warm.step === 'grab' || warm.step === 'sign' ? [] : colourPads(4);
  if (warm.step === 'grab') newBlock();
  go(warm.step === 'done' ? 'lobby' : 'warmUp');
}

function startMatch() {
  if (room) return startTogether();
  clearStage();
  cutShort = false;
  played = pack();
  scene = new MatchScene(world, alone(prepare(questions(), QUESTIONS), loadRecords(played)));
  scene.lang = lang;
  scene.start(clock());
  go('match');
}

/** With friends, whoever opened the room starts the next match. */
const mayRematch = () => !together() || (room?.host ?? false);

function finish(now: number) {
  if (!together()) saveRecords(played, scene!.match.records(scene!.me));
  endedAt = now;
  go('end');
  showEnd();
}

$('#skip').onclick = () => {
  warm.skip();
  if (room) goToRoom();
  else startMatch();
};
$('#rematch').onclick = startMatch;
$('#practice').onclick = warmUp;
$('#leave').onclick = () => (together() ? leaveRoom() : screen === 'handTest' ? warmUp() : goHome());

/** Whether the match on the stage is one with friends. */
const together = () => scene !== null && !scene.match.players.some((p) => p.ghost);
const canPlay = () => camera !== null || mouse !== null;

/** Tells kinds of trouble apart for the player, on the page where they can do something about it. */
function trouble(why: Key, to: Screen = 'friends') {
  problem = why;
  go(to);
  translate();
}

/** Everybody on the stage, from left to right. */
function cast(): Person[] {
  const me = (name: string, colour = PLAYER_COLOURS[0], id = 'me'): Person => ({ id, name, colour, look });
  const you = t('you', lang);
  if (scene && (screen === 'match' || screen === 'end')) {
    const { scores } = scene.hud(lang);
    return scene.match.players.map(({ id, ghost }, i) => {
      const { name, colour } = scores[i];
      return id === scene!.me ? me(name, colour, id) : { id, name, colour, look: ghost ? 'ghost' : looks.get(id) ?? DEFAULT };
    });
  }
  if (room && screen === 'room') return room.members.map((m, i) => (m.id === room!.me ? me(you, PLAYER_COLOURS[i], m.id) : { id: m.id, name: m.name, colour: PLAYER_COLOURS[i], look: m.look }));
  return [me(you)];
}

let asked: string | null = null;

/** Everybody shows how the match is going for them. */
function feelings({ match, away }: MatchScene) {
  const { view: v, players } = match;
  // The ghost has no hands to follow, but it is seen pressing its button.
  if (v.askedTo !== asked && players.some((p) => p.ghost && p.id === v.askedTo) && v.phase === 'answer') {
    stage.did(v.askedTo!, { hands: [NO_HAND, NO_HAND], hits: [0], pads: 0, chosen: 0, blocks: [] }, performance.now());
  }
  asked = v.askedTo;
  const over = v.phase === 'reveal' || v.phase === 'checked';
  const most = Math.max(...players.map((p) => v.scores[p.id]));
  for (const { id } of players) {
    const mood: Mood =
      away.has(id) ? 'sad'
      : v.phase === 'end' ? (v.scores[id] === most ? 'happy' : 'calm')
      : over && v.by === id ? (v.outcome === 'right' ? 'happy' : 'sad')
      : v.askedTo === id ? 'thinking'
      : 'calm';
    stage.feel(id, mood, v.askedTo ?? (over ? v.by : null));
  }
}

/** Shows everybody what this player's hands do. */
function share(states: HandState[], hits: number[]) {
  const live = {
    hands: states, hits, pads: world.pads.length, chosen: world.pads.find((pad) => pad.chosen)?.number ?? 0,
    blocks: world.locked ? [] : [...world.blocks.values()], // only while this player may move them
  };
  stage.did(scene?.me ?? 'me', live, performance.now());
  if (screen === 'match' && together()) room?.show(live);
}

const roomEvents: RoomEvents = {
  seen: (id, live) => {
    stage.did(id, live, performance.now());
    if (scene && together()) scene.watch(id, live.blocks);
  },
  changed: () => {
    if (scene && together() && room) {
      const here = room.members.filter((m) => m.here).map((m) => m.id);
      scene.away = new Set(scene.match.players.map((p) => p.id).filter((id) => !here.includes(id)));
    }
    for (const m of room?.members ?? []) looks.set(m.id, m.look);
    showRoom();
    if (screen === 'end') showEnd();
  },
  started: (match, me) => {
    clearStage();
    cutShort = false;
    scene = new MatchScene(world, { match, me });
    scene.lang = lang;
    scene.start(clock());
    go(canPlay() ? 'match' : 'room');
  },
  lost: (why) => {
    hangUp();
    room = null;
    if (scene && together() && screen === 'match') cutShort = true; // the match ends itself, with the scores as they are
    else if (screen === 'end') {
      cutShort = true;
      showEnd();
    } else {
      scene = null;
      trouble(why);
    }
  },
};

/** Remembers this player in this tab, so they get their score back if the connection drops. */
function token() {
  try {
    const kept = sessionStorage.getItem('study-slam:player') ?? crypto.randomUUID();
    sessionStorage.setItem('study-slam:player', kept);
    return kept;
  } catch {
    return '';
  }
}

async function enter(connect: (name: string) => Promise<void>) {
  const name = tidyName($<HTMLInputElement>('#name').value);
  if (connecting) return;
  if (!name) {
    trouble('needName');
    return $('#name').focus();
  }
  try {
    localStorage.setItem('study-slam:name', name);
  } catch {
    // Private windows may refuse to save. The name is asked again next time.
  }
  connecting = true;
  problem = null;
  translate();
  try {
    await connect(name);
    scene = null;
    goToRoom();
  } catch (error) {
    trouble(error instanceof RoomError ? error.why : 'noConnection');
  } finally {
    connecting = false;
    translate();
  }
}

$('#naming').onsubmit = (e) => {
  e.preventDefault();
  if ($('#create').hidden) return $('#join').click(); // came with an invite: Enter joins
  void enter(async (name) => {
    const mine = new HostRoom(name, roomEvents, clock, loadCharacter());
    const opened = await openRoom((link) => mine.accept(link));
    roomCode = opened.code;
    hangUp = opened.close;
    mine.quiz = quizName();
    room = mine;
  });
};
$('#joining').onsubmit = (e) => {
  e.preventDefault();
  const code = tidyCode($<HTMLInputElement>('#code').value);
  void enter(async (name) => {
    if (!code) throw new RoomError('noRoom');
    const line = await joinRoom(code);
    roomCode = code;
    hangUp = line.close;
    room = new FriendRoom(name, token(), line.link, roomEvents, clock, loadCharacter());
  });
};

function goToRoom() {
  clearStage();
  world.pads = [];
  go('room');
}

function leaveRoom() {
  room?.leave();
  hangUp();
  room = null;
  problem = null;
  go('friends'); // first, because the end screen has nothing to show any more
  scene = null;
  translate();
}

function startTogether() {
  if (!(room instanceof HostRoom)) return;
  if (room.canStart) room.start(prepare(questions(), QUESTIONS));
  else goToRoom();
}

$('#friends').onclick = () => {
  $('#create').hidden = false;
  go('friends');
};
$('#back').onclick = () => {
  problem = null;
  translate();
  go('setup');
};
$('#leaveRoom').onclick = leaveRoom;
$('#startRoom').onclick = startTogether;
$('#toRoom').onclick = () => {
  if (!together()) return goHome();
  scene = null;
  if (room) goToRoom();
  else leaveRoom();
};
$('#practise').onclick = warmUp;
$('#roomCamera').onclick = () => $('#camera').click();
$('#roomMouse').onclick = () => $('#mouse').click();
$('#copy').onclick = async () => {
  const link = `${location.origin}${location.pathname}#${roomCode}`;
  try {
    await navigator.clipboard.writeText(link);
    $('#copy').textContent = t('copied', lang);
  } catch {
    $('.room .waiting').textContent = link; // to copy by hand
  }
};

function showRoom() {
  const busy = (selector: string, key: Key) => {
    $<HTMLButtonElement>(selector).disabled = connecting;
    $(selector).textContent = t(connecting ? 'connecting' : key, lang);
  };
  busy('#create', 'createRoom');
  busy('#join', 'joinRoom');
  if (!room) return;
  showQuiz();
  $('.room .code').textContent = roomCode;
  $('.people').replaceChildren(
    ...room.members.map(({ id, name, ready }) => {
      const item = document.createElement('li');
      const [who, how] = [document.createElement('span'), document.createElement('span')];
      item.style.setProperty('--player', colourOf(id));
      who.textContent = id === room!.me ? `${name} (${t('you', lang)})` : name;
      how.textContent = t(ready ? 'roomReady' : 'roomChoosing', lang);
      item.append(who, how);
      return item;
    }),
  );
  $('.choosing').hidden = canPlay();
  $('#practise').hidden = !canPlay();
  $('#startRoom').hidden = !room.host || !canPlay();
  $<HTMLButtonElement>('#startRoom').disabled = !room.canStart;
  $('.room .waiting').textContent =
    !canPlay() ? t('chooseInput', lang)
    : room.members.length < 2 ? t('waitFriends', lang)
    : !room.members.every((m) => m.ready) ? t('waitReady', lang)
    : room.host ? ''
    : t('waitHost', lang).replace('{name}', () => room!.members[0].name);
}

/** In the room, players have the colour they will have in the match. */
const colourOf = (id: string) => PLAYER_COLOURS[room!.members.findIndex((m) => m.id === id) % PLAYER_COLOURS.length];

// Friends wait for news even while this page is hidden or a camera is starting.
setInterval(() => room?.tick(), 40);
addEventListener('pagehide', () => room?.leave());

try {
  $<HTMLInputElement>('#name').value = localStorage.getItem('study-slam:name') ?? '';
} catch {
  // Nothing was saved.
}
/** An invite link carries the code after a #, which browsers never send to a server. */
function invited() {
  if (readPhoneLink(location.hash)) return location.reload(); // from now on this page is a camera
  const code = tidyCode(location.hash);
  if (!code || room || scene) return;
  $<HTMLInputElement>('#code').value = code;
  $('#create').hidden = true;
  go('friends');
}
invited();
addEventListener('hashchange', invited);

$('#switch').onclick = () => {
  if (camera) return $('#mouse').click();
  go('setup');
  $('#camera').click();
};

$('#mouse').onclick = () => {
  if (starting && starting !== 'loading') starting.stop();
  starting = null;
  $<HTMLButtonElement>('#camera').disabled = false;
  camera?.stop();
  camera?.video.remove();
  camera = null;
  letGoOfPhone();
  mouse ??= new MouseInput(window, stage.toStage, stage.tileAt);
  begin();
};

$('#camera').onclick = () => (camera ? begin() : void useCamera());

/** Starts following hands, with the webcam or with a phone that has just connected. */
async function useCamera(from: Phone | null = null) {
  const button = $<HTMLButtonElement>('#camera');
  button.disabled = true;
  starting = 'loading';
  problem = null;
  translate();
  const { CameraInput } = await import('./input/camera');
  if (!starting) return; // the player chose the mouse meanwhile
  const mine = (starting = new CameraInput(from?.stream));
  try {
    await mine.start((frame) => apply(tracker.update(frame), frame.t), () => backToSetup(from ? 'phoneStopped' : 'stopped'));
    if (starting !== mine) return; // the player chose the mouse meanwhile
    starting = null;
    camera = mine;
    const { video } = camera;
    $('.picture').prepend(video);
    const shape = () => $('.picture').style.setProperty('--shape', String(video.videoWidth / video.videoHeight));
    shape();
    video.onresize = shape; // a phone can be turned
    begin();
  } catch (error) {
    if (starting !== mine) return;
    starting = null;
    console.warn('Camera did not start:', error);
    backToSetup(from ? 'phoneFailed' : cameraProblem(error));
  } finally {
    if (!starting) button.disabled = false;
  }
}

$('#phone').onclick = $('#roomPhone').onclick = async () => {
  problem = null;
  translate();
  go('phone');
  if (phoneCode) return showPhone();
  try {
    const { waitForPhone } = await import('./net/phone');
    phoneCode = (await waitForPhone(arrives)).code;
    showPhone();
  } catch {
    if (screen === 'phone') backToSetup('noConnection');
  }
};
$('#phoneBack').onclick = () => {
  if (starting && starting !== 'loading') starting.stop();
  starting = null;
  $<HTMLButtonElement>('#camera').disabled = false;
  letGoOfPhone();
  if (room && !scene) goToRoom();
  else go('setup');
  translate();
};

/** Only while the code is on the screen, and only one phone. */
function arrives(next: Phone) {
  if (screen !== 'phone' || phone) return next.close();
  phone = next;
  next.onClose = () => {
    if (phone !== next) return;
    phone = null;
    if (starting && starting !== 'loading') starting.stop();
    camera?.stop();
    starting = null;
    $<HTMLButtonElement>('#camera').disabled = false;
    backToSetup('phoneStopped');
  };
  void useCamera(next);
}

function letGoOfPhone() {
  const old = phone;
  phone = null;
  old?.close();
}

function showPhone() {
  if (phoneCode) drawQr($<HTMLCanvasElement>('#qr'), phoneLink(location.origin + location.pathname, phoneCode, lang));
  $('#qr').ariaLabel = t('phoneTitlePc', lang);
  $('#qr').style.visibility = phoneCode ? 'visible' : 'hidden';
  // Phones allow the camera only on a safe web address, and cannot open one that exists only on this computer.
  const local = ['localhost', '127.0.0.1'].includes(location.hostname);
  $('.phone .waiting').textContent = t(phone ? 'loading' : !phoneCode ? 'connecting' : local ? 'phoneLocal' : 'phoneWaiting', lang);
}

/** A match in progress is kept, and goes on once there is a camera or a mouse again. */
function backToSetup(why: Key) {
  camera?.video.remove();
  camera = null;
  letGoOfPhone();
  test = null;
  if (screen === 'end') scene = null;
  if (room && !scene) {
    problem = why;
    goToRoom();
    translate();
    return;
  }
  hands = hands.map((hand) => ({ ...hand, visible: false, grabbing: false, slam: null, sign: null }));
  hands.forEach((hand, i) => world.update(hand, i));
  problem = why;
  go('setup'); // first, because the end screen has nothing to show any more
  translate();
}

/** The time of the newest hand picture. Everything in a match is measured on this clock. */
let latest = 0;
const clock = () => Math.max(latest, performance.now() - 200);

/** Runs once per hand picture, so no swing is missed even if drawing is slower. */
function apply(states: HandState[], now: number) {
  latest = now;
  hands = states;
  if (screen === 'character' || PAGES.includes(screen)) return;
  const events = states.flatMap((state, i) => {
    const mine = world.update(state, i, now);
    stage.react(mine, state.slam !== null, performance.now(), i);
    return mine;
  });
  const landed = world.fly(now);
  stage.react(landed, false, performance.now());
  events.push(...landed);
  const pressed = events.some((e) => e.type === 'press');
  const sign = clearestSign(states);
  if (pressed && (stage.buzzerUp || screen === 'warmUp' || screen === 'lobby')) sound.hit('red');
  if (events.some((e) => e.type === 'choose') || world.pads.some((pad) => pad.number === keyNumber(sign))) sound.hit('colour');

  if (screen === 'warmUp' || screen === 'lobby') {
    const key = world.pads.find((pad) => pad.number === keyNumber(sign));
    if (key) events.push({ type: 'choose', id: key.id });
    for (const e of events) if (e.type === 'choose') for (const pad of world.pads) pad.chosen = pad.id === e.id;
  }
  if (screen === 'warmUp' || screen === 'lobby') {
    share(states, events.flatMap((e) => (e.type === 'press' ? [0] : e.type === 'choose' ? [Number(e.id)] : [])));
  }
  if (screen === 'warmUp') {
    const { step } = warm;
    warm.see(events, sign?.name === 'thumbsUp' && sign.ms >= THUMB_MS);
    if (warm.step !== step && warm.step !== 'slam') practise(); // the red button is already there
  } else if (screen === 'lobby') {
    if (pressed) {
      if (room) goToRoom();
      else startMatch();
    }
  } else if (screen === 'match') {
    const hits = events.flatMap((e) => (e.type === 'press' && stage.buzzerUp ? [0] : e.type === 'choose' ? [Number(e.id)] : []));
    const key = world.pads.find((pad) => pad.number === keyNumber(sign));
    scene!.update({ sign }, events, now);
    share(states, key ? [...hits, key.number] : hits);
    if (scene!.match.view.phase === 'end') finish(now);
  } else if (screen === 'end') {
    const thumb = sign?.name === 'thumbsUp' && sign.ms >= THUMB_MS && (sign.ms === Infinity || now - sign.ms > endedAt);
    if ((pressed || thumb) && now - endedAt > REMATCH_AFTER_MS && mayRematch()) startMatch();
  }
  test?.update(now, events, states.some((s) => s.slam), states.some((s) => s.visible));
}

$('#test').onclick = $('#again').onclick = () => {
  test = new GoNoGo();
  testBlockRound = -1;
  clearStage();
  test.start(performance.now());
  go('handTest');
};

function write(el: HTMLElement, text: string) {
  if (el.textContent !== text) el.textContent = text;
}

type Line = { title: string; detail?: string; kicker?: string; mood?: string; time?: number | null };
function say({ title, detail = '', kicker = '', mood = 'plain', time = null }: Line) {
  write($('.prompt .kicker'), kicker);
  write($('.prompt h2'), title);
  write($('.prompt .detail'), detail);
  $('.prompt').dataset.mood = mood;
  $('.clock').hidden = time === null;
  $('.clock').classList.toggle('low', time !== null && time < 0.3);
  if (time !== null) $('.clock i').style.transform = `scaleX(${time})`;
}

const STEPS: Record<WarmUpStep, Key> = { colours: 'findColours', slam: 'findRed', grab: 'grab', sign: 'sign', done: 'begin' };
function showWarmUp() {
  const step = warm.step === 'colours' ? t('pushHow', lang) : '';
  say({ title: t(STEPS[warm.step], lang), detail: camera ? step : t(`mouseHelp_${warm.step}`, lang) });
}

function showMatch(now: MatchScene) {
  const hud = now.hud(lang, !camera);
  say(hud);
  scoreList($('.scores'), hud.scores);
  document.body.style.setProperty('--rows', String(hud.scores.length));
  $('.scores').classList.toggle('small', world.slots.length > 0 || world.blocks.size > 0);
  feelings(now);
}

function scoreList(list: HTMLElement, scores: Score[]) {
  while (list.children.length > scores.length) list.lastElementChild!.remove();
  while (list.children.length < scores.length) {
    const item = document.createElement('li');
    item.append(document.createElement('span'), document.createElement('b'), document.createElement('i'));
    list.append(item);
  }
  scores.forEach(({ name, points, active, colour, away }, i) => {
    const item = list.children[i] as HTMLElement;
    item.style.setProperty('--player', colour);
    item.classList.toggle('away', away);
    write(item.children[0] as HTMLElement, away ? `${name} (${t('away', lang)})` : name);
    write(item.children[1] as HTMLElement, String(points));
    item.classList.toggle('active', active);
  });
}

function showEnd() {
  const { scores } = scene!.hud(lang);
  const best = Math.max(...scores.map((s) => s.points));
  const winners = scores.filter((s) => s.points === best);
  const mine = scores[scene!.match.players.findIndex((p) => p.id === scene!.me)];
  const how = winners.length > 1 ? 'draw' : winners[0] === mine ? 'won' : 'lost';
  const [before, after = ''] = t(together() ? `${how}Friends` : how, lang).split('{name}');
  const name = document.createElement('span');
  name.textContent = winners[0].name;
  name.style.color = winners[0].colour;
  $('#end h2').replaceChildren(before, ...(how === 'lost' && together() ? [name] : []), after);
  scoreList($('#end .final'), scores.map((s) => ({ ...s, active: how !== 'draw' && s === winners[0] })));
  $('#end h3').hidden = cutShort && !scene!.match.missed(scene!.me).length;
  $('#rematch').hidden = !mayRematch();
  $('#toRoom').textContent = t(room ? 'toRoom' : together() ? 'back' : 'playOther', lang);
  write($('#end .again'), mayRematch() ? t('rematchHow', lang) : cutShort || !room ? t('hostGone', lang) : t('waitHost', lang).replace('{name}', () => room!.members[0]?.name ?? ''));
  const missed = scene!.match.missed(scene!.me);
  write($('#end h3'), t(missed.length ? 'toReview' : 'allRight', lang));
  $('#end .review').hidden = !missed.length;
  $('#end .review').replaceChildren(
    ...missed.map(({ main, why }) => {
      const item = document.createElement('li');
      const [question, answer, because] = ['span', 'b', 'p'].map((tag) => document.createElement(tag));
      question.textContent = main.text[lang] + ' ';
      answer.textContent = main.right.map((id) => main.options.find((o) => o.id === id)!.label[lang]).join('  <  ');
      because.textContent = why[lang];
      item.append(question, answer, because);
      return item;
    }),
  );
}

function showTest(run: GoNoGo) {
  const v = run.view;
  if (v.step === 'done') {
    if (screen === 'tested') return;
    $('#tested h2').dataset.t = v.passed ? 'passed' : 'failed';
    translate();
    $('#r-slams').textContent = `${v.slams} / 20`;
    $('#r-grabs').textContent = `${v.grabs} / 20`;
    $('#r-accidents').textContent = String(v.accidents);
    $('#r-reaction').textContent = `${v.reactionMs} ms`;
    $('#r-speed').textContent = camera ? `${Math.round(camera.speed.perSecond)} (${Math.round(camera.speed.workMs)} ms)` : '–';
    go('tested');
    return;
  }
  if (v.step === 'grabs' && v.prompting && testBlockRound !== v.round) {
    testBlockRound = v.round;
    newBlock(v.round);
  }
  if (v.step === 'calm' && world.blocks.size) world.removeBlock('block');
  const texts: Record<typeof v.step, [Key, Key]> = {
    slams: ['testSlams', 'testSlamNow'], grabs: ['testGrabs', 'testGrabNow'], calm: ['testCalm', 'testCalmNow'],
  };
  const [before, now] = texts[v.step];
  const title = v.prompting ? now : v.round === 0 ? before : 'wait';
  say({
    title: t(title, lang),
    detail: v.step === 'calm' ? `${v.secondsLeft} s` : `${v.round + 1} / 20`,
    mood: v.prompting && v.step === 'slams' ? 'now' : 'plain',
  });
}

/** A waving hand to try things on. */
function onShow(now: number): HandState[] {
  const wave = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : now / 900;
  const fingers = [0, 1, 2, 3, 4].map((f) => 0.16 + 0.16 * Math.sin(wave - f * 0.5));
  return [{ ...NO_HAND, visible: true, x: 0.88, y: 0.2, fingers }, NO_HAND];
}

function draw() {
  requestAnimationFrame(draw);
  const now = performance.now();
  if (mouse && !camera) apply([mouse.state(), NO_HAND], now);
  if (camera) {
    const visible = hands.some((h) => h.visible);
    const sign = clearestSign(hands);
    $('.corner').classList.toggle('lost', !visible);
    // Shows which sign the camera sees, so players learn to hold it clearly.
    const hint = !visible ? t('showHand', lang) : sign && sign.ms > 150 ? t(`sign_${sign.name}`, lang) : '';
    write($('.corner .hint'), hint);
    $('.corner .hint').hidden = !hint;
  }
  sound.hush(screen === 'match' && scene!.match.view.phase === 'teach');
  stage.buzzerUp = screen === 'match' ? scene!.buzzerUp : screen !== 'character';
  stage.show = screen === 'character' ? 'dressing' : stage.buzzerUp && !world.pads.length ? 'normal' : 'small';
  stage.buzzerLit =
    screen === 'match' ? scene!.buzzerLit
    : screen === 'handTest' ? test!.view.step === 'slams' && test!.view.prompting
    : true;
  if (screen === 'warmUp') showWarmUp();
  if (screen === 'lobby') {
    const again = Object.keys(loadRecords(pack())).length > 0;
    say({ title: t(room ? 'readyNow' : 'begin', lang), detail: room ? '' : again ? t('ghostYou', lang) : t('beginHow', lang).replace('{quiz}', () => quizName() || t('quizFlags', lang)) });
  }
  // While practising, the picture is big and the stage is empty: everything happens on the picture.
  const big = camera !== null && (screen === 'warmUp' || screen === 'lobby');
  document.body.classList.toggle('big', big);
  if (big) stage.buzzerUp = false;
  if (camera && screen !== 'handTest') {
    const buzzer = screen === 'match' ? scene!.buzzerUp : big && (screen === 'lobby' || world.pads.length > 0);
    const redLit = screen === 'match' ? stage.buzzerLit : screen === 'lobby' || warm.step === 'slam';
    guide.render(world, hands, { red: buzzer, redLit, found: screen === 'warmUp' ? warm.found : undefined, practice: big });
  }
  $('.corner').classList.toggle('aside', screen === 'match'); // off the table
  $('.prompt').classList.toggle('unseen', screen === 'match'); // the big screen says it; this is for screen readers
  stage.board = screen === 'match' ? scene!.hud(lang, !camera) : null;
  if (screen === 'match') showMatch(scene!);
  if (test) showTest(test);
  stage.invite(cast());
  stage.me = scene?.me ?? 'me';
  stage.cast = screen === 'character' ? 'dressing' : PAGES.includes(screen) ? 'aside' : 'match';
  if (stage.cast !== 'match') {
    stage.did(room?.me ?? 'me', { hands: onShow(now), hits: [], pads: 0, chosen: 0, blocks: [] }, now);
    stage.buzzerUp = false;
    stage.render(nowhere, [NO_HAND, NO_HAND], now);
  }
  else if (big) stage.render(nowhere, [NO_HAND, NO_HAND], now);
  else stage.render(world, hands, now);
  if (screen === 'match') scene!.match.players.forEach(({ id }, i) => stage.renderFace(id, $('.scores').children[i].children[2]));
}
draw();
