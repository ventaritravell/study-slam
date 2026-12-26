import { FEWEST, tidyDraft, type Draft } from './draft';

/** The quizzes someone made. They are kept in this browser only. */
export type Quiz = { id: string; name: string; drafts: Draft[] };

type Store = Pick<Storage, 'getItem' | 'setItem'>;
const KEY = 'study-slam:quizzes';
const CHOSEN = 'study-slam:quiz';
export const NAME = 40;

export function loadQuizzes(store?: Store): Quiz[] {
  try {
    store ??= localStorage;
    const saved: unknown = JSON.parse(store.getItem(KEY) ?? '[]');
    if (!Array.isArray(saved)) return [];
    return saved.map(tidyQuiz).filter((q) => q !== null);
  } catch {
    return [];
  }
}

function tidyQuiz(raw: unknown): Quiz | null {
  const { id, name, drafts } = Object(raw) as Partial<Record<keyof Quiz, unknown>>;
  const good = (Array.isArray(drafts) ? drafts : []).map(tidyDraft).filter((d) => d !== null);
  if (typeof id !== 'string' || !id || good.length < FEWEST) return null;
  return { id, name: String(name ?? '').trim().slice(0, NAME) || '?', drafts: good };
}

/** False when the browser has no room for it or keeps nothing. */
export function saveQuizzes(quizzes: Quiz[], store?: Store) {
  try {
    store ??= localStorage;
    store.setItem(KEY, JSON.stringify(quizzes));
    return true;
  } catch {
    return false;
  }
}

/** The id of the quiz to play, or '' for flags and countries. */
export function loadChosen(quizzes: Quiz[], store?: Store) {
  try {
    store ??= localStorage;
    const id = store.getItem(CHOSEN) ?? '';
    return quizzes.some((q) => q.id === id) ? id : '';
  } catch {
    return '';
  }
}

export function saveChosen(id: string, store?: Store) {
  try {
    store ??= localStorage;
    store.setItem(CHOSEN, id);
  } catch {
    // It lasts until the page closes.
  }
}
