import { expect, it } from 'vitest';
import { STRINGS, t } from '../src/i18n';

it('English and Spanish have the same texts, none empty', () => {
  expect(Object.keys(STRINGS.es).sort()).toEqual(Object.keys(STRINGS.en).sort());
  for (const lang of ['en', 'es'] as const) for (const s of Object.values(STRINGS[lang])) expect(s.trim()).not.toBe('');
});
it('looks texts up by language', () => {
  expect(t('findRed', 'en')).not.toBe(t('findRed', 'es'));
});
