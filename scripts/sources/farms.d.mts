type Row = Record<string, string>;
export function capitalAmount(
  stock: Row,
  workers: Row,
): { year: string; value: number; stockFlag: string; workerFlag: string };
export function surveyAmount(row: Row): { survey: string; value: number; flag: string };
