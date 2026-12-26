/** Everything a player can choose about how they look. */
export const CHOICES = {
  face: ['puff', 'pebble', 'horns', 'ears', 'glasses', 'cap'],
  hand: ['bare', 'glove'],
  skin: [
    { name: 'blue', color: 0x0a74ee }, { name: 'sky', color: 0x7688ea }, { name: 'pink', color: 0xf07fb4 }, { name: 'teal', color: 0x43b3af }, { name: 'sand', color: 0xe8cf74 },
    { name: 'coral', color: 0xf47f5e }, { name: 'cream', color: 0xf0d9bd }, { name: 'brown', color: 0x96592f },
  ],
  glove: [
    { name: 'white', color: 0xf7f4ff }, { name: 'sand', color: 0xebd989 }, { name: 'mint', color: 0x7fdcc8 },
    { name: 'pink', color: 0xff9cc8 }, { name: 'violet', color: 0x9b82f5 }, { name: 'night', color: 0x323a5c },
  ],
  clothes: ['fur', 'stripes', 'varsity', 'hoodie', 'space'],
  object: ['nothing', 'watch', 'beads', 'ring', 'bolt'],
} as const;

export type Character = {
  face: (typeof CHOICES.face)[number];
  hand: (typeof CHOICES.hand)[number];
  /** Places in CHOICES.skin and CHOICES.glove. */
  skin: number;
  glove: number;
  clothes: (typeof CHOICES.clothes)[number];
  object: (typeof CHOICES.object)[number];
};

export const DEFAULT: Character = { face: 'puff', hand: 'bare', skin: 0, glove: 0, clothes: 'fur', object: 'nothing' };

type Store = Pick<Storage, 'getItem' | 'setItem'>;
const KEY = 'study-slam:creature';

export function loadCharacter(store?: Store): Character {
  let saved: unknown;
  try {
    store ??= localStorage; // some browsers refuse even to hand this over
    saved = JSON.parse(store.getItem(KEY) ?? '{}');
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
    hand: one(CHOICES.hand, saved.hand, DEFAULT.hand),
    skin: place(CHOICES.skin, saved.skin),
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
    face: pick(CHOICES.face), hand: pick(CHOICES.hand), skin: any(CHOICES.skin), glove: any(CHOICES.glove), clothes: pick(CHOICES.clothes), object: pick(CHOICES.object),
  };
  return JSON.stringify(next) === JSON.stringify(now) ? surprise(now) : next;
}
