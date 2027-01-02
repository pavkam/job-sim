export interface PopulationYear {
  readonly year: number;
  /** Active in the year, opened in the next, active in the next, and recorded as closed in the year. */
  readonly before: number;
  readonly opened: number;
  readonly after: number;
  readonly closed: number;
  /** Flags of Eurostat on any of the four: b for a break, p for provisional. */
  readonly flags?: string;
}
export interface Gap {
  readonly gap: number;
  readonly asked: number;
  readonly recorded: number;
}
export interface Gaps {
  readonly years: readonly (Gap & { readonly year: number; readonly provisional: boolean })[];
  readonly asked: number;
  readonly recorded: number;
  readonly isOpen: boolean;
  readonly broken: readonly number[];
}
export declare const APART: number;
export declare function gapOf(row: Omit<PopulationYear, 'year'>): Gap | undefined;
export declare function gapsOver(rows: readonly PopulationYear[]): Gaps | undefined;
export declare function gapNote(who: 'businesses' | 'employers', gaps: Gaps): string;
