export function isMined(code: string): boolean;
export function miningShare(
  thousands: number,
  gdp: number,
  added: number,
  inputs: number,
): { raw: number; limited: number; result: string };
