/** The time of the stage. It knows nothing of the screen: someone tells it how many milliseconds have passed. */
import { LAST_STEPS_MONTHS } from './choreography';
import type { Moment } from './moment';

export const SPEEDS = {
  slow: { name: 'Slow', monthsPerSecond: 1 },
  normal: { name: 'Normal', monthsPerSecond: 3 },
  fast: { name: 'Fast', monthsPerSecond: 12 },
} as const;
export type Speed = keyof typeof SPEEDS;
export const SPEED_IDS = Object.keys(SPEEDS) as Speed[];

const CALM_MONTHS_PER_SECOND = 3;
/** Through the months in which almost nothing happens yet, and how long it takes to come down from there. */
const HURRY_MONTHS_PER_SECOND = 24;
const SLOW_DOWN_MS = 600;
/** After scrubbing, people go from their seats to where the play has them. */
const RISE_MS = 300;
/** After a pause of the browser, such as a hidden tab, the play goes on where it was. */
const LONGEST_FRAME_MS = 100;
export interface Playing {
  readonly playing: boolean;
  readonly speed: Speed;
}

export class StageClock {
  readonly months: number;
  /** The last month that is worked out. Playing waits there until there are more. */
  private ready: number;
  readonly calm: boolean;
  private time = 0;
  private rest = 0;
  private restTime = 0;
  private playing: Playing;
  /** A pace of its own instead of the three speeds, for the first visit. */
  private readonly pace: number | undefined;
  private readonly listeners = new Set<() => void>();
  /** A run from its beginning hurries up to this month. */
  private quiet: number;
  private hurries = false;
  private slowedMs = 0;

  constructor(
    months: number,
    {
      speed = 'normal',
      calm = false,
      playing = false,
      monthsPerSecond,
      quiet = 0,
      ready = months,
    }: {
      speed?: Speed;
      calm?: boolean;
      playing?: boolean;
      monthsPerSecond?: number;
      quiet?: number;
      ready?: number;
    } = {},
  ) {
    this.months = months;
    this.ready = ready;
    this.calm = calm;
    this.playing = { playing, speed };
    this.pace = monthsPerSecond;
    this.quiet = quiet;
    if (playing) {
      this.begin();
    }
  }

  /** From the first month: whoever wants less motion starts where something happens, everyone else gets there fast. */
  private begin(): void {
    if (this.calm) {
      this.time = Math.min(this.quiet, this.ready);
    } else {
      this.hurries = this.quiet > 0;
      this.slowedMs = 0;
    }
  }

  /** For other curves in the same clock. It counts from the next time that the run begins. */
  setQuiet(months: number): void {
    this.quiet = months;
  }

  /** More months are worked out, or, for other curves, fewer. */
  setReady(months: number): void {
    if (months === this.ready) {
      return;
    }
    this.ready = months;
    // The last walkers walk on after the last month of all, but not into months that nobody knows yet.
    if (this.isShort() && this.time > months) {
      this.time = months;
    }
    this.tell();
  }

  private isShort(): boolean {
    return this.ready < this.months;
  }

  /** Whether it plays but has to wait for the next months. */
  readonly waits = (): boolean => this.playing.playing && this.isShort() && this.time >= this.ready;

  /** Months a second at this speed, for this person. */
  paceAt(speed: Speed): number {
    const monthsPerSecond = this.pace ?? SPEEDS[speed].monthsPerSecond;
    return this.calm ? Math.min(CALM_MONTHS_PER_SECOND, monthsPerSecond) : monthsPerSecond;
  }

  private paceNow(passed: number): number {
    const pace = this.paceAt(this.playing.speed);
    if (!this.hurries) {
      return pace;
    }
    if (this.time >= this.quiet) {
      this.slowedMs += passed;
      this.hurries = this.slowedMs < SLOW_DOWN_MS;
    }
    const slowed = Math.min(1, this.slowedMs / SLOW_DOWN_MS);
    return pace + (HURRY_MONTHS_PER_SECOND - pace) * (1 - slowed);
  }

  readonly state = (): Playing => this.playing;

  /** Months since the start, never more than the run has. */
  readonly now = (): number => Math.min(this.time, this.months);

  /** Whole months that have passed. It is also the entry of the run that the counters show. */
  readonly entry = (): number => Math.floor(this.now() + 1e-9);

  moment(): Moment {
    return { time: this.time, rest: this.rest, restTime: this.restTime };
  }

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private tell(): void {
    this.listeners.forEach(listener => listener());
  }

  play(): void {
    if (this.time >= this.months) {
      this.time = 0;
      this.rest = 0;
    }
    if (this.time === 0) {
      this.begin();
    }
    this.goOn();
  }

  /** After a pull of the timeline. Someone who pulled it back to the first month wants to see the first months. */
  goOn(): void {
    this.playing = { ...this.playing, playing: true };
    this.tell();
  }

  pause(): void {
    this.playing = { ...this.playing, playing: false };
    this.tell();
  }

  toggle(): void {
    if (this.playing.playing) {
      this.pause();
    } else {
      this.play();
    }
  }

  setSpeed(speed: Speed): void {
    this.playing = { ...this.playing, speed };
    this.tell();
  }

  /** Goes to a month. People are where that month has them. */
  seek(time: number): void {
    this.hurries = false;
    this.time = Math.min(this.ready, Math.max(0, time));
    this.rest = 1;
    this.restTime = this.time;
    this.tell();
  }

  /** Moves on by the milliseconds since the last frame. */
  advance(ms: number): void {
    if (!this.playing.playing || this.waits()) {
      return;
    }
    const passed = Math.min(ms, LONGEST_FRAME_MS);
    this.time += (passed / 1000) * this.paceNow(passed);
    this.rest = Math.max(0, this.rest - passed / RISE_MS);
    if (this.isShort()) {
      this.time = Math.min(this.time, this.ready);
    }
    // The last walkers still arrive after the last month.
    if (this.time >= this.months + LAST_STEPS_MONTHS) {
      this.time = this.months + LAST_STEPS_MONTHS;
      this.playing = { ...this.playing, playing: false };
    }
    this.tell();
  }
}
