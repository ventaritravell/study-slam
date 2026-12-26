import type { Question, Round, Shown, Task } from './types';

/** Picks questions for one match, about a quarter of them to sort, and shuffles everything. */
export function prepare(questions: Question[], count: number, random = Math.random): Round[] {
  const mixed = shuffle(questions, random);
  const sorts = mixed.filter((q) => q.kind === 'sort').slice(0, Math.floor(count / 4));
  const picks = mixed.filter((q) => q.kind === 'pick').slice(0, count - sorts.length);
  const rest = mixed.filter((q) => !sorts.includes(q) && !picks.includes(q));
  const chosen = [...sorts, ...picks, ...rest].slice(0, count);
  return shuffle(chosen, random).map((q) => ({ id: q.id, why: q.why, main: show(q, random), next: show(q.next, random) }));
}

function show(task: Task, random: () => number): Shown {
  const inOrder = task.answers.map((label, i) => ({ id: 'o' + i, label }));
  let options = shuffle(inOrder, random);
  if (task.kind === 'sort' && options.every((o, i) => o === inOrder[i])) options = [...options.slice(1), options[0]];
  return {
    kind: task.kind,
    text: task.text,
    flag: task.flag,
    options,
    right: task.kind === 'pick' ? ['o0'] : inOrder.map((o) => o.id),
  };
}

function shuffle<T>(list: T[], random: () => number): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
