/** Real crises, to test the price block alone: the unemployment that happened goes in, prices come out. */
import {
  factOf,
  type Country,
  type EffectRecord,
  type IndicatorId,
  type PriceCrisis,
} from '../contract';
import { History } from './compare';
import { withSources, type Sources } from './explain';
import type { PackedEffect, PackedEpisode } from './files';
import type { Book } from './model/book';
import { chooseEffect, readEffects, type Effects } from './model/effects';
import { ownCurrency } from './model/currency';
import { beginMoney } from './model/money';
import type { Work } from './model/month';
import { payStep } from './model/pay';

export interface PriceSlump {
  readonly iso3: string;
  /** Last year before it. */
  readonly from: number;
  readonly to: number;
}

export const PRICE_SLUMPS: readonly PriceSlump[] = [
  { iso3: 'GRC', from: 2008, to: 2016 },
  { iso3: 'ESP', from: 2008, to: 2016 },
  { iso3: 'USA', from: 2007, to: 2012 },
  { iso3: 'JPN', from: 1997, to: 2012 },
];
/** Without the slump prices would have gone on rising as in the years before it, so many of them: what people there were used to. */
const YEARS_BEFORE = 5;

const UNEMPLOYMENT: IndicatorId = 'unemployment_rate_national';
const INFLATION: IndicatorId = 'inflation';
/** What moves prices when only unemployment is given. */
const MOVES = [
  'phillips_slope',
  'inflation_anchoring',
  'wage_curve',
  'pay_adjust_months',
  'cost_price_pass_through',
];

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
  payShare: number,
): { readonly model: number; readonly real: number } {
  const outOfWork = (year: number): number => history.get(UNEMPLOYMENT, year);
  const unemployment0 = outOfWork(from);
  const rules = {
    payMonths: effects.of('pay_adjust_months'),
    neverCut: effects.of('pay_never_cut'),
    curve: effects.of('wage_curve'),
  };
  let pay = 1;
  const now = { above: 0 };
  const setup = {
    effects,
    gdp0: 1,
    payShare,
    unemployment0,
    usualRise: usual,
    savedPay: () => 0,
    // Everybody who lost work counts as goods unsold: nobody knows how much companies there could still make.
    gap: () => -now.above / (1 - unemployment0),
  };
  const money = beginMoney(ownCurrency(0), setup);
  let model = 1;
  let real = 1;
  for (const year of yearsOf(from + 1, to)) {
    const [before, after] = [outOfWork(year - 1), outOfWork(year)];
    for (let m = 1; m <= 12; m++) {
      const above = before + ((after - before) * m) / 12 - outOfWork(from);
      now.above = above;
      pay =
        pay + payStep(pay, ((unemployment0 + above) / unemployment0) ** rules.curve, usual, rules);
      const { inflation } = money.step(
        (year - from - 1) * 12 + m,
        { paySaved: payShare * (1 - pay) } as Work,
        { change: () => above } as unknown as Book,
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
  const { iso3, from, to } = slump;
  const history = new History(iso3, episodes, sources.library);
  const before = { from: from - YEARS_BEFORE + 1, to: from };
  const usual = meanInflation(history, before.from, before.to);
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
    usualFrom: before,
    fitted: false,
    without: (1 + usual) ** (to - from) - 1,
    ...pricesAfter(
      slump,
      history,
      readEffects(effects, country),
      usual,
      factOf(country, 'labour_share')?.value ?? 0.6,
    ),
    records: [
      ...history.records([INFLATION], yearsOf(from + 1, to)),
      ...history.records([INFLATION], yearsOf(before.from, before.to)),
      ...history.records([UNEMPLOYMENT], yearsOf(from, to)),
    ],
    effects: MOVES.flatMap((id): EffectRecord[] => {
      const effect = chooseEffect(effects, id, country);
      return effect ? [withSources(effect, sources.library)] : [];
    }),
  };
}
