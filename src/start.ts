import { readPhoneLink } from './net/phoneLink';

// A phone that is only the camera does not need the game, which is large.
const phone = readPhoneLink(location.hash);
if (phone) void import('./phone').then(({ beCamera }) => beCamera(phone.code, phone.lang));
else void import('./main');
