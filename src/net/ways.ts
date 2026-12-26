import type { Link } from './room';

/** A line to a room, however it was made. */
export type Way = { link: Link; close(): void };

/** The direct line gets a head start. If it is slow or fails, the way round is tried too, and the first one to work is used. */
export async function firstWay(direct: Promise<Way>, goRound: () => Promise<Way>, headStartMs: number): Promise<Way> {
  let settled = false;
  const only = (way: Way) => {
    if (settled) way.close(); // the other one was quicker
    settled = true;
    return way;
  };
  const first = direct.then(only);
  first.catch(() => {}); // looked at below
  let timer: ReturnType<typeof setTimeout>;
  const pause = new Promise<void>((done) => (timer = setTimeout(done, headStartMs)));
  const round = Promise.race([pause, direct.then(() => {}, () => {})]).then(() => {
    clearTimeout(timer);
    if (settled) throw new Error('not needed');
    return goRound().then(only);
  });
  try {
    return await Promise.any([first, round]);
  } catch {
    return await first; // throws the reason that says most
  }
}
