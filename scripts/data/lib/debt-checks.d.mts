export function splitLoans(
  parts: readonly { iso: string; period: string; kind: 'homes' | 'all'; value: number }[],
  owner: string,
): Map<string, { period: string; ratio: number; source: string; homes: number; all: number }>;
