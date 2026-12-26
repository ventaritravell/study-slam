import { HandLandmarker } from '@mediapipe/tasks-vision';
import wasmBinaryPath from '@mediapipe/tasks-vision/vision_wasm_internal.wasm?url';
import wasmLoaderPath from '@mediapipe/tasks-vision/vision_wasm_internal.js?url';
import type { HandFrame, Point } from '../hands/types';

const MODEL =
  'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

/** Follows hands through the webcam. Pictures are read on this computer and go nowhere else. */
export class CameraInput {
  readonly video = document.createElement('video');
  /** Hand pictures per second and the time each one takes, for the hand test. */
  readonly speed = { perSecond: 0, workMs: 0 };
  private tracker: HandLandmarker | null = null;
  private stream: MediaStream | null = null;
  private stopped = false;
  private lastT = 0;

  async start(onFrame: (frame: HandFrame) => void) {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 60 }, facingMode: 'user' },
      });
      this.video.srcObject = this.stream;
      this.video.muted = true;
      this.video.playsInline = true;
      await this.video.play();
      this.tracker = await loadTracker();
      // The first picture is slow while the graphics card warms up; do it before play starts.
      this.tracker.detectForVideo(this.video, performance.now());
    } catch (error) {
      this.stop();
      throw error;
    }
    if (this.stopped) return this.stop();
    this.next(onFrame);
  }

  stop() {
    this.stopped = true;
    this.stream?.getTracks().forEach((track) => track.stop());
    this.tracker?.close();
    this.tracker = null;
    this.video.srcObject = null;
  }

  private next(onFrame: (frame: HandFrame) => void) {
    this.video.requestVideoFrameCallback((now, info) => {
      if (this.stopped || !this.tracker) return;
      // Time of the picture itself, so a slow computer does not make a player look slow.
      const captured = info.captureTime ?? now;
      const t = Math.max(captured, this.lastT + 1);
      const began = performance.now();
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
        })),
      });
      this.next(onFrame);
    });
  }
}

async function loadTracker() {
  const options = (delegate: 'GPU' | 'CPU') => ({
    baseOptions: { modelAssetPath: MODEL, delegate },
    runningMode: 'VIDEO' as const,
    numHands: 2,
    minTrackingConfidence: 0.4,
  });
  const wasm = { wasmLoaderPath, wasmBinaryPath };
  try {
    return await HandLandmarker.createFromOptions(wasm, options('GPU'));
  } catch {
    return HandLandmarker.createFromOptions(wasm, options('CPU'));
  }
}
