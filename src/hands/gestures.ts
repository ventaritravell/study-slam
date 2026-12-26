import { SignHolder, fingerCurls, readSign } from './signs';
import { HandPoser, handPoints } from './pose';
import { OneEuro } from './smoothing';
import { NO_HAND, type Hand, type HandFrame, type HandState, type Point, type Slam } from './types';

// All distances below are in "hands" (wrist to middle knuckle), so sitting near or far changes nothing.
const SLAM_DROP = 1; // a slam falls at least this far...
const SLAM_WINDOW_MS = 200; // ...within this time
const SLAM_SPEED = 8; // ...and at some point is this fast, in hands per second; lowering a tired arm is not
const LOST_DROP = 0.3; // enough, if the hand was falling this fast when the picture blurred and it vanished
const LOST_SPEED = 8; // hands per second
const STILL_SPEED = 1; // slower than this ends a swing
const REARM_MS = 250;

const GRAB_CURL = 0.7;
const RELEASE_CURL = 0.45;
const POINTING = 0.3; // with the index finger straighter than this it is a sign, not a fist
const SIGN_SPEED = 1; // hands per second; signs are made with a hand that is roughly still, unlike pointing
const CONFIRM_FRAMES = 2;

export const LOST_MS = 300;
const MAX_JUMP = 2.5; // a "hand" further away than this between pictures is another hand...
const MAX_GAP_JUMP = 6; // ...or this far, if ours was out of sight for a while
const SAME_PLACE = 0.7;
const KEEP_MS = 320;

/** Middle part of the picture that covers the whole stage, so players never reach out of view. */
export const REACH = { x0: 0.2, x1: 0.8, y0: 0.2, y1: 0.8 };

const WRIST = 0;
const MIDDLE_KNUCKLE = 9;

type Sample = { t: number; x: number; y: number }; // y in picture heights, x corrected to match

export class GestureTracker {
  private size = 0;
  private path: Sample[] = [];
  private last: Sample | null = null;
  private others: Sample[] = []; // hands in view that are not the one playing
  private seenAt = -Infinity;
  private armed = true;
  private slammedAt = -Infinity;
  /** A slam seen in the first picture after a gap. When a hand leaves, the tracker may invent one last hand lower down. */
  private unsure: { slam: Slam; from: number; y: number } | null = null;
  private missed = false;
  private changing = 0;
  private smoothX = new OneEuro();
  private smoothY = new OneEuro();
  private smoothKnuckles = new OneEuro();
  private signs = new SignHolder();
  private poser = new HandPoser();
  private state: HandState = NO_HAND;

  update(frame: HandFrame): HandState {
    const hand = this.choose(frame);
    this.state = { ...this.state, slam: null };
    if (hand) this.follow(hand, frame);
    else this.miss(frame);
    return this.state;
  }

  /** Stays with the hand already playing. Without one, takes the largest, which is usually the nearest. */
  private choose({ hands, t, aspect }: HandFrame): Hand | null {
    const seen = hands.map((hand) => ({ hand, t, ...palm(hand.image, aspect), length: palmLength(hand.image, aspect) }));
    const last = this.last;
    if (!last || t - this.seenAt >= LOST_MS) {
      const largest = seen.reduce<(typeof seen)[number] | null>((a, b) => (a && a.length >= b.length ? a : b), null);
      this.others = seen.filter((s) => s !== largest);
      return largest?.hand ?? null;
    }
    const away = (s: Sample, from: Sample) => Math.hypot(s.x - from.x, s.y - from.y) / this.size;

    // First recognise the hands we already know are someone else's, or the player's resting hand.
    const known = new Set<Sample>();
    for (const other of this.others) {
      const match = seen
        .filter((s) => !known.has(s) && away(s, other) < SAME_PLACE && away(s, other) < away(s, last))
        .sort((a, b) => away(a, other) - away(b, other))[0];
      if (match) known.add(match);
    }
    const reach = Math.min(MAX_GAP_JUMP, MAX_JUMP * Math.max(1, (t - this.seenAt) / 50));
    const mine = seen
      .filter((s) => !known.has(s) && away(s, last) <= reach)
      .sort((a, b) => away(a, last) - away(b, last))[0];
    const others = seen.filter((s) => s !== mine);
    if (others.length) this.others = others;
    else if (mine && hands.length === 1) this.others = this.others.filter((o) => t - o.t < LOST_MS);
    return mine?.hand ?? null;
  }

  private follow(hand: Hand, { t, aspect }: HandFrame) {
    if (!this.state.visible) {
      this.smoothX.reset();
      this.smoothY.reset();
      this.smoothKnuckles.reset();
      this.path = [];
      this.size = 0;
    }
    const length = palmLength(hand.image, aspect);
    this.size = this.size ? this.size + 0.15 * (length - this.size) : length;
    this.seenAt = t;

    const at: Sample = { t, ...palm(hand.image, aspect) };
    this.last = at;
    this.path.push(at);
    while (t - this.path[0].t > KEEP_MS) this.path.shift();

    this.state.visible = true;
    this.state.x = this.smoothX.filter(reachX(at.x / aspect), t);
    this.state.y = this.smoothY.filter(reachY(at.y), t);
    this.state.knuckles = this.smoothKnuckles.filter(reachY((hand.image[5].y + hand.image[17].y) / 2, -1), t);
    this.state.pose = this.poser.update(handPoints(hand, aspect), hand.side);
    this.state.fingers = fingerCurls(hand.world);
    const sign = readSign(hand.image, this.state.fingers, this.size);
    this.grab(this.state.fingers, sign === 'thumbsUp');
    this.state.sign = this.signs.update(this.steady() ? sign : null, t);
    this.state.slam = this.swing(at, aspect);
    this.missed = false;
  }

  /** Slower than a wave, measured over the last pictures. */
  private steady() {
    const few = this.path.slice(-4);
    const [a, b] = [few[0], few[few.length - 1]];
    return Math.hypot(b.x - a.x, b.y - a.y) / this.size <= (SIGN_SPEED * (b.t - a.t)) / 1000 + 0.05;
  }

  /** A thumbs up looks like a fist, but does not start a grab. It does not end one either: thumbs wander. */
  private grab([, index, middle, ring, little]: number[], thumbsUp: boolean) {
    const amount = (index + middle + ring + little) / 4;
    this.state.curl = amount;
    const wants = (this.state.grabbing || !thumbsUp) && index > POINTING && amount > (this.state.grabbing ? RELEASE_CURL : GRAB_CURL);
    this.changing = wants === this.state.grabbing ? 0 : this.changing + 1;
    if (this.changing >= CONFIRM_FRAMES) {
      this.state.grabbing = wants;
      this.changing = 0;
    }
  }

  private swing(now: Sample, aspect: number): Slam | null {
    const before = this.path.at(-2);
    if (!before) return null;
    if (this.unsure) {
      const { slam, from, y } = this.unsure;
      this.unsure = null;
      // The hand is still there, and still well below where it came from: it was real.
      if (now.y - from > (y - from) / 2) return this.slam(slam.t, slam.x);
    }
    if (!this.armed) {
      if (this.speed(before, now) < STILL_SPEED && now.t - this.slammedAt > REARM_MS) {
        this.armed = true;
        this.path = [now];
      }
      return null;
    }
    // After a gap, the last picture before it is still part of the swing.
    const since = now.t - Math.max(SLAM_WINDOW_MS, now.t - before.t + 1);
    const top = highest(this.path.filter((s) => s.t >= since));
    const drop = (now.y - top.y) / this.size;
    if (drop < SLAM_DROP || Math.abs(now.x - top.x) > now.y - top.y || this.topSpeed() < SLAM_SPEED) return null;
    // The hand crossed the line somewhere between the last two pictures: work out when.
    const extra = (drop - SLAM_DROP) * this.size;
    const share = Math.min(1, extra / Math.max(1e-6, now.y - before.y));
    const [when, x] = [now.t - share * (now.t - before.t), (top.x + now.x) / 2 / aspect];
    if (!this.missed) return this.slam(when, reachX(x));
    this.unsure = { slam: { t: when, x: reachX(x) }, from: top.y, y: now.y };
    return null;
  }

  private miss({ t, aspect }: HandFrame) {
    this.missed = true;
    if (this.unsure) {
      this.unsure = null;
      this.path.pop(); // that hand was never there
      this.last = this.path.at(-1) ?? this.last;
    }
    // The path is kept: fast hands often vanish for one picture and reappear at the end of the swing.
    const now = this.path.at(-1);
    if (now && this.armed) {
      const top = highest(this.path);
      const drop = (now.y - top.y) / this.size;
      // The tracker often lags for a picture before it loses the hand, so take the fastest recent step.
      const speed = Math.max(0, ...this.path.slice(-4).map((s, i, few) => (i ? this.speed(few[i - 1], s) : 0)));
      const straight = Math.abs(now.x - top.x) <= now.y - top.y;
      if (drop >= LOST_DROP && speed >= LOST_SPEED && straight) {
        this.state.slam = this.slam(t, reachX((top.x + now.x) / 2 / aspect));
      }
    }
    if (t - this.seenAt >= LOST_MS) {
      this.state.visible = false;
      this.path = [];
      this.state.grabbing = false;
      this.state.sign = null;
      this.signs.reset();
      this.poser.reset();
      this.changing = 0;
      this.armed = true;
    }
  }

  /** How fast the hand fell between two pictures, in hands per second. */
  private speed(from: Sample, to: Sample) {
    return ((to.y - from.y) / this.size / (to.t - from.t)) * 1000;
  }

  /** Fastest fall in the recent path, measured over at least 60 ms so shaking does not count. */
  private topSpeed() {
    let best = 0;
    for (let i = 0; i < this.path.length; i++) {
      const end = this.path.slice(i + 1).find((s) => s.t - this.path[i].t >= 60);
      if (end) best = Math.max(best, this.speed(this.path[i], end));
    }
    return best;
  }

  private slam(t: number, x: number): Slam {
    this.armed = false;
    this.slammedAt = t;
    return { t, x };
  }
}

const highest = (path: Sample[]) => path.reduce((a, b) => (b.y <= a.y ? b : a));

export function palm(image: Point[], aspect: number) {
  const [a, b, c] = [image[WRIST], image[5], image[17]];
  return { x: ((a.x + b.x + c.x) / 3) * aspect, y: (a.y + b.y + c.y) / 3 };
}

export function palmLength(image: Point[], aspect: number) {
  const span = (i: number, j: number) => Math.hypot((image[i].x - image[j].x) * aspect, image[i].y - image[j].y);
  // The palm looks short when it tips towards the camera; its width then gives a better answer.
  return Math.max(span(WRIST, MIDDLE_KNUCKLE), 1.2 * span(5, 17), 0.01);
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const reachX = (x: number) => clamp((x - REACH.x0) / (REACH.x1 - REACH.x0));
const reachY = (y: number, least = 0) => Math.max(least, Math.min(1, (y - REACH.y0) / (REACH.y1 - REACH.y0)));
