import type { Host } from './host';

export type Call = keyof Host;

export interface Request {
  readonly id: number;
  readonly call: Call;
  readonly args: readonly unknown[];
}

export type Response =
  /** On the way: which part of the work is done, 0 to 1. The answer follows. */
  | { readonly id: number; readonly progress: number }
  | { readonly id: number; readonly ok: true; readonly value: unknown }
  | { readonly id: number; readonly ok: false; readonly error: string };
