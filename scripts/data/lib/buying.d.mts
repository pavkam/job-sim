export type Parts = Readonly<Record<string, number>>;
export const COICOP: Readonly<Record<string, Parts>>;
export const CE: Readonly<Record<string, Parts>>;
export function notWhole(purchases: Readonly<Record<string, Parts>>): string[];
export const KIND_CODES: Readonly<Record<string, readonly string[]>>;
