/**
 * One Euro filter: smooths a lot when the value is nearly still (hides jitter)
 * and very little when it moves fast (avoids lag).
 */
export class OneEuro {
  private value: number | null = null;
  private speed = 0;
  private t = 0;

  constructor(private minCutoff = 1.6, private beta = 6) {}

  filter(value: number, tMs: number): number {
    const dt = (tMs - this.t) / 1000;
    if (this.value === null || dt <= 0) {
      this.value ??= value;
      this.t = tMs;
      return this.value;
    }
    this.speed += alpha(1, dt) * ((value - this.value) / dt - this.speed);
    this.value += alpha(this.minCutoff + this.beta * Math.abs(this.speed), dt) * (value - this.value);
    this.t = tMs;
    return this.value;
  }

  reset() {
    this.value = null;
    this.speed = 0;
  }
}

function alpha(cutoffHz: number, dt: number) {
  const r = 2 * Math.PI * cutoffHz * dt;
  return r / (r + 1);
}
