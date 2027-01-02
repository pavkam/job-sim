export interface Release {
  file: string;
  publisher: string;
  edition: string;
  scope: string;
  terms: string;
  read: string | null;
  sha256: string | null;
}
export function verifyRelease(entry: Release, directory?: string): string;
export function localFile(key: string, directory?: string): string;
export function releaseStatus(
  key: string,
  directory?: string,
): { state: 'matched'; read: string } | { state: 'mismatch' | 'unavailable'; reason: string };
export interface BlsResponseSeries {
  seriesID: string;
  data: { year: string; period: string; value: string }[];
}
export function blsSeries(reply: unknown, ids: string[], period: RegExp): BlsResponseSeries[];
export function localBls(key: string, ids: string[], period: RegExp): BlsResponseSeries[];
