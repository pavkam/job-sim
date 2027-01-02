/** Where changes in payments cross a border. Only holdings at the start are used. Build the routes once per world. */
import { factOf, type Country, type IndicatorId, type Recipients } from '../contract';
import { needFact } from './model/readFacts';
import { sumOf } from './model/numbers';
import type { NewRules } from './model/simulation';
import { weightsOf, type PassMoney } from './owners';

type Payments = NonNullable<NewRules['payments']>;
interface Row {
  readonly oneStep?: Recipients['oneStep'];
  readonly reported: number[];
  readonly shares: number[];
  readonly basis: string;
}
const amount = (country: Country, id: IndicatorId, category: string) =>
  factOf(country, id, category)?.value;
const positive = (value: number | undefined) => Math.max(0, value ?? 0);

/** Keep the amounts that can be traced. Missing partners, including countries outside a small world, share the remainder. */
function route(
  payer: number,
  holdings: number[],
  total: number | undefined,
  estimate: readonly number[],
  basis: string,
): Row {
  holdings[payer] = 0;
  const found = sumOf(holdings);
  // Positions and totals need not agree (different dates, coverage and valuations). A missing or zero total supplies no coverage.
  const denominator = total && total > 0 ? Math.max(found, total) : 0;
  const reported = holdings.map(value => (denominator ? value / denominator : 0));
  const rest = Math.max(0, 1 - sumOf(reported));
  // Keep the named countries' shares intact where possible. If every possible recipient is named, use their relative shares.
  let weights = estimate.map((weight, i) => (i === payer || holdings[i]! > 0 ? 0 : weight));
  if ((!denominator && found > 0) || (!sumOf(weights) && found > 0)) {
    weights = holdings;
  }
  if (!sumOf(weights)) {
    weights = estimate.map((_, i) => Number(i !== payer));
  }
  const all = sumOf(weights);
  return {
    reported,
    shares: reported.map((share, i) => share + (all ? (rest * weights[i]!) / all : 0)),
    basis,
  };
}

function joint(direct: Row, portfolio: Row, share: number, by: string): Row {
  const combine = (a: number[], b: number[]) =>
    a.map((value, i) => value * share + b[i]! * (1 - share));
  return {
    ...(direct.oneStep && share > 0 && { oneStep: { ...direct.oneStep, directFraction: share } }),
    reported: combine(direct.reported, portfolio.reported),
    shares: combine(direct.shares, portfolio.shares),
    basis: direct.basis + ' and portfolio shares, split by ' + by,
  };
}

function receipts(countries: readonly Country[], rows: Row[]) {
  const recipients = rows.map(({ shares, reported, basis, oneStep }): Recipients => ({
    ...(oneStep && { oneStep }),
    known: Math.min(1, sumOf(reported)),
    to: shares.flatMap((share, i) =>
      share > 0 ? [{ iso3: countries[i]!.iso3, share, reported: reported[i]! }] : [],
    ),
    basis,
  }));
  const pass: PassMoney = sent => {
    const received = countries.map(() => 0);
    rows.forEach(({ shares }, i) => {
      const paid = sent[i]!;
      if (paid) {
        for (let j = 0; j < shares.length; j++) {
          received[j] = received[j]! + paid * shares[j]!;
        }
      }
    });
    return received;
  };
  return { recipients, pass };
}

export function linkPayments(countries: readonly Country[], rules: Payments) {
  const owners = weightsOf(countries);
  const output = countries.map(country => needFact(country, 'gdp'));
  const asset = (country: Country, kind: string) =>
    positive(amount(country, 'foreign_assets_share_gdp', kind));
  const bonds = countries.map((country, i) => asset(country, 'bonds') * output[i]!);
  const held = (issuer: Country, what: IndicatorId) =>
    countries.map(holder => positive(amount(holder, what, issuer.iso3)));

  function estimateOf(country: Country, i: number): Row | undefined {
    const estimate = rules.oneStep?.get(country.iso3);
    if (
      !estimate ||
      Object.keys(country.facts).some(key => key.startsWith('foreign_profit_owner:'))
    ) {
      return undefined;
    }
    const byOwner = new Map(estimate.owners.map(owner => [owner.iso3, owner.share]));
    const named = countries.map(holder => byOwner.get(holder.iso3) ?? 0);
    const routed = route(i, named, 1, owners, 'estimated direct owners through one intermediary');
    return {
      ...routed,
      reported: countries.map(() => 0),
      oneStep: {
        ...estimate,
        directFraction: 1,
        outside: Math.max(0, 1 - estimate.residual - sumOf(named)),
      },
    };
  }

  function profitsOf(country: Country, i: number): Row {
    const last = countries.map(holder =>
      positive(amount(country, 'foreign_profit_owner', holder.iso3)),
    );
    const directStock = amount(country, 'foreign_liabilities_share_gdp', 'direct');
    const shareStock = amount(country, 'foreign_liabilities_share_gdp', 'shares');
    const split = rules.profits === 'by owner and shares';
    const controlled =
      sumOf(last) > 0 || amount(country, 'foreign_profit_owner', 'other') !== undefined;
    // Control covers only direct investment. The first experiment uses that distribution for all profit payments.
    const direct =
      controlled || !split
        ? route(
            i,
            last,
            1,
            owners,
            controlled ? 'ultimate owners of controlled companies' : 'income from companies abroad',
          )
        : (estimateOf(country, i) ??
          route(
            i,
            held(country, 'owns_companies_in'),
            positive(directStock) * output[i]!,
            owners,
            'direct investment',
          ));
    if (!split) {
      return direct;
    }
    const portfolio = route(
      i,
      held(country, 'holds_shares_in'),
      positive(shareStock) * output[i]!,
      owners,
      'portfolio shares',
    );
    for (const [a, b, by] of [
      [
        amount(country, 'investment_income_paid_share_gdp', 'direct'),
        amount(country, 'investment_income_paid_share_gdp', 'shares'),
        'income paid abroad',
      ],
      [directStock, shareStock, 'foreign holdings'],
    ] as const) {
      if (a !== undefined && b !== undefined && positive(a) + positive(b) > 0) {
        return joint(direct, portfolio, positive(a) / (positive(a) + positive(b)), by);
      }
    }
    return direct;
  }

  function interestOf(country: Country, i: number): Row {
    const total =
      positive(factOf(country, 'public_debt')?.value) *
      positive(amount(country, 'public_debt_held_by', 'abroad')) *
      output[i]!;
    const broad = held(country, 'holds_bonds_in');
    const fallback = sumOf(broad) ? broad : sumOf(bonds) ? bonds : output;
    return route(
      i,
      held(country, 'holds_state_bonds_in'),
      total,
      fallback,
      'government bonds, remainder estimated from ' +
        (fallback === broad
          ? 'all bonds of this country'
          : fallback === bonds
            ? 'bonds held abroad'
            : 'GDP'),
    );
  }
  return {
    profits: rules.profits && receipts(countries, countries.map(profitsOf)),
    interest: rules.interest && receipts(countries, countries.map(interestOf)),
  };
}
