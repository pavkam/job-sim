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

const percent = (share: number) => (100 * share).toFixed(3) + '%';
/** How the two were split, for the records of both. byMiners and byPower are jobs times what a worker usually adds. */
export function miningNote(
  share: number,
  rent: { v: number; from: number; to: number },
  byMiners: number,
  byPower: number,
): string {
  const [mining, power] = miningAndPower(share, rent, byMiners, byPower);
  const cut = share / (mining + power);
  const usual = Math.min(byMiners, 0.01);
  return [
    'The published branch covers mining and utilities together.',
    `The World Bank estimate for oil, gas, coal and ores averaged ${percent(rent.v)} of GDP in ${rent.from}–${rent.to}.`,
    ...(usual > rent.v
      ? [`Mining jobs times what a miner usually adds give ${percent(usual)}, which is more, so the split starts from that.`]
      : []),
    `At current employment, utilities alone would normally add ${percent(byPower)} of GDP.`,
    cut < 0.999999
      ? `${usual > rent.v ? 'The estimates from jobs' : 'Both estimates'} are scaled to ${(100 * cut).toFixed(1)}% to fit the published branch.`
      : 'Mining takes the remainder because resource rents exceed 1% of GDP.',
  ].join(' ');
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
