import type { Progress } from '../contract';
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
  | { readonly id: number; readonly ok: true; readonly value: unknown }
  | { readonly id: number; readonly ok: false; readonly error: string };
