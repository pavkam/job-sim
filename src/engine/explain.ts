/** Everything behind a number, for the (i). */
import {
  WORLD,
  BUYER_NAMES,
  biggestCut,
  TAX_STEPS,
  hasTaxLaw,
  factKey,
  factOf,
  BAND_NAMES,
  causesAt,
  fifthsRatio,
  GROUP_NAMES,
  INDICATORS,
  isGroup,
  metricInfo,
  PART_NAMES,
  nodeIndex,
  POLICIES,
  PLACE_NAMES,
  pricesSinceStart,
  usualInflation,
  type Series,
  type Country,
  type EffectRecord,
  type Explanation,
  type ExplanationStep,
  type FactKey,
  type FactRecord,
  type Indicator,
  type IndicatorId,
  type KindLine,
  type MethodRecord,
  type MetricId,
  type PlaceId,
  type Quality,
  type Question,
  type Run,
  type RunLost,
  type SimulatedFigure,
  type Unit,
} from '../contract';
import { checksOf } from './checks';
import type { LibraryFile, PackedEffect, PackedRecord } from './files';
import { PLACE_EFFECTS } from './model/series/places';
import { effectRows, markBorrowed, readEffects } from './model/effects';
import { COMPANIES_FACTS } from './model/series/companies';
import { HOMES_FACTS } from './model/series/homes';
import { HOUSEHOLDS_FACTS } from './model/series/households';
import { SOCIETY_FACTS } from './model/series/society';
import { STATE_FACTS } from './model/series/state';
import { WORK_FACTS } from './model/series/work';
import {
  SUPPORT,
  WHO_BUYS,
  WHAT_PEOPLE_BUY,
  TAX_LAW,
  WHO_RENTS,
  TRADE,
  USUAL_PRICES,
} from './model/series/facts';
import { prepare } from './model/start';
import { salesOf } from './model/tiers';
import { movesAt } from './moves';
import { TAXONOMY } from './taxonomy';
import { payComparison } from './payComparison';
import { tracePovertyLine, type LawAtPay } from './traced';

const TAX_BY_STEPS: MethodRecord = {
  id: 'tax_by_steps',
  title: 'Tax at this pay, by the steps of the law',
  explanation:
    'The law takes a part of each further dollar of pay, and from some pay on a larger or a smaller part.\n\nWe added up what income tax and the contributions of worker and company take from one person with just this pay.\n\nWhere a country collects less than its law asks of all pay, as people deduct costs, are taxed as couples or don’t report all, everyone here pays less by the same part.',
  formula: '',
  inputs: [...TAX_LAW, 'tax_by_type'],
};

/** The facts each series starts from. */
const FACTS: Readonly<Record<MetricId, readonly IndicatorId[]>> = {
  ...WORK_FACTS,
  ...COMPANIES_FACTS,
  ...HOUSEHOLDS_FACTS,
  ...HOMES_FACTS,
  ...STATE_FACTS,
  ...SOCIETY_FACTS,
};

/** Read only where the other countries run too: who gets the profits that leave them. */
const ARRIVING: IndicatorId = 'profit_received_abroad';

/** What each place needs besides the facts about unemployment. */
const PLACE_FACTS: Readonly<Record<PlaceId, readonly IndicatorId[]>> = {
  benefits: ['benefit_coverage', 'benefit_right_after_job_loss', 'benefit_months', ...SUPPORT],
  noIncome: ['benefit_coverage', 'benefit_right_after_job_loss', 'benefit_months', ...SUPPORT],
  leftWorkforce: [
    'early_exit_retire_share',
    'early_exit_retire_years',
    'pension_coverage',
    'pension_replacement',
  ],
  ill: [
    'early_exit_disabled_share',
    'early_exit_disabled_years',
    'disability_coverage',
    'benefit_replacement',
  ],
  crime: ['theft_rate'],
  diedEarly: ['working_age_death_rate'],
};
const OCCUPATION_FACTS: readonly IndicatorId[] = [
  'employment_by_occupation',
  'pay_by_occupation',
  'automation_exposure',
];
type EarnId = Extract<SimulatedFigure, { of: 'earn' }>['id'];
const PAY_SPREAD: readonly IndicatorId[] = [
  'average_pay',
  'pay_spread_within',
  'pay_by_occupation',
  'employment_by_occupation',
];
const LINE_FACTS: readonly IndicatorId[] = [
  'poverty_line',
  'population',
  'employment_by_group',
  'population_by_age',
  'pension_coverage',
  'gdp',
  'labour_share',
  'tax_by_type',
  'average_pay',
];
const EARN_FACTS: Readonly<Record<EarnId, readonly IndicatorId[]>> = {
  medianPay: ['pay_median', ...PAY_SPREAD],
  topTenthPay: ['pay_top_tenth_from', ...PAY_SPREAD],
  povertyLine: LINE_FACTS,
  belowPovertyLine: ['below_poverty_line', ...LINE_FACTS, ...PAY_SPREAD, ...SUPPORT],
};
/** Every fact that some (i) of a simulated number names. */
export const NAMED_FACTS: ReadonlySet<IndicatorId> = new Set([
  ...OCCUPATION_FACTS,
  ARRIVING,
  ...USUAL_PRICES,
  ...WHAT_PEOPLE_BUY,
  ...Object.values(FACTS).flat(),
  ...Object.values(PLACE_FACTS).flat(),
  ...Object.values(EARN_FACTS).flat(),
]);

const OF_A_RUN =
  'This is a simulation, not a forecast. It compares the country with itself without the job losses and leaves out growth, new policies and everything the model doesn’t know. The effects behind it have wide ranges.';
/** What to know about tax on pay where the steps of the law are known. */
const OF_TAX_LAW =
  'Everyone at work pays by the steps of the law for one person without children. The steps hold in money. Where the state collects less than the law asks of all pay, everyone pays less by the same part. Where it collects more, the rest is tax on pensions, rents and shares, and as a simplification of ours that rest stands still when pay falls. Insurance that companies pay for counts as pay here, also where it isn’t taxed, as in the United States.';
/** Pay per person at work is GDP over the people who live and work here. */
const WORKERS_FROM_ABROAD =
  'Many who work in Luxembourg live abroad and aren’t counted among its workers, so pay per person looks higher than it is, and tax with it.';
const ON_PAY: readonly string[] = ['taxOnPay', 'taxRevenue', 'otherStateIncome'];
const OF_THE_WORLD =
  'Some effects were studied only in richer countries. In poorer ones they may be weaker than the ranges here say, or not there at all. What companies pay for AI and robots bought abroad doesn’t yet arrive in the countries that make them, so the world loses it.';
/** What someone may take for a mistake in one place. */
const OF_A_PLACE: Partial<Record<SimulatedFigure['id'], string>> = {
  crime:
    'Counted for four years after a layoff, as long as a study of Brazil followed people. The rise had not faded by then, while a study of Norway found most of it in the first year. After four years the model only counts those who are still out of work because of the job losses, and those stuck in informal work for the part of their pay that they lost. That is our own choice, nobody has measured it. People who get benefits or support count half: in Brazil benefits prevented the rise while they were paid, in Denmark they hardly did.',
};
/** What to know about a number once the state does something about the job losses. */
const FOLLOWS_LAYOFFS =
  'The studies followed people who were laid off, so here only an answer that prevents layoffs changes this number much. That doesn’t mean that the others save nobody.';
const SPREAD_STAYS =
  'Pay is spread within each occupation as it was at the start: we don’t know whether AI widens that spread.';
const LINE_BY_LAW =
  'The published line is about what a person has after taxes. We turned it into pay before tax with what the law takes from just this pay. Families differ in size, here all are alike.';
const OF_EARNINGS: Readonly<Record<EarnId, string>> = {
  medianPay: SPREAD_STAYS,
  topTenthPay: `Where this tenth begins today is our estimate from the middle and the average pay. ${SPREAD_STAYS}`,
  povertyLine:
    'The published line is about what a person has after taxes. We turned it into pay before tax with the taxes on pay of the whole country, though low pay is often taxed less. Families differ in size, here all are alike.',
  belowPovertyLine:
    'The start is the published share. The model only says how it moves. It takes every person at work for the only earner of a family of the usual size. Where two earn, one lost job pushes fewer families below the line, so the rise shown here is rather too large. Help from relatives, savings and support that isn’t in our data are left out.',
};
const OF_AN_ANSWER: Partial<Record<SimulatedFigure['id'], string>> = {
  ill: FOLLOWS_LAYOFFS,
  diedEarly: FOLLOWS_LAYOFFS,
  policyCost:
    'At most 1% of GDP a year for each answer. We chose that limit so that they can be compared. Some cost much less, because fewer people need them.',
};
const NOBODY_PAID =
  'More people are out of work than before, and still the state pays no more. That is no relief: their benefits have ended or they never had a right to any, and we know of no basic support that reaches them.';
const OF_FACTS = 'The latest year available, which differs between countries and indicators.';
const WORST: readonly Quality[] = ['estimated', 'modelled', 'measured'];

export interface Sources {
  readonly records: Readonly<Record<FactKey, PackedRecord>>;
  readonly library: LibraryFile;
}

function nameOf(part: string): string {
  if (isGroup(part)) {
    return GROUP_NAMES[part];
  }
  const all = [...TAXONOMY.occupations, ...TAXONOMY.sectors];
  const step = /^s(\d+)$/.exec(part)?.[1];
  if (step !== undefined) {
    return `step ${step}`;
  }
  return BAND_NAMES[part] ?? all.find(({ id }) => id === part)?.name ?? part;
}

function errorOf(
  { source: from, ...range }: NonNullable<PackedRecord['error']>,
  library: LibraryFile,
): NonNullable<FactRecord['error']> {
  const source = from === undefined ? undefined : library.sources[from];
  return { ...range, ...(source && { source }) };
}

function recordOf(
  country: Country,
  key: FactKey,
  { records, library }: Sources,
): FactRecord | undefined {
  const fact = country.facts[key];
  const [id = '', category = ''] = key.split(':');
  const indicator = (INDICATORS as readonly Indicator[]).find(one => one.id === id);
  if (fact === undefined || indicator === undefined) {
    return undefined;
  }
  const packed = records[key];
  const parts =
    category === ''
      ? []
      : category.split('|').map(part => PART_NAMES[indicator.id]?.[part] ?? nameOf(part));
  const source = packed === undefined ? undefined : library.sources[packed.source];
  const method = packed?.method === undefined ? undefined : library.methods[packed.method];
  return {
    ...fact,
    ...(packed?.error && { error: errorOf(packed.error, library) }),
    ...(packed?.range && { range: packed.range }),
    iso3: country.iso3,
    key,
    indicator: id,
    category,
    label: [indicator.what, ...parts].join(', '),
    unit: indicator.unit,
    ...(source && { source }),
    locator: packed?.locator ?? '',
    ...(packed?.working && { working: packed.working }),
    ...(method && { method }),
    checks: checksOf(packed?.checks ?? [], library),
    note:
      id === 'labour_share'
        ? [packed?.note, payComparison(country, records)].filter(Boolean).join(' ')
        : (packed?.note ?? ''),
  };
}

/** All records of an indicator, with every category it has. */
export function recordsOf(country: Country, id: IndicatorId, sources: Sources): FactRecord[] {
  return Object.keys(country.facts)
    .filter(key => key === id || key.startsWith(`${id}:`))
    .flatMap(key => recordOf(country, key, sources) ?? []);
}

const unitOf = (key: string): Unit | undefined =>
  (INDICATORS as readonly Indicator[]).find(one => one.id === key.split(':')[0])?.unit;

/**
 * The formula of a method with the numbers of the first record that used it, where the method asks for numbers and the
 * country has them all.
 */
function numbersFor(
  method: MethodRecord,
  facts: readonly FactRecord[],
  country: Country,
): ExplanationStep['numbers'] {
  const records = facts.filter(fact => fact.method?.id === method.id);
  const record = records[0];
  if (method.numbersMath === undefined || method.values === undefined || record === undefined) {
    return undefined;
  }
  const values: Record<string, { value: number; unit: Unit }> = {};
  for (const { symbol, key, sum } of method.values) {
    if (key !== undefined) {
      const full = key.replace('{category}', record.category);
      const value = country.facts[full]?.value;
      const unit = unitOf(full);
      if (value === undefined || unit === undefined) {
        return undefined;
      }
      values[symbol] = { value, unit };
    } else if (sum !== undefined) {
      const [a, b] = sum;
      const pairs = Object.keys(country.facts)
        .filter(one => one.startsWith(`${a}:`))
        .flatMap(one => {
          const other = country.facts[`${b}${one.slice(a.length)}`];
          return other === undefined ? [] : [country.facts[one]!.value * other.value];
        });
      if (pairs.length === 0) {
        return undefined;
      }
      values[symbol] = { value: pairs.reduce((total, one) => total + one, 0), unit: 'ratio' };
    }
  }
  const of = record.label.split(', ').slice(1).join(', ');
  return { math: method.numbersMath, values, ...(records.length > 1 && of !== '' && { of }) };
}

export function explainFacts(
  country: Country,
  keys: readonly FactKey[],
  sources: Sources,
): Explanation {
  const facts = keys.flatMap(key => recordOf(country, key, sources) ?? []);
  const only = facts.length === 1 ? facts[0] : undefined;
  const quality = WORST.find(one => facts.some(fact => fact.quality === one)) ?? 'estimated';
  const steps: ExplanationStep[] = [
    ...new Map(
      facts.flatMap(({ method }) => (method ? [[method.id, method] as const] : [])),
    ).values(),
  ].map(method => {
    const { explanation, formula, formulaMath, where } = method;
    const numbers = numbersFor(method, facts, country);
    return {
      text: explanation,
      ...(formula !== '' && { formula }),
      ...(formulaMath && { formulaMath }),
      ...(where && { where }),
      ...(numbers && { numbers }),
    };
  });
  if (
    facts.some(row => row.indicator === 'sector_pay_share') &&
    !facts.some(row => row.indicator === 'labour_share')
  ) {
    const comparison = payComparison(country, sources.records);
    if (comparison) {
      steps.push({ text: comparison });
    }
  }
  return {
    title: only?.label ?? country.name,
    what: only?.label ?? 'All records behind this view.',
    ...(only && { value: only.value, unit: only.unit }),
    quality,
    steps:
      steps.length > 0
        ? steps
        : [{ text: 'Taken from the source as it is, only changed to whole units.' }],
    facts,
    effects: [],
    causes: [],
    limits: OF_FACTS,
  };
}

/** Who sets the rate a number was moved by, by which rule, and what the model doesn't have yet. */
function ofMoney({ money }: Run): string | undefined {
  if (money === undefined) {
    return undefined;
  }
  const missing =
    'Not in the model yet: the currency, and that a cut helps less where few people and companies borrow.';
  if (money.regime === 'unknown') {
    return `Nobody publishes how this country’s central bank decides, so its interest rate stays as it was. Prices move all the same: they follow pay and what companies can’t sell. ${missing}`;
  }
  if (money.regime === 'target') {
    return `The interest rate is set by ${money.decidedBy ?? 'the central bank'} by a rule: it cuts when prices rise more slowly and when companies sell less than they could make, and less where inflation already stands far above what people expect. ${missing}`;
  }
  if (money.regime === 'union') {
    return `The interest rate is set by ${money.decidedBy ?? 'the bank of the currency union'}${money.members === undefined ? '' : ` for ${money.members}`} by the same rule for all members together, so this country moves it only by its part of their GDP. ${missing}`;
  }
  const unknown =
    money.policyRate === undefined
      ? ' Nobody publishes this country’s own rate, so none is shown. In a run of the world we assume that it began where that one did.'
      : '';
  return `The interest rate follows that of ${money.decidedBy ?? 'the currency it is tied to'}, which this country’s slump doesn’t move.${unknown} ${missing}`;
}

/** One of the two is shown: by the law where it is known. */
const TAX_RULES = [
  { label: 'W8', says: 'Everyone at work pays by the steps of the law' },
  { label: 'W8b', says: 'Tax on pay follows the jobs and the pay per job' },
];
const otherTaxRule = (country: Country): string => (hasTaxLaw(country) ? 'W8b' : 'W8');
/**
 * Rules of docs/model/equations.md, by their labels there, that say how a number moves, each with what it says in plain
 * words. Identities that only count (C3, C9) say nothing a reader doesn't know, so they stand on that page alone.
 */
const EQUATIONS_OF: Partial<Record<MetricId, readonly { label: string; says: string }[]>> = {
  averagePay: [
    { label: 'W1', says: 'Pay follows how many look for the same kind of work: the wage curve' },
  ],
  taxRevenue: TAX_RULES,
  taxOnPay: TAX_RULES,
  debtOwed: [
    {
      label: 'C12',
      says: 'A year’s deficit adds to the debt, a twelfth each month. What rescuing banks costs comes on top',
    },
  ],
  publicDebt: [
    {
      label: 'C12',
      says: 'A year’s deficit adds to the debt, a twelfth each month. What rescuing banks costs comes on top',
    },
    { label: 'C12b', says: 'It is held against the GDP of the same month, not of the start' },
  ],
  interestCost: [
    {
      label: 'C13',
      says: 'What the state has borrowed since the start costs what its debt cost on average at the start. A part of its loans falls due each month and is borrowed again',
    },
  ],
  interestHere: [
    {
      label: 'H17b',
      says: 'What the state pays more in interest goes to those who hold its debt, in the shares they held at the start. The central bank lends no more than it did',
    },
  ],
  interestAbroad: [
    {
      label: 'H17b',
      says: 'What the state pays more in interest goes to those who hold its debt, in the shares they held at the start. Where nobody publishes who holds it, all of it counts as held abroad',
    },
  ],
};

/** For a test: each has to stand in docs/model/equations.md, or the sheet would leave the rule out without a word. */
export const RULE_LABELS: readonly string[] = Object.values(EQUATIONS_OF).flatMap(rules =>
  rules.map(({ label }) => label),
);

/** What a state pays on its debt, wherever that is in the number. */
const OF_THE_DEBT =
  'Not in the model yet: what the state pays on new loans doesn’t move with the central bank’s rate, and lenders don’t ask for more when the state owes more. In real life they do both.';
const WITH_DEBT: readonly string[] = [
  'interestCost',
  'interestHere',
  'interestAbroad',
  'budgetBalance',
  'debtOwed',
  'publicDebt',
];

/** Symbols of the rules that stand for an effect of model/effects. */
const EFFECT_OF_SYMBOL: Readonly<Record<string, string>> = {
  β: 'wage_curve',
  η_T: 'tax_elasticity',
};

/**
 * The part of just this pay that goes to income tax and contributions, by the steps of the law that somebody with this pay reaches,
 * and those steps. Undefined where nobody has read the law.
 */
function lawAtLine(
  country: Country,
  line: number,
  effects: readonly PackedEffect[],
  sources: Sources,
): LawAtPay | undefined {
  const { payTax, payPart } = prepare(country, readEffects(effects, country), TAXONOMY);
  const first = recordOf(country, factKey('income_tax_rate', 's1'), sources);
  if (payTax.ofOne === undefined || payTax.inSteps === undefined || first === undefined) {
    return undefined;
  }
  const income = line / payPart;
  const reached = payTax.inSteps(income);
  const steps = TAX_STEPS.flatMap(([from, rate]) =>
    recordsOf(country, from, sources)
      .filter(({ value }) => value <= reached)
      .flatMap(record => [record, recordOf(country, factKey(rate, record.category), sources) ?? []])
      .flat(),
  );
  const brought = ['tax_average_pay', 'tax_by_type:income', 'tax_by_type:social'].flatMap(
    key => recordOf(country, key, sources) ?? [],
  );
  const { source, locator, year, iso3 } = first;
  return {
    part: {
      iso3,
      key: 'tax_at_this_pay',
      indicator: 'tax_at_this_pay',
      category: '',
      label: 'Part of this pay that goes to income tax and social contributions',
      unit: 'share',
      value: payTax.ofOne(income) / income,
      year,
      quality: 'estimated',
      ...(source && { source }),
      locator,
      method: TAX_BY_STEPS,
      checks: [],
      note: '',
    },
    behind: [...steps, ...brought],
  };
}

/** −0.1 as "−0.10". */
const sayEffect = (value: number) => value.toFixed(2).replace('-', '−');

function destinations(
  what: string,
  route: NonNullable<Run['recipients']>['profits'],
): string | undefined {
  if (!route) {
    return undefined;
  }
  const destinations = route.to
    .filter(one => one.reported > 0)
    .sort((a, b) => b.reported - a.reported)
    .slice(0, 3)
    .map(one => one.iso3 + ' ' + (100 * one.reported).toFixed(1) + '%');
  const top = destinations.length
    ? ' The largest reported shares go to ' + destinations.join(', ') + '.'
    : '';
  const trial = route.oneStep;
  const percent = (ratio: number) => (100 * ratio).toFixed(1) + '%';
  const ranges = trial?.owners
    .slice(0, 3)
    .map(
      owner =>
        owner.iso3 +
        ' ' +
        percent(owner.share) +
        ' (' +
        percent(owner.low) +
        ' to ' +
        percent(owner.high) +
        ')',
    );
  const estimated = trial
    ? ' Direct investment accounts for ' +
      percent(trial.directFraction) +
      ' of this payment. The estimate uses ' +
      trial.investors +
      ' named investors and positive IMF positions from ' +
      trial.firstYear +
      ' to ' +
      trial.lastYear +
      '. It cannot locate unnamed holdings. ' +
      percent(trial.residual) +
      ' of the direct estimate is unassigned and ' +
      percent(trial.outside) +
      ' is outside this run.' +
      (ranges?.length
        ? ' The largest estimates before that adjustment are ' +
          ranges.join(', ') +
          '. The ranges allow for errors seen in 37 mostly European comparisons. They carry no probability guarantee.'
        : '')
    : '';
  return (
    what +
    ' is distributed by ' +
    route.basis +
    '. Published figures cover ' +
    (100 * route.known).toFixed(1) +
    '% of the payment. The rest is estimated.' +
    top +
    estimated
  );
}

export function explainRun(
  country: Country,
  run: Run,
  { figure, month }: Extract<Question, { kind: 'simulated' }>,
  effects: readonly PackedEffect[],
  sources: Sources,
): Explanation {
  const { title, what, unit, values, metric } = pick(run, figure, country.iso3 === WORLD);
  const value = values[month] ?? 0;
  const before = values[0] ?? 0;
  const worked =
    figure.id === 'povertyLine'
      ? tracePovertyLine(
          value,
          key => recordOf(country, key, sources),
          lawAtLine(country, value, effects, sources),
          run.scenario.from,
        )
      : undefined;
  const own =
    figure.of === 'people' && !isGroup(figure.id)
      ? { facts: PLACE_FACTS[figure.id], effects: PLACE_EFFECTS[figure.id] }
      : { facts: figure.of === 'earn' ? EARN_FACTS[figure.id] : [], effects: [] };
  const line = figure.of === 'money' && isPriceLine(figure.id) ? figure.id : undefined;
  const moneySeries =
    figure.of !== 'money'
      ? undefined
      : isPriceLine(figure.id)
        ? run.money?.kinds?.[figure.id]
        : run.money?.[figure.id];
  const tier = figure.of === 'sectorSales' ? salesOf(run, figure.id) : tierOf(run, figure);
  const group = figure.of === 'people' && isGroup(figure.id) ? figure.id : undefined;
  const buyer = group
    ? biggestCut(run, month, { group })
    : figure.of === 'sectorSales'
      ? biggestCut(run, month, { sector: figure.id })
      : figure.of === 'metric' && figure.id === 'consumption'
        ? biggestCut(run, month)
        : undefined;
  const customer = buyer
    ? ' ' +
      BUYER_NAMES[buyer] +
      (group
        ? ' account for the largest cut in household orders among working groups at the businesses where these workers started. This comparison weights each industry by how many of the group worked there.'
        : figure.of === 'sectorSales'
          ? ' cut their spending here the most of any working group.'
          : ' cut their spending the most of any working group.')
    : '';
  const causes =
    figure.of === 'metric'
      ? causesAt(run.metrics[figure.id], month)
      : moneySeries !== undefined
        ? causesAt(moneySeries, month)
        : figure.of === 'people'
          ? movesAt(run, figure.id, month)
          : tier !== undefined
            ? causesAt(tier, month)
            : [];
  // An answer to the job losses reaches every number, mostly through causes that are there without it too.
  const ofAnswer: readonly string[] =
    POLICIES.find(({ id }) => id === run.scenario.policy)?.effects ?? [];
  const isAdded = figure.of === 'people' && before === 0 && value !== 0;
  const behind = [
    ...new Set([
      ...causes.flatMap(({ cause }) => cause.effects),
      // The line is a fact and stands still.
      ...(figure.id === 'povertyLine' ? [] : effectsBehind(run, metric, month)),
    ]),
    // Where the law is known nobody needs a study of how tax follows pay.
  ].filter(id => !(id === 'tax_elasticity' && hasTaxLaw(country)));
  const hasArriving =
    figure.id === 'consumption' &&
    (country.iso3 === WORLD || causes.some(({ cause }) => cause.id === 'profitsAbroad'));
  const loss = figure.id === 'bankLosses' ? run.places?.lost : undefined;
  const steps: ExplanationStep[] = isAdded
    ? addedByYear(values, month, run.scenario.from)
    : [
        { text: 'Before the shock', value: before, unit },
        ...causes.map(({ name, amount }) => ({ text: name, value: amount, unit })),
        ...(figure.of === 'metric' ||
        figure.of === 'people' ||
        figure.of === 'gap' ||
        figure.of === 'money' ||
        tier !== undefined
          ? []
          : [{ text: 'Change since then', value: value - before, unit }]),
        ...(figure.of === 'gap' ? fifthsAt(run, month) : []),
        ...creditorSteps(loss, month),
        {
          text: 'In this month, each number rounded',
          ...(figure.of === 'gap' && { formula: 'highest ÷ lowest' }),
          value,
          unit,
        },
      ];
  // The bill of the answer is a number of its own. Without a word, higher benefits would seem to cost nothing.
  const hasBill = figure.id === 'welfareCost' && run.scenario.policy !== undefined;
  const isPrices = figure.of === 'money' && figure.id !== 'policyRate';
  const since = isPrices ? sinceStart(country, run, month, line) : undefined;
  return {
    title,
    what: hasBill
      ? `${what.replace(/\.$/, '')}. What the chosen answer itself costs isn’t in it, that stands in its own bill`
      : since === undefined
        ? what + customer
        : `${what} ${since}`,
    value,
    unit,
    ...(figure.id === 'unrestChance' && {
      between: { low: run.unrestRange.low[month]!, high: run.unrestRange.high[month]! },
    }),
    quality: 'simulated',
    steps,
    facts: [
      ...(figure.of === 'occupation' ? OCCUPATION_FACTS : []).flatMap(
        id => recordOf(country, factKey(id, figure.id), sources) ?? [],
      ),
      ...(worked?.records ?? []),
      ...[
        ...new Set([
          ...(worked === undefined ? own.facts : []),
          ...(tier === undefined && !buyer ? [] : WHO_BUYS),
          ...(figure.of === 'earn' ? [] : FACTS[metric]),
          ...(hasArriving ? [ARRIVING] : []),
          ...(run.recipients?.profits && (figure.id === 'profits' || figure.id === 'consumption')
            ? ['foreign_profit_owner' as const]
            : []),
          ...(run.privateLoans && (figure.id === 'badLoans' || figure.id === 'mortgageDefaults')
            ? ([
                'loans_in_foreign_currency_by_borrower',
                'foreign_debt_in_currency',
                'savings_months',
                'poverty_line',
                'household_debt_service_ratio',
                'company_debt_service_ratio',
              ] as const)
            : []),
          ...(run.banks && (figure.id === 'bankLosses' || figure.id === 'bankRescue')
            ? ([
                'bank_capital_to_risk_assets',
                'bank_loans_companies',
                'company_debt',
                'company_monetary_loan_share',
                'company_foreign_creditor_share',
              ] as const)
            : []),
          ...(isPrices ? USUAL_PRICES : []),
          // The level is the sum of the lines where they are known.
          ...(isPrices && run.money?.kinds !== undefined ? [...WHAT_PEOPLE_BUY, ...TRADE] : []),
          ...(isPrices && causes.some(({ cause }) => cause.id === 'rents') ? WHO_RENTS : []),
        ]),
      ]
        .filter(id => !TAX_LAW.includes(id) || hasTaxLaw(country))
        .flatMap(id => recordsOf(country, id, sources)),
    ],
    effects: [...new Set([...own.effects, ...behind, ...ofAnswer])]
      .flatMap(id => effectRows(effects, id, country))
      .map(effect => markBorrowed(effect, country))
      .map(effect => withSources(effect, sources.library)),
    causes,
    ...(worked && { traced: worked.traced }),
    ...(figure.of === 'metric' && {
      equations: (EQUATIONS_OF[figure.id] ?? []).flatMap(({ label, says }) => {
        const equation = sources.library.equations?.[label];
        if (equation === undefined || label === otherTaxRule(country)) {
          return [];
        }
        // An effect in the rule is said with its value for this country, never by its code.
        const where = equation.where.map(part => {
          const effect = EFFECT_OF_SYMBOL[part.name];
          const value =
            effect === undefined ? undefined : effectRows(effects, effect, country)[0]?.default;
          return value === undefined
            ? part
            : { ...part, what: `${part.what}, here ${sayEffect(value)}` };
        });
        return [{ ...equation, title: says, where }];
      }),
    }),
    limits: [
      OF_A_PLACE[figure.id],
      loss?.combinedBecause,
      loss?.all
        ? 'The lender breakdown covers failures beyond an ordinary month, before any extra closures caused by machines. Property loans are counted separately.'
        : undefined,
      figure.id === 'profits' || figure.id === 'taxRevenue' || figure.id === 'priceLevel'
        ? run.materials
          ? 'Fuel, ores and food have a common world price. It changes with the orders of the countries in this run.'
          : 'Here the world prices of fuel, ores and food stay at their starting level.'
        : undefined,
      run.fund && (figure.id === 'budgetBalance' || figure.id === 'publicDebt')
        ? 'The state can meet part of the loss through its fund. Money left invested abroad does not enter the currency market.'
        : undefined,
      run.scenario.buyers === 'unchanged'
        ? 'Orders from abroad stay at their starting level because the other countries could not be loaded.'
        : run.scenario.buyers === 'first'
          ? 'This story happens everywhere. Orders from abroad are estimated using the 24 largest buyers.'
          : run.scenario.buyers === 'world'
            ? 'This story happens everywhere. Buyers abroad place orders according to their own income and prices.'
            : undefined,
      run.scenario.buyers && run.scenario.policy !== undefined
        ? 'Buyers abroad keep the orders they placed before this country changed its policy.'
        : undefined,
      figure.id === 'profits' || figure.id === 'consumption'
        ? destinations('Profit sent abroad', run.recipients?.profits)
        : undefined,
      figure.id === 'interestAbroad' || figure.id === 'interestCost'
        ? destinations('Interest paid abroad', run.recipients?.interest)
        : undefined,
      figure.of === 'earn'
        ? figure.id === 'povertyLine' &&
          worked?.records.some(({ method }) => method === TAX_BY_STEPS)
          ? LINE_BY_LAW
          : OF_EARNINGS[figure.id]
        : undefined,
      figure.of === 'earn' &&
      (figure.id === 'povertyLine' || figure.id === 'belowPovertyLine') &&
      (!factOf(country, 'population_by_age', '65_plus') || !factOf(country, 'pension_coverage'))
        ? 'We lack the age split or pension coverage needed to count pensioners. We assume everyone lives from pay, which can raise the pay needed to reach the poverty line.'
        : undefined,
      hasTaxLaw(country) && ON_PAY.includes(figure.id) ? OF_TAX_LAW : undefined,
      country.iso3 === 'ZAF' && hasTaxLaw(country) && ON_PAY.includes(figure.id)
        ? 'South Africa uses formal jobs outside farming as a proxy for full-time pay. The calculation assumes someone under 65 and an employer who pays the skills levy. Small payrolls can be exempt.'
        : undefined,
      country.iso3 === 'LUX' && [...ON_PAY, 'povertyLine'].includes(figure.id)
        ? WORKERS_FROM_ABROAD
        : undefined,
      run.scenario.policy === undefined ? undefined : OF_AN_ANSWER[figure.id],
      figure.id === 'welfareCost' && nobodyPaid(run, month) ? NOBODY_PAID : undefined,
      country.iso3 === WORLD ? OF_THE_WORLD : undefined,
      behind.includes('rate_on_gdp') ? ofMoney(run) : undefined,
      figure.of === 'metric' && WITH_DEBT.includes(figure.id) ? OF_THE_DEBT : undefined,
      figure.of === 'money' && figure.id === 'priceLevel' ? fallingFor(country, run) : undefined,
      (figure.of === 'money' && figure.id === 'priceLevel') ||
      (figure.of === 'metric' && figure.id === 'averagePay')
        ? importsGuessed(country)
        : undefined,
      OF_A_RUN,
    ]
      .filter(text => text !== undefined)
      .join(' '),
  };
}

/** At most so many lines, so that the sum can still be read. */
const MOST_SPANS = 6;

/**
 * People who are only counted since the losses began: how many came in which years. "0 before, 674 more, makes 674" would
 * explain nothing.
 */
function addedByYear(values: Float64Array, month: number, from: number): ExplanationStep[] {
  const years = Math.ceil(month / 12);
  const size = Math.ceil(years / MOST_SPANS);
  const spans = Array.from({ length: Math.ceil(years / size) }, (_, k) => {
    const [first, last] = [k * size, Math.min(years, (k + 1) * size) - 1];
    return {
      text: first === last ? `In ${from + first}` : `In ${from + first} to ${from + last}`,
      value: values[Math.min(month, (last + 1) * 12)]! - values[first * 12]!,
      unit: 'people' as const,
    };
  }).filter(({ value }) => Math.abs(value) >= 0.5);
  const all: ExplanationStep = {
    text: `Since ${from}`,
    formula: 'all years together, each rounded',
    value: values[month]!,
    unit: 'people',
  };
  return spans.length > 1 ? [...spans, all] : [all];
}

/** Whether more people are out of work than at the start and none of the money for it comes from the state. */
function nobodyPaid({ metrics, people, total }: Run, month: number): boolean {
  const { values, baseline, causes } = metrics.welfareCost;
  // Pensions and disability benefits of those who left work for good are no help to those still out of work.
  const forGood = causes
    .filter(({ id }) => id === 'pensions' || id === 'disability')
    .reduce((sum, cause) => sum + cause.values[month]!, 0);
  const out = (at: number): number =>
    people[nodeIndex('benefits')]![at]! + people[nodeIndex('noIncome')]![at]!;
  return (
    out(month) - out(0) > 0.001 * total && values[month]! - forGood - baseline <= 0.001 * baseline
  );
}

/** What the highest and the lowest fifth get, for the one divided by the other. */
const fifthsAt = ({ fifths }: Run, month: number): ExplanationStep[] =>
  [
    { text: 'Of all income, for the highest 20% of people', fifth: 4 },
    { text: 'Of all income, for the lowest 20%', fifth: 0 },
  ].map(({ text, fifth }) => ({
    text,
    value: fifths[fifth]![month]!,
    unit: 'share',
    whole: true,
  }));

export function withSources(effect: PackedEffect, { sources }: LibraryFile): EffectRecord {
  return { ...effect, sources: effect.sources.flatMap(from => sources[from] ?? []) };
}

/** Effects of the causes at work in this month, nearest first, up the whole chain. */
function effectsBehind(run: Run, first: MetricId, month: number): string[] {
  const seen = new Set<MetricId>([first]);
  const effects = new Set<string>();
  for (const id of seen) {
    for (const { cause } of causesAt(run.metrics[id], month)) {
      cause.effects.forEach(effect => effects.add(effect));
      if (cause.from !== undefined) {
        seen.add(cause.from);
      }
    }
  }
  return [...effects];
}

/** What the same prices are against the first year, since they rise without the shock too. */
function sinceStart(
  country: Country,
  run: Run,
  month: number,
  line?: KindLine,
): string | undefined {
  const since = pricesSinceStart(run, country, month, line);
  const usual = usualInflation(country);
  if (since === undefined || usual === undefined || month === 0) {
    return undefined;
  }
  const pct = (share: number, digits = 0) =>
    `${(Math.abs(share) * 100).toLocaleString('en-US', { maximumFractionDigits: digits })}%`;
  const say = (ratio: number) =>
    Math.abs(ratio - 1) < 0.005
      ? 'as much as'
      : ratio >= 2
        ? `${ratio.toLocaleString('en-US', { maximumFractionDigits: 1 })} times as much as`
        : `${pct(ratio - 1)} ${ratio < 1 ? 'less' : 'more'} than`;
  return `Prices rise without the shock too, here by about ${pct(usual, 1)} a year. So in this month ${line === undefined ? 'things' : 'these'} would cost ${say(since.without)} at the start. With the shock they cost ${say(since.now)} at the start. We carry on the rise that is expected for the next years, up to the end.`;
}

/**
 * Where prices fall for years, how fast against the year before, with the rise that people expect, and that no country has seen
 * it so long. Japan's fall is that of the World Bank series FP.CPI.TOTL.ZG, 1999 to 2012 (model/past).
 */
/** Where no study says how much of what people buy is made abroad, the (i) says that the part is our estimate. */
function importsGuessed(country: Country): string | undefined {
  return country.iso3 === WORLD || factOf(country, 'consumption_import_share') !== undefined
    ? undefined
    : "What people buy from abroad doesn't get cheaper when costs here fall. How much of what they buy is made abroad is not yet known for this country, so it is estimated: as all imports against GDP and imports, which also counts what comes in to be made into exports.";
}

function fallingFor(country: Country, run: Run): string | undefined {
  const prices = run.money?.priceLevel.values;
  if (prices === undefined) {
    return undefined;
  }
  const expected = usualInflation(country) ?? 0;
  let worst = 0;
  let falling = 0;
  for (let m = 12; m < prices.length; m += 12) {
    const year = (prices[m]! / prices[m - 12]!) * (1 + expected) - 1;
    worst = Math.min(worst, year);
    falling += year < 0 ? 1 : 0;
  }
  if (falling < 3) {
    return undefined;
  }
  const pct = (share: number) =>
    `${(Math.abs(share) * 100).toLocaleString('en-US', { maximumFractionDigits: 1 })}%`;
  return `Here prices fall against the year before in ${falling} years, by up to ${pct(worst)} in a year, counting the ${pct(expected)} a year that people expect without the shock. No country has seen that for so long: in Japan prices fell by 0.3% a year from 1999 to 2012, and by 1.4% in its worst year, 2009. A central bank or a government would probably act before, in ways this model doesn’t have.`;
}

/** These two hold everyone out of work, also those who already were before the losses. */
const OUT_OF_WORK: Partial<Record<PlaceId, string>> = {
  benefits:
    'People out of work who get unemployment benefits, or basic income support after those end. Also those who were already out of work before.',
  noIncome:
    'People out of work who get neither unemployment benefits nor basic income support. Food help alone doesn’t count. Also those who were already out of work before.',
};

interface Picked {
  readonly title: string;
  readonly what: string;
  readonly unit: Unit;
  readonly values: Float64Array;
  /** The series whose facts and effects explain it. */
  readonly metric: MetricId;
}

/** What the cheap and the dear places of a kind of business are called in a sentence. */
const PLACES_OF: Readonly<Record<string, string>> = {
  food_service: 'restaurants and cafes',
  retail: 'shops',
};

function tierOf(run: Run, figure: SimulatedFigure): Series | undefined {
  if (figure.of !== 'cheapPlaces' && figure.of !== 'dearPlaces') {
    return undefined;
  }
  const tiers = run.sectors.find(({ id }) => id === figure.id)?.tiers;
  return figure.of === 'cheapPlaces' ? tiers?.basic : tiers?.higher;
}

type PickedOf = (
  title: string,
  what: string,
  unit: Unit,
  metric: MetricId,
  values: Float64Array | undefined,
) => Picked;

function earnedAs(id: EarnId, of: PickedOf, { earn }: Run): Picked {
  switch (id) {
    case 'medianPay':
      return of(
        'Pay of the person in the middle',
        'Line up everyone at work by pay: half earn less than this, half earn more. A year’s pay before tax, in prices of the start.',
        'usd_per_year',
        'averagePay',
        earn?.medianPay.values,
      );
    case 'topTenthPay':
      return of(
        'Where the best paid tenth begins',
        '10% of the people at work earn more than this. A year’s pay before tax, in prices of the start.',
        'usd_per_year',
        'averagePay',
        earn?.topTenthPay.values,
      );
    case 'povertyLine':
      return of(
        'Poverty line',
        'What a person at work must earn in a year before tax so that they and those who live from their pay reach the poverty line of this country. It buys the same all the time, so in prices of the start it stands still, also when others earn less.',
        'usd_per_year',
        'averagePay',
        earn?.povertyLine.values,
      );
    case 'belowPovertyLine':
      return of(
        'People below the poverty line',
        'Share of all people who have less to live on than the poverty line of this country.',
        'share',
        'gini',
        earn?.belowPovertyLine?.values,
      );
  }
}

const PRICE_LINES: Readonly<Record<KindLine, string>> = {
  necessities: 'Necessities: food at home, power and water',
  homes: 'Homes: rent and upkeep',
  goods: 'Goods: clothes, furniture, cars and the like',
  services: 'Services: care, eating out and all the rest',
};
const isPriceLine = (id: string): id is KindLine => id in PRICE_LINES;

function pick(run: Run, figure: SimulatedFigure, isWorld: boolean): Picked {
  const of: PickedOf = (title, what, unit, metric, values) => {
    if (values === undefined) {
      throw new Error(`Nothing in the run is called ${figure.id}`);
    }
    return { title, what, unit, metric, values };
  };
  switch (figure.of) {
    case 'metric': {
      const { name, what, unit } = metricInfo(figure.id);
      return of(name, what, unit, figure.id, run.metrics[figure.id].values);
    }
    case 'people': {
      const values = run.people[nodeIndex(figure.id)];
      return isGroup(figure.id)
        ? of(
            GROUP_NAMES[figure.id],
            'People working here in this month.',
            'people',
            'employed',
            values,
          )
        : of(
            PLACE_NAMES[figure.id],
            OUT_OF_WORK[figure.id] ??
              `Only those added since ${run.scenario.from}, by the job losses.`,
            'people',
            'unemploymentRate',
            values,
          );
    }
    case 'pay':
      return of(
        `Pay: ${GROUP_NAMES[figure.id]}`,
        'Average yearly pay before tax, in prices of the start, so it is what the pay can buy.',
        'usd_per_year',
        'averagePay',
        run.groups[figure.id].pay,
      );
    case 'money':
      if (isPriceLine(figure.id)) {
        const title = PRICE_LINES[figure.id];
        return of(
          title,
          `${title}. With 100 for what they would cost in the same month without the job losses: 89 means 11% lower than without the shock. ${
            figure.id === 'homes'
              ? 'It is what tenants pay their landlords at the market, and repairs. Rents follow what tenants can pay and what the law allows. What owners would pay themselves isn’t in it, because nobody pays it.'
              : 'Each follows the pay in it, that of all suppliers included.'
          }`,
          'index',
          'unemploymentRate',
          run.money?.kinds?.[figure.id]?.values,
        );
      }
      return figure.id === 'priceLevel'
        ? of(
            'Prices',
            'What things cost, with 100 for what they would cost in the same month without the job losses: 89 means 11% lower than without the shock, not than before it. What pay and all other amounts can buy is already counted in them.',
            'index',
            'unemploymentRate',
            run.money?.priceLevel.values,
          )
        : of(
            'Interest rate of the central bank',
            'The rate the central bank sets, a share a year.',
            'share',
            'gdp',
            run.money?.policyRate?.values,
          );
    case 'gap':
      return of(
        'Highest to lowest 20%',
        isWorld
          ? 'How many times as much income the 20% of people with the most have as the 20% with the least, in a typical country. Between all the people of the world the gap is far wider.'
          : 'How many times as much income the 20% of people with the most have as the 20% with the least.',
        'ratio',
        'gini',
        fifthsRatio(run),
      );
    case 'earn':
      return earnedAs(figure.id, of, run);
    case 'occupation':
      return of(
        nameOf(figure.id),
        run.scenario.lossesByOccupation !== undefined &&
          Object.keys(run.scenario.lossesByOccupation).length > 0
          ? 'People working in this occupation. Of the jobs drawn away from its group it loses more or less than the others, by the weights the scenario gives each occupation. All else is shared by size.'
          : run.scenario.lossesWithin === 'exposure'
            ? 'People working in this occupation. Of the jobs drawn away from its group it loses more or less than the others, by how much of its work generative AI can do. That is our rule, not a finding: an exposed job may also just change. All else is shared by size.'
            : 'People working in this occupation. It keeps its share of its group, because we assume that every occupation loses the same part.',
        'people',
        'employed',
        run.occupations.find(({ id }) => id === figure.id)?.people,
      );
    case 'sectorSales':
      return of(
        `Sales: ${nameOf(figure.id)}`,
        'Yearly sales compared with the start, which is 100. What each working group cuts depends on how households with that income divide their spending. Orders include the work of suppliers.',
        'index',
        'gdp',
        run.sectors.find(({ id }) => id === figure.id)?.sales,
      );
    case 'cheapPlaces':
    case 'dearPlaces': {
      const isCheap = figure.of === 'cheapPlaces';
      return of(
        `Sales: ${isCheap ? 'cheap' : 'expensive'} ${PLACES_OF[figure.id] ?? 'places'}`,
        'Yearly sales compared with the start, which is 100. Cheap and expensive are price classes of a study of the United States, which we use for every country. The same money pays for more jobs at the expensive places. So when buyers go to the cheap ones, fewer people work there, even if as much is sold in all.' +
          (figure.id === 'retail'
            ? ' We have no record of who buys at which shops, so here every buyer cuts both alike.'
            : ' Who buys at which restaurants comes from what people of each income spend there.'),
        'index',
        'gdp',
        tierOf(run, figure)?.values,
      );
    }
    case 'sectorPeople':
      return of(
        nameOf(figure.id),
        'People working in this kind of business.',
        'people',
        'jobsLostKnockOn',
        run.sectors.find(({ id }) => id === figure.id)?.people,
      );
  }
}

/** A separate breakdown. Only the local monetary share can enter bank losses. */
export function creditorSteps(loss: RunLost | undefined, month: number): ExplanationStep[] {
  if (!loss?.all) {
    return [];
  }
  const step = (text: string, values: Float64Array): ExplanationStep => ({
    text,
    whole: true,
    value: values[month]! * 12,
    unit: 'usd_per_year',
  });
  const steps = [step('Company losses across all lenders, excluding property', loss.all)];
  if (loss.banks && loss.others) {
    steps.push(
      step('Of which, on loans from banks and other monetary institutions here', loss.banks),
    );
    if (loss.abroad && loss.othersHere) {
      steps.push(
        step('Of which, owed abroad', loss.abroad),
        step('Of which, owed to other lenders here', loss.othersHere),
      );
    } else {
      steps.push(step('Of which, owed to remaining lenders here and abroad', loss.others));
    }
  }
  return steps;
}
