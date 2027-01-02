/** Branches can include bank services twice. Scale each by the same factor, never up. */
export function branchScale(sum: number, valueAdded: number, gdp: number) {
  if (![sum, valueAdded, gdp].every(v => Number.isFinite(v) && v > 0)) {
    throw new Error('Invalid branch or national total');
  }
  return Math.min(1, valueAdded / sum, gdp / sum);
}

/** Raw weights. The caller divides both by their sum, including when both claims do not fit. */
export function miningAndPower(
  share: number,
  rent: { v: number } | undefined,
  byMiners: number,
  byPower: number,
) {
  const mining = rent ? Math.max(rent.v, Math.min(byMiners, 0.01)) : byMiners;
  const over = Math.max(0, share - mining - byPower);
  return (rent?.v ?? 0) >= 0.01
    ? ([mining + over, byPower] as const)
    : ([mining, byPower + over] as const);
}

/**
 * World Bank, NY.GDP.{PETR,NGAS,COAL,MINR}.RT.ZS since 2005, result of readRents()
 * in the same edition as economy_sectors_un.mjs. Forests are excluded. The all-resource
 * headline for a single year cannot replace these three-year means.
 */
export const miningRents: Readonly<Record<string, { v: number; from: number; to: number }>> = {
  COD: { v: 0.1324024034534235, from: 2019, to: 2021 },
  LUX: { v: 0.0006879111265995514, from: 2012, to: 2014 },
};
