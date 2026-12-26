import type { Lang } from '../i18n';
import type { Question, Task, Text } from '../quiz/types';

/** A question as its owner sees and changes it. `answers`: the right one first or, to sort, in the right order. */
export type Draft = { ask: string; answers: string[]; why: string; sort?: boolean };

/** What fits on the big screen and on a coloured answer. */
export const LONGEST = { ask: 150, answer: 44, why: 170 };
export const FEWEST = 4;

const clean = (value: unknown, most: number) => String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, most).trim();

/** The draft with everything that cannot be shown taken out, or null when no question is left. */
export function tidyDraft(raw: unknown): Draft | null {
  const { ask, answers, why, sort } = Object(raw) as Partial<Record<keyof Draft, unknown>>;
  const seen = new Set<string>();
  const list = (Array.isArray(answers) ? answers : []).map((a) => clean(a, LONGEST.answer)).filter((a) => a && !seen.has(a.toLowerCase()) && seen.add(a.toLowerCase())).slice(0, 4);
  const question = clean(ask, LONGEST.ask);
  // Without its right answer the first wrong one would take its place.
  if (!question || !clean(Array.isArray(answers) ? answers[0] : '', LONGEST.answer) || list.length < (sort ? 3 : 2)) return null;
  return { ask: question, answers: list, why: clean(why, LONGEST.why), ...(sort ? { sort: true } : {}) };
}

const both = (text: string): Text => ({ en: text, es: text });

export function toQuestions(drafts: Draft[], id: string): Question[] {
  return drafts.map(({ ask, answers, why, sort }) => {
    const task: Task = { kind: sort ? 'sort' : 'pick', text: both(ask), answers: answers.map(both) };
    // Whoever missed it tries the same question again, after a friend has explained it.
    return { id: `${id}:${ask}`, ...task, why: both(why), next: task };
  });
}

/** For someone who uses an AI chat: it writes the questions, and `readReply` takes them from its answer. */
export function request(text: string, lang: Lang) {
  const en = `Write 15 quiz questions for a student about the text below, in the same language as the text.
Test understanding, not tiny details. Use only what the text says. Wrong answers must be believable but clearly wrong.
A question has at most 110 characters, an answer at most 32, a reason at most 130.
Reply with nothing but blocks like this one, with these exact words in capitals and an empty line between blocks:

Q: What do plants take in from the air to make food?
RIGHT: Carbon dioxide
WRONG: Oxygen
WRONG: Nitrogen
WRONG: Helium
WHY: Plants turn carbon dioxide and water into sugar with the energy of light.

The text:
`;
  const es = `Escribe 15 preguntas de concurso para un estudiante sobre el texto de abajo, en el mismo idioma que el texto.
Que comprueben si se entiende, no detalles mínimos. Usa solo lo que dice el texto. Las respuestas malas deben ser creíbles pero claramente falsas.
Una pregunta tiene como mucho 110 caracteres, una respuesta 32 y un porqué 130.
Responde solo con bloques como este, con estas mismas palabras en mayúsculas y una línea vacía entre bloques:

Q: ¿Qué toman las plantas del aire para fabricar su alimento?
RIGHT: Dióxido de carbono
WRONG: Oxígeno
WRONG: Nitrógeno
WRONG: Helio
WHY: Las plantas convierten dióxido de carbono y agua en azúcar con la energía de la luz.

El texto:
`;
  return (lang === 'es' ? es : en) + spread(text, 24000);
}

/** A long text cut down to pieces from all over it, so the end of a chapter counts too. */
function spread(text: string, most: number) {
  if (text.length <= most) return text;
  const pieces = 8;
  const size = Math.floor(most / pieces);
  return Array.from({ length: pieces }, (_, i) => text.substr(Math.floor((i * (text.length - size)) / (pieces - 1)), size)).join('\n[…]\n');
}

export function readReply(reply: string): Draft[] {
  const blocks: { ask: string; right: string; wrong: string[]; why: string }[] = [];
  for (const line of reply.split(/\r?\n/)) {
    // Chats like to add bullets, numbers and bold letters.
    const match = line.replace(/\*\*|__|`/g, '').match(/^[\s>#*•\-\d.)]*(Q|RIGHT|WRONG|WHY)\s*\d*\s*[:：]\s*(.+)$/i);
    if (!match) continue;
    const [, label, text] = match;
    const now = blocks[blocks.length - 1];
    if (/^q$/i.test(label)) blocks.push({ ask: text, right: '', wrong: [], why: '' });
    else if (!now) continue;
    else if (/right/i.test(label)) now.right = text;
    else if (/wrong/i.test(label)) now.wrong.push(text);
    else now.why = text;
  }
  return blocks.map(({ ask, right, wrong, why }) => tidyDraft({ ask, answers: [right, ...wrong], why })).filter((d) => d !== null);
}
