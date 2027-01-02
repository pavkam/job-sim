export function bahrain(raw: string): { overnight: number; key: number };
export function peerDetails(iso: string, share: number, gap: number, count: number): string;
export const countries: readonly string[];
export const debt: { readonly source: string; readonly locator: string; readonly note: string };
export const rates: Readonly<
  Record<'MMR' | 'TUN' | 'PAK' | 'BHR', readonly [number, string, string, string]>
>;
export const targets: Readonly<
  Record<'ISL' | 'CAN' | 'DOM' | 'KAZ', readonly [number, string, string]>
>;
