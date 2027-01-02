type Count = {
  total: number;
  employees: number;
  self?: number;
  flags: string[];
  residual: boolean;
};
type Activity = { O?: Count | undefined; U?: Count | undefined };
type Raw = { people?: number; flag?: string };
type Survey = Record<string, Partial<Record<'TOTAL' | 'SLF' | 'EES' | 'X', Raw>>>;
export function activityCount(
  total?: number,
  employees?: number,
  self?: number,
  flags?: string[],
): Count | undefined;
export function matchPay(data: Activity, codes: string[]): (Count & { value: number }) | undefined;
export function publicStatus(
  data: Activity,
  pay: { exact: boolean; year: number; source: string; codes: string[] },
  previous: { value: number; codes: string[]; year: number },
): { quality?: string; value?: number; keepSurvey?: boolean; note: string } | undefined;
export function administrationSurvey(
  codes: string[],
  rows: Survey,
): { value: number; admin: { bound: boolean; value: number }; note: string };
export function constructionShare(text: string): { value: number; complement: number };
