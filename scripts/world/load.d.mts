import type { Rows, Tools } from './records.mjs';

export function load(): Promise<{
  readonly tools: Tools;
  readonly rowsOfModel: () => Promise<Rows>;
  readonly close: () => Promise<void>;
}>;
