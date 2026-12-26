import { OneEuro } from './smoothing';
import type { Hand, HandFrame, HandState, Point, Slam } from './types';

// All distances below are in "hands" (wrist to middle knuckle), so sitting near or far changes nothing.
const SLAM_DROP = 1; // a slam falls at least this far...
const SLAM_WINDOW_MS = 200; // ...within this time
const LOST_DROP = 0.3; // enough, if the hand was falling this fast when the picture blurred and it vanished
const LOST_SPEED = 8; // hands per second
const STILL_SPEED = 1; // slower than this ends a swing
const REARM_MS = 250;

const GRAB_CURL = 0.7;
const RELEASE_CURL = 0.45;
const CONFIRM_FRAMES = 2;

const LOST_MS = 300;
const MAX_JUMP = 2.5; // a "hand" further away than this between frames is another hand

/** Middle part of the picture that covers the whole stage, so players never reach out of view. */
const REACH = { x0: 0.2, x1: 0.8, y0: 0.2, y1: 0.8 };

const WRIST = 0;
const MIDDLE_KNUCKLE = 9;
const FINGERS = [
  [5, 8],
  [9, 12],
  [13, 16],
  [17, 20],
];

type Sample = { t: number; x: number; y: number }; // y in picture heights, x corrected to match

export class GestureTracker {
  private size = 0;
  private path: Sample[] = [];
  private last: Sample | null = null;
  private seenAt = -Infinity;
  private armed = true;
  private slammedAt = -Infinity;
  private changing = 0;
  private smoothX = new OneEuro();
  private smoothY = new OneEuro();
  private state: HandState = { visible: false, x: 0.5, y: 0.5, curl: 0, grabbing: false, slam: null };

  update(frame: HandFrame): HandState {
    const hand = this.choose(frame);
    this.state = { ...this.state, slam: null };
    if (hand) this.follow(hand, frame);
    else this.miss(frame);
    return this.state;
  }

  private choose({ hands, t, aspect }: HandFrame): Hand | null {
    const last = this.last;
    const tracking = last && t - this.seenAt < LOST_MS;
    let best: Hand | null = null;
    let bestScore = Infinity;
    for (const hand of hands) {
      const p = palm(hand.image, aspect);
      const score = tracking ? Math.hypot(p.x - last.x, p.y - last.y) / this.size : -palmLength(hand.image, aspect);
      if (tracking && score > MAX_JUMP) continue;
      if (score < bestScore) [best, bestScore] = [hand, score];
    }
    return best;
  }

  private follow(hand: Hand, { t, aspect }: HandFrame) {
    if (!this.state.visible) {
      this.smoothX.reset();
      this.smoothY.reset();
      this.path = [];
      this.size = 0;
    }
    const length = palmLength(hand.image, aspect);
    this.size = this.size ? this.size + 0.15 * (length - this.size) : length;
    this.seenAt = t;

    const at: Sample = { t, ...palm(hand.image, aspect) };
    this.last = at;
    this.path.push(at);
    while (t - this.path[0].t > SLAM_WINDOW_MS) this.path.shift();

    this.state.visible = true;
    this.state.x = this.smoothX.filter(reachX(at.x / aspect), t);
    this.state.y = this.smoothY.filter(reachY(at.y), t);
    this.grab(curl(hand.world));
    this.state.slam = this.swing(at, aspect);
  }

  private grab(amount: number) {
    this.state.curl = amount;
    const wants = this.state.grabbing ? amount > RELEASE_CURL : amount > GRAB_CURL;
    this.changing = wants === this.state.grabbing ? 0 : this.changing + 1;
    if (this.changing >= CONFIRM_FRAMES) {
      this.state.grabbing = wants;
      this.changing = 0;
    }
  }

  private swing(now: Sample, aspect: number): Slam | null {
    const before = this.path.at(-2);
    if (!before) return null;
    if (!this.armed) {
      const speed = (now.y - before.y) / this.size / ((now.t - before.t) / 1000);
      if (speed < STILL_SPEED && now.t - this.slammedAt > REARM_MS) {
        this.armed = true;
        this.path = [now];
      }
      return null;
    }
    const top = this.path.reduce((a, b) => (b.y <= a.y ? b : a));
    const drop = (now.y - top.y) / this.size;
    if (drop < SLAM_DROP || Math.abs(now.x - top.x) > now.y - top.y) return null;
    // The hand crossed the line somewhere between the last two pictures: work out when.
    const extra = (drop - SLAM_DROP) * this.size;
    const share = Math.min(1, extra / Math.max(1e-6, now.y - before.y));
    return this.slam(now.t - share * (now.t - before.t), (top.x + now.x) / 2 / aspect);
  }

  private miss({ t, aspect }: HandFrame) {
    // The path is kept: fast hands often vanish for one picture and reappear at the end of the swing.
    const now = this.path.at(-1);
    if (now && this.armed) {
      const top = this.path.reduce((a, b) => (b.y <= a.y ? b : a));
      const drop = (now.y - top.y) / this.size;
      const speed = drop / ((now.t - top.t) / 1000 || Infinity);
      const straight = Math.abs(now.x - top.x) <= now.y - top.y;
      if (drop >= LOST_DROP && speed >= LOST_SPEED && straight) {
        this.state.slam = this.slam(t, (top.x + now.x) / 2 / aspect);
      }
    }
    if (t - this.seenAt >= LOST_MS) {
      this.state.visible = false;
      this.path = [];
      this.state.grabbing = false;
      this.changing = 0;
      this.armed = true;
    }
  }

  private slam(t: number, x: number): Slam {
    this.armed = false;
    this.slammedAt = t;
    return { t, x: reachX(x) };
  }
}

function palm(image: Point[], aspect: number) {
  const [a, b, c] = [image[WRIST], image[5], image[17]];
  return { x: ((a.x + b.x + c.x) / 3) * aspect, y: (a.y + b.y + c.y) / 3 };
}

function palmLength(image: Point[], aspect: number) {
  const span = (i: number, j: number) => Math.hypot((image[i].x - image[j].x) * aspect, image[i].y - image[j].y);
  // The palm looks short when it tips towards the camera; its width then gives a better answer.
  return Math.max(span(WRIST, MIDDLE_KNUCKLE), 1.2 * span(5, 17), 0.01);
}

/** 0 for an open hand, 1 for a fist. Fingertips come back towards the wrist when fingers close. */
function curl(world: Point[]) {
  const d = (i: number) =>
    Math.hypot(world[i].x - world[WRIST].x, world[i].y - world[WRIST].y, world[i].z - world[WRIST].z);
  const ratio = FINGERS.reduce((sum, [knuckle, tip]) => sum + d(tip) / d(knuckle), 0) / FINGERS.length;
  return clamp((1.85 - ratio) / 0.95);
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const reachX = (x: number) => clamp((x - REACH.x0) / (REACH.x1 - REACH.x0));
const reachY = (y: number) => clamp((y - REACH.y0) / (REACH.y1 - REACH.y0));
