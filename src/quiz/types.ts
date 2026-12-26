import type { Lang } from '../i18n';

export type Text = Record<Lang, string>;
/** With a `flag` (a country code) the flag is shown and the text is only its name, for the list at the end. */
export type Answer = Text & { flag?: string };

/**
 * `answers`: for "pick", the right one first. For "sort", in the right order.
 * They are shuffled before play.
 */
export type Task = { kind: 'pick' | 'sort'; text: Text; answers: Answer[]; /** A flag to ask about. */ flag?: string };
export type Question = Task & { id: string; why: Text; next: Task };

/** A task as shown: shuffled options with ids. `right` lists the right ids in order. */
export type Shown = { kind: 'pick' | 'sort'; text: Text; options: { id: string; label: Answer }[]; right: string[]; flag?: string };
export type Round = { id: string; why: Text; main: Shown; next: Shown };
