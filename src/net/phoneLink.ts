import type { Lang } from '../i18n';
import { tidyCode } from './peer';

/** The address in the QR code. What follows the # is never sent to a server. */
export const phoneLink = (page: string, code: string, lang: Lang) => `${page}#cam=${code}&${lang}`;

/** Whether this page was opened by a phone that is going to be the camera. */
export function readPhoneLink(hash: string): { code: string; lang: Lang } | null {
  const found = /^#cam=([a-z0-9]+)(?:&(en|es))?$/i.exec(hash);
  return found && { code: tidyCode(found[1]), lang: (found[2] as Lang | undefined) ?? 'en' };
}
