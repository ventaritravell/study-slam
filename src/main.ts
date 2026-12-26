import '@fontsource/bowlby-one';
import '@fontsource-variable/atkinson-hyperlegible-next';
import './style.css';
import { GoNoGo } from './goNoGo';
import { GestureTracker } from './hands/gestures';
import type { HandState } from './hands/types';
import { t, type Key, type Lang } from './i18n';
import type { CameraInput } from './input/camera';
import { cameraProblem } from './input/cameraProblem';
import { MouseInput } from './input/mouse';
import { PracticeWorld, type StageEvent } from './stage/layout';
import { Stage } from './stage/stage';

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
$('#ui').innerHTML = `
  <button class="button quiet lang" data-t="language"></button>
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
  <section class="prompt" aria-live="polite" hidden><h2></h2><p></p></section>
  <aside class="corner" hidden><span class="hint" data-t="showHand"></span></aside>
  <div class="next" hidden>
    <button class="button quiet" id="switch" data-t="useMouse"></button>
    <button class="button quiet" id="leave" data-t="leave"></button>
    <button class="button quiet" id="test" data-t="startTest"></button>
  </div>
  <section class="result" hidden><div>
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

let lang: Lang = navigator.language.startsWith('es') ? 'es' : 'en';
let problem: Key | null = null;
let starting: CameraInput | 'loading' | null = null;
const world = new PracticeWorld();
const tracker = new GestureTracker();
let hand: HandState = { visible: false, x: 0.5, y: 0.45, curl: 0, grabbing: false, slam: null };
let camera: CameraInput | null = null;
let mouse: MouseInput | null = null;
let test: GoNoGo | null = null;
let testBlockRound = -1;
let nextBlock = 0;
const learned = { point: 0, grab: false, slam: false };

/** Where blocks appear: spread over the left and the top, never on top of the ring. */
const HOMES = [[0.18, 0.5], [0.3, 0.25], [0.5, 0.3], [0.2, 0.72], [0.38, 0.5]] as const;

function translate() {
  document.documentElement.lang = lang;
  document.querySelectorAll<HTMLElement>('[data-t]').forEach((el) => (el.textContent = t(el.dataset.t as Key, lang)));
  $('.problem').hidden = !problem;
  if (problem) $('.problem').textContent = t(problem, lang);
  if (starting) $('#camera').textContent = t('loading', lang);
}
translate();
const stage = openStage();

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
const dropFocus = () => (document.activeElement as HTMLElement | null)?.blur();

function newBlock(index = nextBlock++) {
  const [x, y] = HOMES[index % HOMES.length];
  world.placeBlock('block', x, y);
}

function begin() {
  problem = null;
  translate();
  $('.welcome').hidden = true;
  $('.corner').hidden = !camera;
  practise();
}

function practise() {
  test = null;
  $('.result').hidden = $('#leave').hidden = true;
  $('.prompt').hidden = $('.next').hidden = $('#test').hidden = false;
  $('#switch').hidden = !camera;
  newBlock();
  dropFocus();
}

$('#mouse').onclick = $('#switch').onclick = () => {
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

function backToWelcome(why: Key) {
  camera?.video.remove();
  camera = null;
  test = null;
  hand = { ...hand, visible: false, grabbing: false, slam: null };
  problem = why;
  translate();
  for (const part of ['.prompt', '.next', '.corner', '.result']) $(part).hidden = true;
  $('.welcome').hidden = false;
}

/** Runs once per hand picture, so no swing is missed even if drawing is slower. */
function apply(state: HandState, now: number) {
  const moved = Math.hypot(state.x - hand.x, state.y - hand.y);
  hand = state;
  const events = world.update(state);
  stage.react(events, state.slam !== null, performance.now());
  if (state.visible) learned.point += moved;
  learned.slam ||= events.some((e) => e.type === 'press');
  if (events.some(dropped)) {
    learned.grab = true;
    if (!test) setTimeout(() => !test && newBlock(), 700);
  }
  test?.update(now, events, state.slam !== null, state.visible);
}
const dropped = (e: StageEvent) => e.type === 'drop' && e.inSlot;

function startTest() {
  test = new GoNoGo();
  testBlockRound = -1;
  world.removeBlock('block');
  test.start(performance.now());
  $('.result').hidden = $('#test').hidden = $('#switch').hidden = true;
  $('.prompt').hidden = $('.next').hidden = $('#leave').hidden = false;
  dropFocus();
}
$('#test').onclick = $('#again').onclick = startTest;
$('#practice').onclick = $('#leave').onclick = practise;

function say(title: string, detail: string, now = false) {
  const [h2, p] = [$('.prompt h2'), $('.prompt p')];
  if (h2.textContent !== title) h2.textContent = title;
  if (p.textContent !== detail) p.textContent = detail;
  h2.classList.toggle('now', now);
}

function showPractice() {
  stage.buzzerLit = true;
  const next: Key = learned.point < 1.5 && !learned.grab && !learned.slam ? 'point' : !learned.grab ? 'grab' : !learned.slam ? 'slam' : 'ready';
  say(t(next, lang), mouse ? t('mouseHelp', lang) : '');
}

function showTest(run: GoNoGo) {
  const v = run.view;
  stage.buzzerLit = v.step === 'slams' && v.prompting;
  if (v.step === 'done') {
    $('.prompt').hidden = $('.next').hidden = true;
    if (!$('.result').hidden) return;
    $('.result').hidden = false;
    $('.result h2').dataset.t = v.passed ? 'passed' : 'failed';
    translate();
    $('#r-slams').textContent = `${v.slams} / 20`;
    $('#r-grabs').textContent = `${v.grabs} / 20`;
    $('#r-accidents').textContent = String(v.accidents);
    $('#r-reaction').textContent = `${v.reactionMs} ms`;
    $('#r-speed').textContent = camera ? `${Math.round(camera.speed.perSecond)} (${Math.round(camera.speed.workMs)} ms)` : '–';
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
  const score = v.step === 'calm' ? `${v.secondsLeft} s` : `${v.round + 1} / 20`;
  const title = v.prompting ? now : v.round === 0 ? before : 'wait';
  say(t(title, lang), score, v.prompting && v.step === 'slams');
}

function draw() {
  requestAnimationFrame(draw);
  const now = performance.now();
  if (mouse) apply(mouse.state(), now);
  if (camera) {
    $('.corner').classList.toggle('lost', !hand.visible);
    $('.corner .hint').hidden = hand.visible;
  }
  if (test) showTest(test);
  else if (camera || mouse) showPractice();
  stage.render(world, hand, now);
}
draw();
