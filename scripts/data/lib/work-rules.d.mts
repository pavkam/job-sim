export function chinaCompensation(input: {
  reason: string;
  months: number;
  averagePay: number;
  localAverage: number;
  earlierService?: boolean;
}): number | undefined;
export const singlePermits: readonly string[];
export const incomplete: readonly string[];
export function europeanLimit(
  iso: string,
): [string, number, number, string, string, string, string, string] | undefined;
