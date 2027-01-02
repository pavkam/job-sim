/** public/data/sources.json: every source that something in the app stands on, and what was taken. */
import type { SourceRecord } from '../contract/provenance';

export interface SourceUse extends SourceRecord {
  /** What the numbers taken from it say. */
  /** Data service behind the public definition, for sources reviewed in January. */
  readonly retrieval?: {
    readonly service: string;
    readonly codes: readonly string[];
    readonly rights: string;
    readonly archived?: boolean;
  };
  readonly indicators: readonly string[];
  /** Countries for which it has a figure itself, with the world as one of them. */
  readonly places: number;
  /** Other countries, for which we estimated from it. */
  readonly guessed: number;
  readonly years?: readonly [first: number, last: number];
  readonly numbers: number;
  /** Numbers of others that were held against it. */
  readonly checks: number;
  readonly effects: number;
}

export interface SourcesFile {
  readonly sources: readonly SourceUse[];
  /** The libraries inside the app. */
  readonly packages: readonly { readonly name: string; readonly licence: string }[];
}
