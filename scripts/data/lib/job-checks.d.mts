export function divided(
  rows: readonly {
    TOTAL: number;
    EES?: number;
    SLF?: number;
    X?: number;
  }[],
): { share: number; inferred: number };
export function allocate(
  sectors: number[],
  groups: number[],
  mix: number[][],
  rounds: number,
): number[][];
