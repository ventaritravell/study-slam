import colour from './assets/colour.mp3';
import song from './assets/music.mp3';
import red from './assets/red.mp3';

/** The hits: which part of each file to play, in seconds, and how loud. The click in the colour file comes after a long silence. */
const HITS = {
  red: { file: red, from: 0, lasts: 0.55, volume: 0.8 },
  colour: { file: colour, from: 0.79, lasts: 0.35, volume: 0.9 },
};

const STARTS_S = 0.82; // the file begins with a silence, which would be heard each time round
const LOUD = 0.3;
const QUIET = 0.13; // while there is something to read and to say
const HUSHED = 0.04; // while a friend is explaining
const KEY = 'study-slam:music';

/** The background music, going round and round, and the sound of each button. */
export class Sound {
  /** Whether there is music. The buttons can always be heard. */
  on = saved();
  private sound: { context: AudioContext; volume: GainNode } | null = null;
  private hits: Partial<Record<keyof typeof HITS, AudioBuffer>> = {};
  private playing = false;
  private hushed = false;

  /** Browsers allow sound only once the player has clicked or pressed something. */
  wake() {
    if (this.sound) return;
    const context = new AudioContext();
    const volume = context.createGain();
    volume.gain.value = 0;
    volume.connect(context.destination);
    this.sound = { context, volume };
    for (const name of ['red', 'colour'] as const) {
      read(context, HITS[name].file).then((sound) => (this.hits[name] = sound), (error) => console.warn('No sound:', error));
    }
    void this.load(context, volume);
  }

  /** The sound of a button going down. */
  hit(name: keyof typeof HITS) {
    const buffer = this.hits[name];
    if (!this.sound || !buffer) return;
    const { context } = this.sound;
    const { from, lasts, volume } = HITS[name];
    const source = context.createBufferSource();
    const gain = context.createGain();
    source.buffer = buffer;
    gain.gain.value = volume;
    source.connect(gain).connect(context.destination);
    source.start(0, from, lasts);
  }

  private async load(context: AudioContext, volume: GainNode) {
    try {
      const source = context.createBufferSource();
      source.buffer = await read(context, song);
      Object.assign(source, { loop: true, loopStart: STARTS_S, loopEnd: source.buffer.duration });
      source.connect(volume);
      source.start(0, STARTS_S);
      this.level();
    } catch (error) {
      console.warn('No music:', error); // the game is fine without it
    }
  }

  toggle() {
    this.on = !this.on;
    try {
      localStorage.setItem(KEY, this.on ? 'on' : 'off');
    } catch {
      // Private windows may refuse to save.
    }
    this.wake();
    this.level();
  }

  /** Softer during a match. */
  quiet(playing: boolean) {
    this.playing = playing;
    this.level();
  }

  /** Almost silent while friends talk something over. */
  hush(hushed: boolean) {
    if (hushed === this.hushed) return;
    this.hushed = hushed;
    this.level();
  }

  private level() {
    if (!this.sound) return;
    const { context, volume } = this.sound;
    volume.gain.setTargetAtTime(!this.on ? 0 : this.hushed ? HUSHED : this.playing ? QUIET : LOUD, context.currentTime, 0.3);
  }
}

const read = async (context: AudioContext, file: string) => context.decodeAudioData(await (await fetch(file)).arrayBuffer());

function saved() {
  try {
    return localStorage.getItem(KEY) !== 'off';
  } catch {
    return true;
  }
}
