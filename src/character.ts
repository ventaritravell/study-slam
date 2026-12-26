/** Everything a player can choose about how they look. */
export const CHOICES = {
  face: ['raccoon', 'panda', 'hedgehog', 'wombat'],
  hat: ['nothing', 'party', 'crown'],
  hand: ['bare', 'glove'],
  glove: [
    { name: 'white', color: 0xf7f4ff }, { name: 'sand', color: 0xebd989 }, { name: 'mint', color: 0x7fdcc8 },
    { name: 'pink', color: 0xff9cc8 }, { name: 'violet', color: 0x9b82f5 }, { name: 'night', color: 0x323a5c },
  ],
  clothes: ['fur', 'stripes', 'varsity', 'hoodie', 'space'],
  object: ['nothing', 'leaf', 'horn', 'watch', 'beads', 'ring', 'bolt'],
} as const;

export type Animal = (typeof CHOICES.face)[number];
export type Character = {
  face: Animal;
  hat: (typeof CHOICES.hat)[number];
  hand: (typeof CHOICES.hand)[number];
  /** A place in CHOICES.glove. */
  glove: number;
  clothes: (typeof CHOICES.clothes)[number];
  object: (typeof CHOICES.object)[number];
};

export const DEFAULT: Character = { face: 'raccoon', hat: 'nothing', hand: 'bare', glove: 0, clothes: 'fur', object: 'nothing' };

type Store = Pick<Storage, 'getItem' | 'setItem'>;
const KEY = 'study-slam:animal';

/** What was chosen last time. The first time it is any of the animals, so friends do not all look the same. */
export function loadCharacter(store?: Store): Character {
  let saved: unknown;
  try {
    store ??= localStorage; // some browsers refuse even to hand this over
    const kept = store.getItem(KEY);
    if (kept === null) return { ...DEFAULT, face: CHOICES.face[Math.floor(Math.random() * CHOICES.face.length)] };
    saved = JSON.parse(kept);
  } catch {
    // Damaged or blocked storage: start with the default.
  }
  return tidyCharacter(saved);
}

/** Whatever was saved or sent, with the default for each part that makes no sense. */
export function tidyCharacter(raw: unknown): Character {
  const saved = Object(raw) as Partial<Record<keyof Character, unknown>>;
  const one = <T>(list: readonly T[], value: unknown, otherwise: T) => (list.includes(value as T) ? (value as T) : otherwise);
  const place = (list: readonly unknown[], value: unknown) => (Number.isInteger(value) && list[value as number] ? (value as number) : 0);
  return {
    face: one(CHOICES.face, saved.face, DEFAULT.face),
    hat: one(CHOICES.hat, saved.hat, DEFAULT.hat),
    hand: one(CHOICES.hand, saved.hand, DEFAULT.hand),
    glove: place(CHOICES.glove, saved.glove),
    clothes: one(CHOICES.clothes, saved.clothes, DEFAULT.clothes),
    object: one(CHOICES.object, saved.object, DEFAULT.object),
  };
}

export function saveCharacter(character: Character, store?: Store) {
  try {
    store ??= localStorage;
    store.setItem(KEY, JSON.stringify(character));
  } catch {
    // Private windows may refuse to save. The choice then lasts until the page closes.
  }
}

export function surprise(now: Character): Character {
  const any = (list: readonly unknown[]) => Math.floor(Math.random() * list.length);
  const pick = <T>(list: readonly T[]) => list[any(list)];
  const next: Character = {
    face: pick(CHOICES.face), hat: pick(CHOICES.hat), hand: pick(CHOICES.hand), glove: any(CHOICES.glove), clothes: pick(CHOICES.clothes), object: pick(CHOICES.object),
  };
  return JSON.stringify(next) === JSON.stringify(now) ? surprise(now) : next;
}
