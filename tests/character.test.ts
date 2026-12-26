import { describe, expect, it } from 'vitest';
import { CHOICES, DEFAULT, loadCharacter, saveCharacter, surprise, tidyCharacter } from '../src/character';
import { STRINGS } from '../src/i18n';

const store = (value: string | null) => ({ value, getItem() { return this.value; }, setItem(_: string, v: string) { this.value = v; } });

describe('character', () => {
  it('is remembered', () => {
    const s = store(null);
    const mine = { face: 'horns', hand: 'glove', skin: 3, glove: 2, clothes: 'space', object: 'beads' } as const;
    saveCharacter(mine, s);
    expect(loadCharacter(s)).toEqual(mine);
  });
  it.each([null, 'nonsense', '[]', '{"hand":"claw","skin":99,"glove":-1,"clothes":7,"object":null}', '{"skin":1.5}'])('damaged data %s falls back to the default', (v) => {
    expect(loadCharacter(store(v))).toEqual(DEFAULT);
  });
  it('one damaged part does not lose the others', () => {
    expect(loadCharacter(store('{"hand":"glove","skin":99,"clothes":"space"}'))).toEqual({ ...DEFAULT, hand: 'glove', clothes: 'space' });
  });
  it('a surprise is always something you could have chosen, and always different', () => {
    let now = DEFAULT;
    for (let i = 0; i < 200; i++) {
      const next = surprise(now);
      expect(next).not.toEqual(now);
      const s = store(null);
      saveCharacter(next, s);
      expect(loadCharacter(s)).toEqual(next);
      now = next;
    }
  });
  it('every choice has a name in both languages', () => {
    const names = [...CHOICES.face, ...CHOICES.hand, ...CHOICES.clothes, ...CHOICES.object].map((c) => `wear_${c}`);
    names.push(...CHOICES.skin.map((c) => `skin_${c.name}`), ...CHOICES.glove.map((c) => `glove_${c.name}`));
    for (const lang of ['en', 'es'] as const) for (const n of names) expect((STRINGS[lang] as Record<string, string>)[n], `${lang} ${n}`).toBeTruthy();
  });
});

it('a browser that refuses even to look at storage does not stop the game', () => {
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('blocked'); } });
  try {
    expect(() => loadCharacter()).not.toThrow();
  } finally {
    Reflect.deleteProperty(globalThis, 'localStorage');
  }
});
it('a face that is no longer offered becomes the default one', () => {
  expect(tidyCharacter({ face: 'scarf', skin: 3 })).toEqual({ ...DEFAULT, skin: 3 });
});
