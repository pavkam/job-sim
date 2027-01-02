type Observation = {
  state: 'absent' | 'blank' | 'flagged' | 'reported';
  people?: number;
  flag?: string;
};
type Counts = {
  small: number;
  middle: number;
  large: number;
  known: number;
  unknown: number;
  byActivity: Record<string, { cells: Record<string, Observation>; residual?: number }>;
};
type Survey = { iso: string; year: string; survey: string; detailed: Counts; wide: Counts };
type Donor = { iso: string; ratio: number };
type Choice = Survey & {
  split: boolean;
  part: Counts;
  shares: Record<'small' | 'middle' | 'large', number>;
  range?: Record<'small' | 'middle', [number, number]>;
};
export function observation(raw?: string, flag?: string): Observation;
export function surveys(csv: string): Record<string, Survey[]>;
export function workplaceSurvey(csv: string): {
  pool: Donor[];
  median: Donor;
  choices: Record<string, Choice>;
};
export function coverage(choice: Choice, pool: Donor[], median: Donor): string;
