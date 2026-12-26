import { HandLandmarker } from '@mediapipe/tasks-vision';
import wasmBinaryPath from '@mediapipe/tasks-vision/vision_wasm_internal.wasm?url';
import wasmLoaderPath from '@mediapipe/tasks-vision/vision_wasm_internal.js?url';
import type { HandFrame, Point } from '../hands/types';

const MODEL =
  'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

/** Follows hands through the webcam, or a phone's camera. Pictures are read on this computer and go nowhere else. */
export class CameraInput {
  readonly video = document.createElement('video');
  /** Hand pictures per second and the time each one takes, for the hand test. */
  readonly speed = { perSecond: 0, workMs: 0 };
  private tracker: HandLandmarker | null = null;
  private stream: MediaStream | null = null;
  private stopped = false;
  private lastT = 0;
  private pictureAt = 0;
  private watch = 0;

  /** `phone`: the picture a phone is sending, instead of the webcam. */
  constructor(private phone?: MediaStream) {}

  /** `onLost` is called once if the camera stops sending pictures while playing. */
  async start(onFrame: (frame: HandFrame) => void, onLost: () => void) {
    try {
      this.stream = this.phone ?? await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 60 }, facingMode: 'user' },
      });
      if (this.stopped) return this.stop();
      this.video.srcObject = this.stream;
      this.video.muted = true;
      this.video.playsInline = true;
      await inTime(this.video.play(), 20000);
      this.tracker = await inTime(loadTracker(), 45000);
      if (this.stopped) return this.stop();
      // The first picture is slow while the graphics card warms up; do it before play starts.
      this.tracker.detectForVideo(this.video, performance.now());
    } catch (error) {
      this.stop();
      throw error;
    }
    this.pictureAt = performance.now();
    this.watch = window.setInterval(() => {
      // A hidden page gets no pictures, which is normal.
      if (document.hidden) this.pictureAt = performance.now();
      const ended = this.stream?.getVideoTracks().some((track) => track.readyState === 'ended');
      if (!ended && performance.now() - this.pictureAt < 3000) return;
      this.stop();
      onLost();
    }, 500);
    this.next(onFrame);
  }

  stop() {
    this.stopped = true;
    clearInterval(this.watch);
    this.stream?.getTracks().forEach((track) => track.stop());
    this.tracker?.close();
    this.tracker = null;
    this.video.srcObject = null;
  }

  private next(onFrame: (frame: HandFrame) => void) {
    this.video.requestVideoFrameCallback((now, info) => {
      if (this.stopped || !this.tracker) return;
      this.next(onFrame); // first, so one bad picture cannot end the game
      // Time of the picture itself, so a slow computer does not make a player look slow.
      // A phone has another clock, so a time that makes no sense is not used.
      const age = now - (info.captureTime ?? now);
      const captured = age >= 0 && age < 500 ? now - age : now;
      const t = Math.max(captured, this.lastT + 1);
      const began = performance.now();
      this.pictureAt = began;
      const found = this.tracker.detectForVideo(this.video, began);
      const work = performance.now() - began;
      if (this.lastT) this.speed.perSecond += 0.05 * (1000 / (t - this.lastT) - this.speed.perSecond);
      this.speed.workMs += 0.05 * (work - this.speed.workMs);
      this.lastT = t;
      onFrame({
        t,
        aspect: this.video.videoWidth / this.video.videoHeight,
        hands: found.landmarks.map((points, i) => ({
          image: points.map((p): Point => ({ x: 1 - p.x, y: p.y, z: p.z })),
          world: found.worldLandmarks[i],
          side: sideOf(found.handedness[i]?.[0]),
        })),
      });
    });
  }
}

function sideOf(guess?: { categoryName: string; score: number }) {
  if (!guess) return 0;
  return (guess.categoryName === 'Left' ? -1 : 1) * guess.score;
}

/** Gives up on a download that hangs. */
function inTime<T>(work: Promise<T>, ms: number) {
  return Promise.race([work, new Promise<never>((_, fail) => setTimeout(() => fail(new Error('Too slow')), ms))]);
}

async function loadTracker() {
  const options = (delegate: 'GPU' | 'CPU') => ({
    baseOptions: { modelAssetPath: MODEL, delegate },
    runningMode: 'VIDEO' as const,
    numHands: 2,
    minHandDetectionConfidence: 0.35, // a second hand is often missed at the usual 0.5
    minTrackingConfidence: 0.4,
  });
  const wasm = { wasmLoaderPath, wasmBinaryPath };
  try {
    return await HandLandmarker.createFromOptions(wasm, options('GPU'));
  } catch {
    return HandLandmarker.createFromOptions(wasm, options('CPU'));
  }
}
