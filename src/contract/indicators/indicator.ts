import type { Unit } from '../provenance';

export interface Indicator {
  readonly id: string;
  readonly unit: Unit;
  /** What `category` holds: '' for none, or a taxonomy. Two-part categories are joined by `|`. */
  readonly by: string;
  /** Which facts file it lives in. */
  readonly topic: 'labour' | 'economy' | 'society';
  readonly need: 'engine' | 'app';
  /** Plain words, shown in the app. */
  readonly what: string;
}
