import '@fontsource/bowlby-one';
import '@fontsource-variable/atkinson-hyperlegible-next';
import './style.css';
import { loadCharacter, saveCharacter } from './character';
import { characterPanel } from './characterPanel';
import { GoNoGo } from './goNoGo';
import { BothHands, clearestSign } from './hands/both';
import { NO_HAND, type HandState } from './hands/types';
import { t, type Key, type Lang } from './i18n';
import type { CameraInput } from './input/camera';
import { cameraProblem } from './input/cameraProblem';
import { Dwell } from './input/dwell';
import { MouseInput } from './input/mouse';
import { loadRecords, saveRecords } from './match/ghost';
import { MatchScene } from './match/scene';
import { MATHS } from './quiz/maths';
import { prepare } from './quiz/prepare';
import { fontReady } from './stage/label';
import { SLOT, World, type StageEvent } from './stage/layout';
import { Stage } from './stage/stage';

const QUESTIONS = 8;
const PACK = 'maths';
/** After the last question, ignore slams for a moment so nobody starts a new match by accident. */
const REMATCH_AFTER_MS = 1500;
const THUMB_MS = 500;

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
$('#ui').innerHTML = `
  <section class="welcome">
    <h1><span>Study</span><span>Slam</span></h1>
    <p class="tagline" data-t="tagline"></p>
    <p data-t="cameraWhy"></p>
    <p class="problem" role="alert" hidden></p>
    <div class="actions">
      <button class="button" id="camera" data-t="useCamera"></button>
      <button class="button quiet" id="mouse" data-t="useMouse"></button>
    </div>
  </section>
  <section class="character" hidden>
    <h2 data-t="character"></h2>
    <p class="how"></p>
    <div class="rows"></div>
    <div class="actions">
      <button class="button" id="ready" data-t="ready"></button>
      <button class="button quiet" id="surprise" data-t="surprise"></button>
    </div>
  </section>
  <i class="pointer" aria-hidden="true" hidden></i>
  <ul class="scores" hidden></ul>
  <section class="prompt" aria-live="polite" hidden>
    <p class="kicker"></p><h2></h2><p class="detail"></p>
    <div class="clock" aria-hidden="true"><i></i></div>
  </section>
  <aside class="corner" hidden><span class="hint"></span></aside>
  <div class="next">
    <button class="button quiet" id="switch" data-t="useMouse"></button>
    <button class="button quiet" id="skip" data-t="skipWarmUp"></button>
    <button class="button quiet" id="leave" data-t="leaveMatch"></button>
    <button class="button quiet" id="test" data-t="startTest"></button>
    <div class="mine">
      <button class="button quiet lang" data-t="language"></button>
      <button class="button quiet" id="dress" data-t="changeCharacter"></button>
    </div>
  </div>
  <section class="result" id="end" hidden><div>
    <h2></h2>
    <ul class="final"></ul>
    <h3></h3>
    <ol class="review" tabindex="0"></ol>
    <div class="actions"><button class="button" id="rematch" data-t="rematch"></button><span data-t="rematchHow"></span></div>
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

type Screen = 'welcome' | 'character' | 'warmUp' | 'lobby' | 'match' | 'end' | 'handTest' | 'tested';

/** The hand test is a tool for checking a camera, not part of the game: open the page with ?handtest. */
const offersTest = new URLSearchParams(location.search).has('handtest');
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
/** Where to go back to after choosing a character. */
let dressedFrom: Screen = 'welcome';
/** Hands have nothing to grab while choosing a character; a match that was interrupted keeps its blocks. */
const nowhere = new World();
nowhere.slots = [];
const dwell = new Dwell<HTMLElement>();
const learned = { point: 0, grab: false, slam: false, sign: false };

/** Where practice blocks appear: spread over the left and the top, never on top of the ring. */
const HOMES = [[0.18, 0.5], [0.3, 0.25], [0.5, 0.3], [0.2, 0.72], [0.38, 0.5]] as const;

const panel = characterPanel(
  $('.character'),
  loadCharacter(),
  (look) => {
    stage.wear(look);
    saveCharacter(look);
  },
  () => {
    if (dressedFrom === 'welcome') go('welcome');
    else warmUp();
  },
);

function translate() {
  document.documentElement.lang = lang;
  document.querySelectorAll<HTMLElement>('[data-t]').forEach((el) => (el.textContent = t(el.dataset.t as Key, lang)));
  $('.problem').hidden = !problem;
  if (problem) $('.problem').textContent = t(problem, lang);
  if (starting) $('#camera').textContent = t('loading', lang);
  if (scene) scene.lang = lang;
  panel.setLang(lang);
  write($('.character .how'), t(camera ? 'characterHow' : 'characterMouse', lang));
  if (screen === 'end') showEnd();
}
translate();
go('welcome');
const stage = openStage();
stage.wear(loadCharacter());
void fontReady();

function openStage() {
  try {
    return new Stage($('#stage'));
  } catch (error) {
    problem = 'noGraphics';
    $('.welcome .actions').hidden = true;
    translate();
    throw error;
  }
}

$('.lang').onclick = () => {
  lang = lang === 'en' ? 'es' : 'en';
  translate();
  dropFocus();
};

/** Otherwise keys would keep pressing whichever button was clicked last. */
function dropFocus() {
  (document.activeElement as HTMLElement | null)?.blur();
}

function go(to: Screen) {
  screen = to;
  const on = (selector: string, ...screens: Screen[]) => ($(selector).hidden = !screens.includes(to));
  on('.welcome', 'welcome');
  on('.character', 'character');
  on('#dress', 'welcome', 'warmUp', 'lobby');
  on('.prompt', 'warmUp', 'lobby', 'match', 'handTest');
  on('.scores', 'match');
  // A panel that is open carries the language button along with its own buttons.
  const panels: Partial<Record<Screen, string>> = { character: '.character .actions', end: '#end .actions', tested: '#tested .actions' };
  if (panels[to]) $(panels[to]).append($('.lang'));
  else $('.mine').prepend($('.lang'));
  on('#skip', 'warmUp');
  on('#leave', 'match', 'handTest');
  on('#end', 'end');
  on('#tested', 'tested');
  $('#switch').hidden = to !== 'warmUp' && to !== 'lobby';
  $('#switch').dataset.t = camera ? 'useMouse' : 'useCamera';
  $('#switch').textContent = t(camera ? 'useMouse' : 'useCamera', lang);
  $('#test').hidden = !offersTest || (to !== 'warmUp' && to !== 'lobby');
  $('.pointer').hidden = true;
  $('.corner').hidden = !camera || to === 'welcome';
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
  world.slots = [{ id: 'ring', ...SLOT }];
}

/** With a camera or mouse ready: carry on with a match that was interrupted, or warm up. */
function begin() {
  problem = null;
  translate();
  if (scene) go('match');
  else warmUp();
}

$('#dress').onclick = () => {
  dressedFrom = screen;
  translate();
  go('character');
};

function warmUp() {
  test = null;
  scene = null;
  clearStage();
  const ready = learned.grab && learned.slam && learned.sign;
  if (!ready) newBlock();
  go(ready ? 'lobby' : 'warmUp');
}

function startMatch() {
  clearStage();
  scene = new MatchScene(world, prepare(MATHS, QUESTIONS), loadRecords(PACK));
  scene.lang = lang;
  scene.start(clock());
  go('match');
}

function finish(now: number) {
  saveRecords(PACK, scene!.match.records('me'));
  endedAt = now;
  go('end');
  showEnd();
}

$('#skip').onclick = () => {
  Object.assign(learned, { grab: true, slam: true, sign: true });
  world.clear();
  go('lobby');
};
$('#rematch').onclick = startMatch;
$('#leave').onclick = $('#practice').onclick = warmUp;

$('#switch').onclick = () => {
  if (camera) return $('#mouse').click();
  go('welcome');
  $('#camera').click();
};

$('#mouse').onclick = () => {
  if (starting && starting !== 'loading') starting.stop();
  starting = null;
  $<HTMLButtonElement>('#camera').disabled = false;
  camera?.stop();
  camera?.video.remove();
  camera = null;
  mouse ??= new MouseInput(window, stage.toStage);
  begin();
};

$('#camera').onclick = async () => {
  const button = $<HTMLButtonElement>('#camera');
  button.disabled = true;
  starting = 'loading';
  problem = null;
  translate();
  const { CameraInput } = await import('./input/camera');
  if (!starting) return; // the player chose the mouse meanwhile
  const mine = (starting = new CameraInput());
  try {
    await mine.start((frame) => apply(tracker.update(frame), frame.t), () => backToWelcome('stopped'));
    if (starting !== mine) return; // the player chose the mouse meanwhile
    starting = null;
    camera = mine;
    $('.corner').prepend(camera.video);
    begin();
  } catch (error) {
    if (starting !== mine) return;
    starting = null;
    console.warn('Camera did not start:', error);
    backToWelcome(cameraProblem(error));
  } finally {
    if (!starting) button.disabled = false;
  }
};

/** A match in progress is kept, and goes on once there is a camera or a mouse again. */
function backToWelcome(why: Key) {
  camera?.video.remove();
  camera = null;
  test = null;
  if (screen === 'end') scene = null;
  hands = hands.map((hand) => ({ ...hand, visible: false, grabbing: false, slam: null, sign: null }));
  hands.forEach((hand, i) => world.update(hand, i));
  problem = why;
  go('welcome'); // first, because the end screen has nothing to show any more
  translate();
}

/** The time of the newest hand picture. Everything in a match is measured on this clock. */
let latest = 0;
const clock = () => Math.max(latest, performance.now() - 200);

/** Runs once per hand picture, so no swing is missed even if drawing is slower. */
function apply(states: HandState[], now: number) {
  const moved = states.reduce((sum, s, i) => sum + (s.visible && hands[i].visible ? Math.hypot(s.x - hands[i].x, s.y - hands[i].y) : 0), 0);
  latest = now;
  hands = states;
  if (screen === 'welcome') return;
  const events = states.flatMap((state, i) => {
    const mine = (screen === 'character' ? nowhere : world).update(state, i);
    stage.react(mine, state.slam !== null, performance.now(), i);
    return mine;
  });
  const pressed = events.some((e) => e.type === 'press');
  const sign = clearestSign(states);

  if (camera && (screen === 'character' || screen === 'warmUp' || screen === 'lobby')) point(states, now);
  if (screen === 'character') {
    if (sign?.name === 'thumbsUp' && sign.ms >= THUMB_MS) $('#ready').click();
  } else if (screen === 'warmUp') {
    learned.point += moved;
    learned.slam ||= pressed;
    learned.sign ||= sign?.name === 'two' && sign.ms >= THUMB_MS;
    if (events.some(dropped)) {
      learned.grab = true;
      setTimeout(() => screen === 'warmUp' && newBlock(), 700);
    }
    if (learned.grab && learned.slam && learned.sign) {
      world.clear();
      go('lobby');
    }
  } else if (screen === 'lobby') {
    if (pressed) startMatch();
  } else if (screen === 'match') {
    scene!.update({ sign }, events, now);
    if (scene!.match.view.phase === 'end') finish(now);
  } else if (screen === 'end') {
    const thumb = sign?.name === 'thumbsUp' && sign.ms >= THUMB_MS && (sign.ms === Infinity || now - sign.ms > endedAt);
    if ((pressed || thumb) && now - endedAt > REMATCH_AFTER_MS) startMatch();
  }
  test?.update(now, events, states.some((s) => s.slam), states.some((s) => s.visible));
}
const EDGE = 44;
/**
 * Where a hand points on the page. Its reach covers the whole page, because buttons lie outside the stage on wide
 * screens, and stops a little inside the edge, so an arm at full stretch still lands on a button in the corner.
 */
const onPage = ({ x, y }: HandState) => ({ x: EDGE + x * (innerWidth - 2 * EDGE), y: EDGE + y * (innerHeight - 2 * EDGE) });

/** On a short screen the panel scrolls when a hand is near its top or bottom. */
function scrollPanel(states: HandState[]) {
  const panel = $('.character');
  if (panel.hidden || panel.scrollHeight <= panel.clientHeight) return;
  const box = panel.getBoundingClientRect();
  const hand = states.filter((s) => s.visible).map(onPage).find(({ x }) => x > box.left && x < box.right);
  if (!hand) return;
  const at = (hand.y - box.top) / box.height;
  panel.scrollTop += at < 0.15 ? -8 : at > 0.85 ? 8 : 0;
}

/** With the camera, holding a hand over a button presses it. */
function point(states: HandState[], now: number) {
  type Aim = { button: HTMLElement | null; x: number; y: number };
  let over: Aim | null = null;
  for (const state of states) {
    if (!state.visible || state.sign?.name === 'thumbsUp') continue;
    const { x, y } = onPage(state);
    const button = document.elementFromPoint(x, y)?.closest<HTMLElement>('.character button, .mine button') ?? null;
    // While dressing, the ring always shows where you point, because the drawn hand stands aside.
    if (!button && screen !== 'character') continue;
    if (!over || (button && (!over.button || button === dwell.target))) over = { button, x, y };
  }
  scrollPanel(states);
  const chosen = dwell.update(over?.button ?? null, now);
  const dot = $('.pointer');
  dot.hidden = !over;
  if (over) {
    dot.style.translate = `${over.x}px ${over.y}px`;
    dot.style.setProperty('--done', String(dwell.progress));
  }
  document.querySelector('.aimed')?.classList.remove('aimed');
  over?.button?.classList.add('aimed');
  chosen?.click();
}
const dropped = (e: StageEvent) => e.type === 'drop' && e.slot !== null;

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

function showWarmUp() {
  const next: Key = learned.point < 1.5 && !learned.grab && !learned.slam ? 'point' : !learned.grab ? 'grab' : !learned.slam ? 'slam' : 'sign';
  say({ title: t(next, lang), detail: camera ? '' : t('mouseHelp', lang) });
}

function showMatch(now: MatchScene) {
  const hud = now.hud(lang, !camera);
  say(hud);
  scoreList($('.scores'), hud.scores);
}

function scoreList(list: HTMLElement, scores: { name: string; points: number; active?: boolean }[]) {
  while (list.children.length < scores.length) {
    const item = document.createElement('li');
    item.append(document.createElement('span'), document.createElement('b'));
    list.append(item);
  }
  scores.forEach(({ name, points, active }, i) => {
    const item = list.children[i];
    write(item.children[0] as HTMLElement, name);
    write(item.children[1] as HTMLElement, String(points));
    item.classList.toggle('active', active === true);
  });
}

function showEnd() {
  const { scores } = scene!.hud(lang);
  const [me, ghost] = scores.map((s) => s.points);
  write($('#end h2'), t(me > ghost ? 'won' : me < ghost ? 'lost' : 'draw', lang));
  scoreList($('#end .final'), scores.map(({ name, points }, i) => ({ name, points, active: points === Math.max(me, ghost) && scores[1 - i].points < points })));
  const missed = scene!.match.missed('me');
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

/** While dressing there is always a hand to look at, even before the camera sees one. */
function onShow(now: number): HandState[] {
  if (camera && hands.some((h) => h.visible)) return hands;
  const wave = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : now / 900;
  const fingers = [0, 1, 2, 3, 4].map((f) => 0.16 + 0.16 * Math.sin(wave - f * 0.5));
  return [{ ...NO_HAND, visible: true, x: 0.42, y: 0.42, fingers }, NO_HAND];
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
  stage.buzzerUp = screen === 'match' ? scene!.buzzerUp : screen !== 'character';
  stage.show = screen === 'character' ? 'dressing' : stage.buzzerUp ? 'normal' : 'small';
  stage.buzzerLit =
    screen === 'match' ? scene!.buzzerLit
    : screen === 'handTest' ? test!.view.step === 'slams' && test!.view.prompting
    : true;
  if (screen === 'warmUp') showWarmUp();
  if (screen === 'lobby') {
    const again = Object.keys(loadRecords(PACK)).length > 0;
    say({ title: t('begin', lang), detail: t(again ? 'ghostYou' : 'beginHow', lang) });
  }
  if (screen === 'match') showMatch(scene!);
  if (test) showTest(test);
  if (screen === 'character') stage.render(nowhere, onShow(now), now);
  else stage.render(world, hands, now);
}
draw();
