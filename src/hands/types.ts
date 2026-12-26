import type { HandPose } from './pose';

export type Point = { x: number; y: number; z: number };

/** 21 landmarks. `image` is mirrored like a mirror, 0..1, y down. `world` is in real-life proportions. */
export type Hand = {
  image: Point[];
  world: Point[];
  /** Which hand it seems to be: below 0 a left one, above 0 a right one, 1 being quite sure. Infinite when it is known. */
  side?: number;
};

/** `t` is when the camera captured the picture, in ms. `aspect` is picture width / height. */
export type HandFrame = { t: number; aspect: number; hands: Hand[] };

/** When and where a swing happened. `x` uses the same 0..1 reach area as HandState. */
export type Slam = { t: number; x: number; /** For keys, which are stamped late: the real moment. */ pressedAt?: number };

export type SignName = 'one' | 'two' | 'three' | 'four' | 'thumbsUp';
/** A sign and how long it has been held, in ms. Keys need no holding, so theirs is Infinity. */
export type Sign = { name: SignName; ms: number };

/** `x` and `y` are 0..1 across the area a player can comfortably reach, y down. `curl` is 0 open, 1 fist. */
export type HandState = {
  visible: boolean;
  x: number;
  y: number;
  /** Height of the knuckles, like `y`. They come down when the wrist bends, even if the arm stays where it is. */
  knuckles?: number;
  curl: number;
  grabbing: boolean;
  /** A mouse: it presses things by clicking, not by coming down on them. */
  clicks?: boolean;
  slam: Slam | null;
  /** How closed each finger is, 0..1: thumb, index, middle, ring, little. */
  fingers: number[];
  sign: Sign | null;
  /** Every joint, to draw the hand exactly as it is held. Null without a camera. */
  pose: HandPose | null;
};

export const NO_HAND: HandState = {
  visible: false, x: 0.5, y: 0.5, curl: 0, grabbing: false, slam: null, fingers: [0, 0, 0, 0, 0], sign: null, pose: null,
};
