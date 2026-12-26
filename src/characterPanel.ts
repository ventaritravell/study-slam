import { CHOICES, surprise, type Character } from './character';
import { t, type Key, type Lang } from './i18n';

type Row = { title: Key; part: keyof Character; options: { value: string | number; name: Key; color?: number }[] };

const hex = (color: number) => '#' + color.toString(16).padStart(6, '0');

function rows(now: Character): Row[] {
  const words = (part: 'face' | 'hat' | 'hand' | 'clothes' | 'object') => CHOICES[part].map((value) => ({ value, name: `wear_${value}` as Key }));
  const paint = () => CHOICES.glove.map(({ name, color }, value) => ({ value, color, name: `glove_${name}` as Key }));
  return [
    { title: 'chooseFace', part: 'face', options: words('face') },
    { title: 'chooseHat', part: 'hat', options: words('hat') },
    { title: 'chooseHand', part: 'hand', options: words('hand') },
    ...(now.hand === 'glove' ? [{ title: 'chooseColour', part: 'glove', options: paint() } as const] : []),
    { title: 'chooseClothes', part: 'clothes', options: words('clothes') },
    { title: 'chooseObject', part: 'object', options: words('object') },
  ];
}

/** The buttons for dressing your hands. `changed` is called with every new look, `ready` when the player is done. */
export function characterPanel(root: HTMLElement, first: Character, changed: (now: Character) => void, ready: () => void) {
  let now = first;
  let lang: Lang = 'en';
  const list = root.querySelector<HTMLElement>('.rows')!;

  const wear = (next: Character) => {
    now = next;
    changed(now);
    draw();
  };
  function draw() {
    // Only rebuilt when the choices themselves change, so a finger or the keyboard does not lose its button.
    const wanted = rows(now);
    const kind = lang + wanted.map((r) => r.part).join();
    if (list.dataset.kind !== kind) {
      const at = list.contains(document.activeElement) ? [...list.querySelectorAll('button')].indexOf(document.activeElement as HTMLButtonElement) : -1;
      list.dataset.kind = kind;
      list.replaceChildren(...wanted.map(row));
      if (at >= 0) list.querySelectorAll('button')[at]?.focus();
    }
    for (const button of list.querySelectorAll('button')) button.setAttribute('aria-pressed', String(String(now[button.dataset.part as keyof Character]) === button.dataset.value));
  }
  function row({ title, part, options }: Row) {
    const group = document.createElement('div');
    group.className = 'row';
    group.role = 'group';
    group.ariaLabel = t(title, lang);
    const heading = document.createElement('h3');
    heading.textContent = t(title, lang);
    const choices = document.createElement('div');
    choices.className = 'choices';
    choices.append(
      ...options.map(({ value, name, color }) => {
        const button = document.createElement('button');
        button.className = color === undefined ? 'choice' : 'choice swatch';
        button.dataset.part = part;
        button.dataset.value = String(value);
        if (color === undefined) button.textContent = t(name, lang);
        else {
          button.style.setProperty('--colour', hex(color));
          button.ariaLabel = button.title = t(name, lang);
        }
        button.onclick = (e) => {
          if (e.detail) button.blur(); // after a mouse click, Enter means ready
          wear({ ...now, [part]: value });
        };
        return button;
      }),
    );
    group.append(heading, choices);
    return group;
  }

  root.querySelector<HTMLElement>('#surprise')!.onclick = () => wear(surprise(now));
  root.querySelector<HTMLElement>('#ready')!.onclick = ready;
  return {
    setLang(next: Lang) {
      lang = next;
      draw();
    },
  };
}
