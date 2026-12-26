import type { Match, Records } from './match';

const THINKS_MS = 2200; // from getting the turn to answering
const STEALS_MS = 1800;

/** Plays the way someone played before: same buzz times, same answers. */
export class Ghost {
  private planned = '';
  private actAt = Infinity;

  constructor(private id: string, private records: Records) {}

  update(match: Match, t: number) {
    const v = match.view;
    const plan = this.records[match.round.id] ?? pace(match.round.id);
    const moment = `${v.index}:${v.phase}`;
    if (moment !== this.planned) {
      this.planned = moment;
      this.actAt = Infinity;
      if (v.phase === 'buzz') this.actAt = v.openedAt + plan.ms;
      if (v.phase === 'steal' && match.mayBuzz(this.id) && plan.right) this.actAt = v.openedAt + STEALS_MS;
      if (v.phase === 'answer' && v.askedTo === this.id) this.actAt = v.openedAt + THINKS_MS;
    }
    if (t < this.actAt) return;
    const when = this.actAt;
    this.actAt = Infinity;
    if (v.phase !== 'answer') return match.buzz(this.id, when, t);
    const { right, options } = v.task!;
    const wrong = right.length > 1 ? [...right].reverse() : [options.find((o) => o.id !== right[0])!.id];
    match.answer(this.id, plan.right ? right : wrong, t);
  }
}

/** For questions nobody has played on this computer: a middling player, the same every time. */
function pace(questionId: string) {
  let n = 7;
  for (const c of questionId) n = (n * 31 + c.charCodeAt(0)) % 100003;
  return { ms: 3500 + (n % 45) * 100, right: n % 10 < 6 };
}

type Store = Pick<Storage, 'getItem' | 'setItem'>;
const key = (pack: string) => `study-slam:ghost:${pack}`;

export function loadRecords(pack: string, store?: Store): Records {
  try {
    store ??= localStorage; // some browsers refuse even to hand this over
    const saved: unknown = JSON.parse(store.getItem(key(pack)) ?? '{}');
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
    return Object.fromEntries(
      Object.entries(saved as Records).filter(([, r]) => r && Number.isFinite(r.ms) && r.ms >= 0 && typeof r.right === 'boolean'),
    );
  } catch {
    return {};
  }
}

export function saveRecords(pack: string, records: Records, store?: Store) {
  try {
    store ??= localStorage;
    store.setItem(key(pack), JSON.stringify({ ...loadRecords(pack, store), ...records }));
  } catch {
    // Private windows may refuse to save. The next match then uses the built-in pace.
  }
}
