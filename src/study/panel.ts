import { t, type Key, type Lang } from '../i18n';
import { FEWEST, LONGEST, readReply, request, tidyDraft, type Draft } from './draft';
import { makeQuiz } from './make';
import { ACCEPTS, ReadError, readFiles, tidy, type Book } from './read';
import { NAME, loadChosen, loadQuizzes, saveChosen, saveQuizzes, type Quiz } from './shelf';

/** What the panel shows: the list of quizzes, the place to add what you study, or the questions of one quiz. */
type Step = 'shelf' | 'add' | 'check';

export const PANEL = `
  <div class="shelf">
    <h2 class="which"></h2>
    <div class="quizzes" role="radiogroup"></div>
    <div class="actions">
      <button class="button" id="quizDone" data-t="ready"></button>
      <button class="button quiet" id="quizNew" data-t="quizNew"></button>
      <button class="button quiet" id="shelfBack" data-t="back"></button>
    </div>
  </div>
  <div class="add" hidden>
    <h2 data-t="quizNew"></h2>
    <button type="button" class="drop" id="quizFile"><b data-t="quizFile"></b><span data-t="quizFileHow"></span></button>
    <input type="file" id="quizPick" multiple hidden />
    <p class="book" aria-live="polite"></p>
    <div class="range" hidden>
      <label><span data-t="quizFrom"></span> <select id="quizFrom"></select></label>
      <label><span data-t="quizTo"></span> <select id="quizTo"></select></label>
    </div>
    <label for="quizText" data-t="quizPaste"></label>
    <textarea id="quizText" rows="5" spellcheck="false"></textarea>
    <p class="wrong" role="alert"></p>
    <div class="actions">
      <button class="button" id="quizMake" data-t="quizMake"></button>
      <button class="button quiet" id="quizWrite" data-t="quizWrite"></button>
      <button class="button quiet" id="quizBack" data-t="back"></button>
    </div>
    <p class="safe" data-t="quizSafe"></p>
    <details class="chat">
      <summary data-t="chatTitle"></summary>
      <p data-t="chatHow"></p>
      <button class="button quiet" id="chatCopy" data-t="chatCopy"></button>
      <label for="chatReply" data-t="chatReply"></label>
      <textarea id="chatReply" rows="4" spellcheck="false"></textarea>
      <button class="button quiet" id="chatUse" data-t="chatUse"></button>
    </details>
  </div>
  <div class="check" hidden>
    <h2 data-t="checkTitle"></h2>
    <p data-t="checkHow"></p>
    <label for="quizName" data-t="quizName"></label>
    <input id="quizName" maxlength="${NAME}" autocomplete="off" spellcheck="false" />
    <p class="count"></p>
    <ol class="drafts"></ol>
    <p class="wrong" role="alert"></p>
    <div class="actions">
      <button class="button" id="checkDone" data-t="checkDone"></button>
      <button class="button quiet" id="checkAdd" data-t="checkAdd"></button>
      <button class="button quiet" id="checkDrop" data-t="checkDrop"></button>
    </div>
  </div>`;

const make = <K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = '') => {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
};

/** The page where players turn what they study into a quiz. Everything stays in this browser. `done` is called when a quiz is chosen, `back` when not. */
export function studyPanel(root: HTMLElement, done: () => void, back: () => void) {
  root.innerHTML = PANEL;
  const $ = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const [text, reply, name, pick, from, to] = [$<HTMLTextAreaElement>('#quizText'), $<HTMLTextAreaElement>('#chatReply'), $<HTMLInputElement>('#quizName'), $<HTMLInputElement>('#quizPick'), $<HTMLSelectElement>('#quizFrom'), $<HTMLSelectElement>('#quizTo')];
  let lang: Lang = 'en';
  let step: Step = 'shelf';
  let quizzes = loadQuizzes();
  let chosen = loadChosen(quizzes);
  let book: Book | null = null;
  /** The quiz on the table. Its drafts may be unfinished; only good ones are saved. */
  let open: Quiz | null = null;
  let wrong: Key | null = null;
  /** In a room the host may also go back to flags and countries. */
  let withFlags = false;
  let count = 0;
  let reading = 0; // which file is being read, so a slow one does not replace a newer one
  pick.accept = ACCEPTS;

  const say = (key: Key, words: Record<string, string | number> = {}) => t(key, lang).replace(/\{(\w+)\}/g, (_, word: string) => String(words[word] ?? ''));

  function show(next = step, trouble: Key | null = null) {
    if (next !== step) root.scrollTop = 0;
    step = next;
    wrong = trouble;
    for (const s of ['shelf', 'add', 'check'] as const) $(`.${s}`).hidden = s !== step;
    if (step === 'shelf') shelf();
    if (step === 'check') check();
    warn();
  }

  function warn() {
    root.querySelectorAll('.wrong').forEach((el) => (el.textContent = wrong ? say(wrong, { fewest: FEWEST, count }) : ''));
    if (wrong) $(`.${step} .wrong`)?.scrollIntoView({ block: 'nearest' });
  }

  // ---------- Choosing

  function choose(id: string) {
    chosen = id;
    saveChosen(id);
  }

  function shelf() {
    const option = (id: string, title: string, about: string, quiz?: Quiz) => {
      const row = make('div', 'quiz');
      const button = make('button', 'choose');
      button.setAttribute('role', 'radio');
      button.ariaChecked = String(chosen === id);
      button.append(make('b', '', title), make('span', '', about));
      button.onclick = () => {
        choose(id);
        shelf();
        root.querySelector<HTMLElement>('[aria-checked=true]')?.focus();
      };
      row.append(button);
      if (quiz) {
        const edit = make('button', 'button quiet', t('quizEdit', lang));
        edit.ariaLabel = `${t('quizEdit', lang)}: ${title}`;
        edit.onclick = () => lookAt(structuredClone(quiz));
        row.append(edit);
      }
      return row;
    };
    const title = t(withFlags ? 'quizTitle' : 'chooseUnit', lang);
    $('.shelf .which').textContent = $('.quizzes').ariaLabel = title;
    $('#quizDone').hidden = !withFlags && !chosen;
    $('.quizzes').replaceChildren(
      ...(withFlags ? [option('', t('quizFlags', lang), t('quizFlagsAbout', lang))] : []),
      ...quizzes.map((q) => option(q.id, q.name, say('quizCount', { count: q.drafts.length }), q)),
    );
  }

  $('#quizDone').onclick = done;
  $('#shelfBack').onclick = back;
  const start = () => {
    book = null;
    text.value = reply.value = pick.value = '';
    $('.book').textContent = '';
    $('.range').hidden = true;
    show('add');
  };
  $('#quizNew').onclick = start;
  $('#quizBack').onclick = () => (quizzes.length || withFlags ? show('shelf') : back());

  // ---------- Adding what you study

  async function take(files: File[]) {
    if (!files.length) return;
    const mine = ++reading;
    book = null;
    $('.range').hidden = true;
    show('add');
    const progress = (share: number) => mine === reading && ($('.book').textContent = say('quizReading', { percent: Math.round(share * 100) }));
    progress(0);
    try {
      const read = await readFiles(files, lang, progress);
      if (mine !== reading) return;
      book = read;
      ranges();
    } catch (error) {
      if (mine !== reading) return;
      $('.book').textContent = '';
      if (!(error instanceof ReadError)) console.warn('Could not read the file:', error);
      show(step, error instanceof ReadError ? error.why : 'badFile');
    }
    pick.value = '';
  }

  function ranges() {
    const { parts } = book!;
    const pages = parts.every((p) => /^\d+$/.test(p.name));
    for (const [list, at] of [[from, 0], [to, parts.length - 1]] as const) {
      list.replaceChildren(...parts.map((p, i) => new Option(p.name, String(i))));
      list.selectedIndex = at;
    }
    $('.range').hidden = parts.length < 2;
    $('.range').dataset.pages = String(pages);
    about();
  }

  function about() {
    if (book) $('.book').textContent = say(book.parts.length > 1 ? 'quizReadParts' : 'quizRead', { name: book.name });
  }
  from.onchange = () => (to.selectedIndex = Math.max(to.selectedIndex, from.selectedIndex));
  to.onchange = () => (from.selectedIndex = Math.min(to.selectedIndex, from.selectedIndex));

  /** The chosen pages and whatever was pasted. */
  const studied = () => [...(book?.parts.slice(from.selectedIndex, to.selectedIndex + 1).map((p) => p.text) ?? []), tidy(text.value)].join('\n\n').trim();

  $('#quizFile').onclick = () => pick.click();
  pick.onchange = () => void take([...pick.files!]);
  // A file dropped beside the box would make the browser leave the game.
  for (const kind of ['dragover', 'drop'] as const)
    addEventListener(kind, (e) => {
      if (!e.dataTransfer?.types.includes('Files')) return;
      e.preventDefault();
      if (kind === 'drop' && root.offsetParent !== null && step !== 'check') void take([...e.dataTransfer.files]);
    });

  const fresh = (drafts: Draft[]): Quiz => ({ id: crypto.randomUUID?.() ?? `q${Date.now()}`, name: (book?.name || tidy(text.value).split('\n')[0] || t('quizMine', lang)).slice(0, NAME).trim(), drafts });

  $('#quizMake').onclick = () => {
    const all = studied();
    if (!all) return show('add', 'needText');
    const button = $<HTMLButtonElement>('#quizMake');
    button.disabled = true;
    button.textContent = t('quizMaking', lang);
    // The button changes first: a whole book takes a few seconds.
    setTimeout(() => {
      try {
        const drafts = makeQuiz(all).map(tidyDraft).filter((d) => d !== null);
        if (!drafts.length) return show('add', 'noQuestions');
        lookAt(fresh(drafts), drafts.length < FEWEST ? 'fewQuestions' : null);
      } finally {
        button.disabled = false;
        button.textContent = t('quizMake', lang);
      }
    }, 60);
  };
  $('#quizWrite').onclick = () => lookAt(fresh([blank()]));

  $('#chatCopy').onclick = async () => {
    const all = studied();
    if (!all) return show('add', 'needText');
    const words = request(all, lang);
    try {
      await navigator.clipboard.writeText(words);
      $('#chatCopy').textContent = t('chatCopied', lang);
    } catch {
      reply.value = words; // to copy by hand
      reply.select();
    }
  };
  $('#chatUse').onclick = () => {
    const drafts = readReply(reply.value);
    if (!drafts.length) return show('add', 'badReply');
    lookAt(fresh(drafts), drafts.length < FEWEST ? 'fewQuestions' : null);
  };

  // ---------- Checking the questions

  const blank = (): Draft => ({ ask: '', answers: ['', '', '', ''], why: '' });

  function lookAt(quiz: Quiz, trouble: Key | null = null) {
    open = quiz;
    name.value = quiz.name;
    count = quiz.drafts.length;
    show('check', trouble);
    if (!quiz.drafts[0]?.ask) $('.drafts details')?.setAttribute('open', '');
  }

  function check() {
    $('.drafts').replaceChildren(...open!.drafts.map(card));
    counted();
  }

  const counted = () => ($('.count').textContent = say('quizCount', { count: open!.drafts.filter(tidyDraft).length }));

  function card(draft: Draft) {
    const item = make('li');
    const box = make('details');
    const [title, ask, right] = [make('summary'), make('span'), make('b')];
    const head = () => {
      ask.textContent = draft.ask || t('checkBlank', lang);
      right.textContent = draft.sort ? draft.answers.join(' < ') : draft.answers[0];
      item.classList.toggle('bad', !tidyDraft(draft));
    };
    title.append(ask, right);
    const field = (label: string, value: string, most: number, write: (now: string) => void, long = false) => {
      const row = make('label', '', label);
      const input = make(long ? 'textarea' : 'input') as HTMLInputElement | HTMLTextAreaElement;
      input.value = value;
      input.maxLength = most;
      input.oninput = () => {
        write(input.value);
        head();
        counted();
      };
      row.append(input);
      return row;
    };
    const drop = make('button', 'button quiet', t('checkRemove', lang));
    drop.onclick = () => {
      open!.drafts.splice(open!.drafts.indexOf(draft), 1);
      const after = item.nextElementSibling ?? item.previousElementSibling;
      item.remove();
      after?.querySelector('summary')?.focus();
      counted();
    };
    box.append(
      title,
      field(t('checkAsk', lang), draft.ask, LONGEST.ask, (now) => (draft.ask = now), true),
      ...draft.answers.map((answer, i) => field(draft.sort ? `${i + 1}` : t(i ? 'checkWrong' : 'checkRight', lang), answer, LONGEST.answer, (now) => (draft.answers[i] = now))),
      field(t('checkWhy', lang), draft.why, LONGEST.why, (now) => (draft.why = now), true),
      drop,
    );
    head();
    item.append(box);
    return item;
  }

  name.oninput = () => (open!.name = name.value);
  $('#checkAdd').onclick = () => {
    open!.drafts.push(blank());
    const item = card(open!.drafts[open!.drafts.length - 1]);
    $('.drafts').append(item);
    item.querySelector('details')!.open = true;
    item.querySelector('textarea')!.focus();
  };

  const store = (next: Quiz[], now: string) => {
    quizzes = next;
    chosen = now;
    saveChosen(now);
    return saveQuizzes(next);
  };
  $('#checkDone').onclick = () => {
    const drafts = open!.drafts.map(tidyDraft).filter((d) => d !== null);
    count = drafts.length;
    if (count < FEWEST) return show('check', 'fewQuestions');
    // An empty card is no loss, a half-written one is.
    if (open!.drafts.some((d) => !tidyDraft(d) && (d.ask + d.answers.join('')).trim())) {
      show('check', 'badQuestion');
      const bad = $('.drafts .bad details') as HTMLDetailsElement;
      bad.open = true;
      return bad.scrollIntoView({ block: 'nearest' });
    }
    const quiz = { id: open!.id, name: open!.name.trim() || t('quizMine', lang), drafts };
    const known = quizzes.some((q) => q.id === quiz.id);
    const kept = store(known ? quizzes.map((q) => (q.id === quiz.id ? quiz : q)) : [...quizzes, quiz], quiz.id);
    show('shelf');
    if (kept && !known) return done(); // a new one is made to be played
    if (!kept) $('.quizzes').append(make('p', 'wrong', t('notKept', lang)));
  };
  $('#checkDrop').onclick = () => {
    const { id } = open!;
    const known = quizzes.some((q) => q.id === id);
    if (known && !confirm(say('checkSure', { name: open!.name }))) return;
    if (known) store(quizzes.filter((q) => q.id !== id), chosen === id ? '' : chosen);
    if (quizzes.length || withFlags) show('shelf');
    else start();
  };

  return {
    /** The quiz to play, or null for flags and countries. */
    get quiz() {
      return quizzes.find((q) => q.id === chosen) ?? null;
    },
    /** Straight to making one for whoever has none yet. */
    open(flagsToo: boolean) {
      withFlags = flagsToo;
      if (!flagsToo && !chosen && quizzes.length) choose(quizzes[quizzes.length - 1].id);
      if (quizzes.length || flagsToo) show('shelf');
      else start();
    },
    choose,
    setLang(next: Lang) {
      lang = next;
      about();
      show(step, wrong);
    },
  };
}
