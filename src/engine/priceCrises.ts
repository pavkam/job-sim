/** Real crises, to test the price block alone: the unemployment that happened goes in, prices come out. */
import {
  factOf,
  type Country,
  type EffectRecord,
  type FactRecord,
  type IndicatorId,
  type PriceCrisis,
} from '../contract';
import { History } from './compare';
import { recordsOf, withSources, type Sources } from './explain';
import type { PackedEffect, PackedEpisode } from './files';
import type { Book } from './model/book';
import { chooseEffect, readEffects, type Effects } from './model/effects';
import { ownCurrency } from './model/currency';
import { beginMoney } from './model/money';
import type { Work } from './model/month';

export interface PriceSlump {
  readonly iso3: string;
  /** Last year before it. */
  readonly from: number;
  readonly to: number;
  /** The bend of the price curve was chosen to fit it: phillips_kink in data/effects/money.csv. */
  readonly fitted: boolean;
  /** Its central bank had no aim for prices yet, so without the crisis they rise as in these years. */
  readonly noTarget?: { readonly from: number; readonly to: number };
}

export const PRICE_SLUMPS: readonly PriceSlump[] = [
  { iso3: 'GRC', from: 2008, to: 2016, fitted: true },
  { iso3: 'ESP', from: 2008, to: 2016, fitted: true },
  { iso3: 'USA', from: 2007, to: 2012, fitted: true },
  // Its aim of 2% is of January 2013.
  { iso3: 'JPN', from: 1997, to: 2012, fitted: false, noTarget: { from: 1992, to: 1996 } },
];

const UNEMPLOYMENT: IndicatorId = 'unemployment_rate_national';
const INFLATION: IndicatorId = 'inflation';
/** What moves prices when only unemployment is given. */
const MOVES = ['phillips_slope', 'phillips_kink', 'inflation_anchoring', 'nairu_follow_speed'];

const yearsOf = (from: number, to: number): number[] =>
  Array.from({ length: to - from + 1 }, (_, k) => from + k);

export const meanInflation = (history: History, from: number, to: number): number =>
  yearsOf(from, to).reduce((sum, year) => sum + history.get(INFLATION, year), 0) / (to - from + 1);

/**
 * Prices at the end of the slump against its start, as shares: as the block makes them, and as they were. Unemployment goes evenly
 * from one year's mean to the next. `usual` is how fast prices rise a year without the slump.
 */
export function pricesAfter(
  { from, to }: PriceSlump,
  history: History,
  effects: Effects,
  usual: number,
): { readonly model: number; readonly real: number } {
  const money = beginMoney(ownCurrency(0), { effects });
  const outOfWork = (year: number): number => history.get(UNEMPLOYMENT, year);
  let model = 1;
  let real = 1;
  for (const year of yearsOf(from + 1, to)) {
    const [before, now] = [outOfWork(year - 1), outOfWork(year)];
    for (let m = 1; m <= 12; m++) {
      const above = before + ((now - before) * m) / 12 - outOfWork(from);
      const { inflation } = money.step(
        (year - from - 1) * 12 + m,
        {} as Work,
        { change: () => above, part: () => 0 } as unknown as Book,
      );
      model *= (1 + usual + inflation) ** (1 / 12);
    }
    real *= 1 + history.get(INFLATION, year);
  }
  return { model: model - 1, real: real - 1 };
}

export function comparePrices(
  country: Country,
  slump: PriceSlump,
  episodes: readonly PackedEpisode[],
  effects: readonly PackedEffect[],
  sources: Sources,
): PriceCrisis {
  const { iso3, from, to, fitted, noTarget } = slump;
  const history = new History(iso3, episodes, sources.library);
  const usual = noTarget
    ? meanInflation(history, noTarget.from, noTarget.to)
    : factOf(country, 'inflation_target')?.value;
  if (usual === undefined) {
    throw new Error(`No inflation_target for ${iso3}`);
  }
  const usualRecords: FactRecord[] = noTarget
    ? history.records([INFLATION], yearsOf(noTarget.from, noTarget.to))
    : recordsOf(country, 'inflation_target', sources);
  return {
    iso3,
    name: country.name,
    from,
    to,
    worst: Math.max(
      ...yearsOf(from, to).map(
        year => history.get(UNEMPLOYMENT, year) - history.get(UNEMPLOYMENT, from),
      ),
    ),
    usual,
    usualFrom: noTarget ?? 'target',
    fitted,
    without: (1 + usual) ** (to - from) - 1,
    ...pricesAfter(slump, history, readEffects(effects, country), usual),
    records: [
      ...history.records([INFLATION], yearsOf(from + 1, to)),
      ...usualRecords,
      ...history.records([UNEMPLOYMENT], yearsOf(from, to)),
    ],
    effects: MOVES.flatMap((id): EffectRecord[] => {
      const effect = chooseEffect(effects, id, country);
      return effect ? [withSources(effect, sources.library)] : [];
    }),
  };
}
