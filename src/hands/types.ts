export type Point = { x: number; y: number; z: number };

/** 21 landmarks. `image` is mirrored like a mirror, 0..1, y down. `world` is in real-life proportions. */
export type Hand = { image: Point[]; world: Point[] };

/** `t` is when the camera captured the picture, in ms. `aspect` is picture width / height. */
export type HandFrame = { t: number; aspect: number; hands: Hand[] };

/** When and where a swing happened. `x` uses the same 0..1 reach area as HandState. */
export type Slam = { t: number; x: number };

/** `x` and `y` are 0..1 across the area a player can comfortably reach, y down. `curl` is 0 open, 1 fist. */
export type HandState = {
  visible: boolean;
  x: number;
  y: number;
  curl: number;
  grabbing: boolean;
  slam: Slam | null;
};
