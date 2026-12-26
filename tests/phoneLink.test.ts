import { expect, it } from 'vitest';
import { phoneLink, readPhoneLink } from '../src/net/phoneLink';

it('reads back the link in the QR code, with the language of the computer', () => {
  const link = new URL(phoneLink('https://example.org/game/', 'ABC234', 'es'));
  expect(readPhoneLink(link.hash)).toEqual({ code: 'ABC234', lang: 'es' });
  expect(link.search).toBe('');
});

it('does not mistake an invite to a room, or nothing, for a phone', () => {
  for (const hash of ['', '#', '#ABC234', '#cam=', '#cam=<b>', '#camera']) expect(readPhoneLink(hash)).toBeNull();
});
