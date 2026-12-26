import '@fontsource/bowlby-one';
import '@fontsource-variable/atkinson-hyperlegible-next';
import './style.css';
import { t, type Key, type Lang } from './i18n';
import { cameraProblem } from './input/cameraProblem';
import { RoomError } from './net/peer';
import { sendPicture } from './net/phone';

/** The page a phone shows while it is the camera for a computer. It has no game in it. */
export function beCamera(code: string, lang: Lang) {
  document.documentElement.lang = lang;
  document.querySelector('#stage')!.remove();
  const ui = document.querySelector<HTMLElement>('#ui')!;
  ui.innerHTML = `
    <section class="sender">
      <video autoplay playsinline muted hidden></video>
      <div>
        <h1></h1>
        <p class="how"></p>
        <p class="problem" role="alert" hidden></p>
        <div class="actions"><button class="button" id="go"></button><button class="button quiet" id="turn" hidden></button></div>
      </div>
    </section>`;
  const $ = <T extends HTMLElement>(selector: string) => ui.querySelector<T>(selector)!;
  const say = (selector: string, key: Key) => ($(selector).textContent = t(key, lang));
  const video = $<HTMLVideoElement>('video');
  let facing: 'user' | 'environment' = 'user';
  let stream: MediaStream | null = null;
  let line: Awaited<ReturnType<typeof sendPicture>> | null = null;
  let awake: WakeLockSentinel | null = null;

  const open = () =>
    navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30 }, facingMode: facing },
    });
  const show = (next: MediaStream) => {
    stream = next;
    next.getVideoTracks()[0].contentHint = 'motion'; // when the wifi is slow, rather less sharp than late
    video.srcObject = next;
    video.hidden = false;
    video.classList.toggle('mirror', facing === 'user');
  };
  /** A phone that goes to sleep stops filming. */
  const stayAwake = async () => {
    awake = (await navigator.wakeLock?.request('screen').catch(() => null)) ?? null;
  };

  function rest(why?: Key) {
    stream?.getTracks().forEach((track) => track.stop());
    void awake?.release();
    stream = line = awake = null;
    video.srcObject = null;
    video.hidden = $('#turn').hidden = true;
    $<HTMLButtonElement>('#go').disabled = false;
    say('h1', 'phoneTitle');
    say('.how', 'phoneHow');
    say('#go', 'useCamera');
    say('#turn', 'phoneTurn');
    $('.problem').hidden = !why;
    if (why) say('.problem', why);
  }
  rest();

  $('#go').onclick = async () => {
    if (line) {
      line.close();
      return rest();
    }
    $<HTMLButtonElement>('#go').disabled = true;
    say('#go', 'connecting');
    $('.problem').hidden = true;
    try {
      show(await open());
    } catch (error) {
      const why = cameraProblem(error);
      return rest(why === 'refused' ? 'phoneRefused' : 'phoneBusy');
    }
    try {
      line = await sendPicture(code, stream!, () => line && rest('phoneEnded'));
    } catch (error) {
      return rest(error instanceof RoomError ? error.why : 'noConnection');
    }
    void stayAwake();
    say('h1', 'phoneOn');
    say('.how', 'phoneStand');
    say('#go', 'phoneStop');
    $<HTMLButtonElement>('#go').disabled = false;
    $('#turn').hidden = false;
  };

  $('#turn').onclick = async () => {
    const button = $<HTMLButtonElement>('#turn');
    button.disabled = true;
    // Many phones open only one camera at a time, so the first one is closed before.
    stream?.getTracks().forEach((track) => track.stop());
    facing = facing === 'user' ? 'environment' : 'user';
    try {
      show(await open());
      await line?.swap(stream!.getVideoTracks()[0]);
    } catch {
      line?.close();
      rest('phoneBusy');
    }
    button.disabled = false;
  };

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && line) void stayAwake(); // the phone lets go of it when the page is hidden
  });
  addEventListener('pagehide', () => line?.close());
}
