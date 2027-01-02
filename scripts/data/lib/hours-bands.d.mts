export function surveysOf(
  rows: readonly {
    readonly ref_area: string;
    readonly source: string;
    readonly time: string;
    readonly classif1: string;
    readonly obs_value: string;
    readonly obs_status: string;
  }[],
): Map<string, { id: string; unknown: number; ratio: number }[]>;
