import type { Progress, WorldRun } from '../contract';
import type { Host } from './host';

export type Call = keyof Host;

export interface Request {
  readonly id: number;
  readonly call: Call;
  readonly args: readonly unknown[];
}

export type Response =
  /** On the way: how far the work is. The answer follows. */
  | { readonly id: number; readonly progress: Progress }
  /** The world so far, as a shorter run. More of it or the answer follows. */
  | { readonly id: number; readonly part: WorldRun }
  | { readonly id: number; readonly ok: true; readonly value: unknown }
  | { readonly id: number; readonly ok: false; readonly error: string };
