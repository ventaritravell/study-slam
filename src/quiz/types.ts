import type { Lang } from '../i18n';

export type Text = Record<Lang, string>;

/**
 * `answers`: for "pick", the right one first. For "sort", in the right order.
 * They are shuffled before play.
 */
export type Task = { kind: 'pick' | 'sort'; text: Text; answers: Text[] };
export type Question = Task & { id: string; why: Text; next: Task };

/** A task as shown: shuffled options with ids. `right` lists the right ids in order. */
export type Shown = { kind: 'pick' | 'sort'; text: Text; options: { id: string; label: Text }[]; right: string[] };
export type Round = { id: string; why: Text; main: Shown; next: Shown };
