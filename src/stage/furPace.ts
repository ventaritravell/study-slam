const SMOOTH = 40; // pictures a second
const SLOW_SECONDS = 3;
const LOADING_MS = 5000; // the first moments are slow on every computer
const LEAST = 0.25;

/** Decides how much of the fur a computer can draw. When the game runs slowly for a while there is less of it, until it runs well. */
export class FurPace {
  share = 1;
  private first = NaN;
  private from = NaN;
  private last = NaN;
  private pictures = 0;
  private slow = 0;

  /** Call once for each picture. */
  seen(t: number) {
    if (Number.isNaN(this.first)) this.first = t;
    // After a pause, such as another tab in front, counting starts again.
    if (!(t - this.last < 500)) [this.from, this.pictures, this.slow] = [t, 0, 0];
    this.last = t;
    if (t - this.from < 1000) return void this.pictures++;
    const rate = (this.pictures * 1000) / (t - this.from);
    [this.from, this.pictures] = [t, 1];
    this.slow = rate < SMOOTH && t - this.first > LOADING_MS ? this.slow + 1 : 0;
    if (this.slow < SLOW_SECONDS) return;
    this.slow = 0;
    this.share = Math.max(LEAST, this.share * 0.6);
  }
}
