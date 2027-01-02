export function positive(amounts: readonly number[]): number[] | undefined;
export function combine(
  lines: ReadonlyArray<readonly [number, readonly number[]]>,
): number[] | undefined;
export function identified(q: Record<string, number>, home: string): number[] | undefined;
