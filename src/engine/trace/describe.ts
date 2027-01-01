/** Collapse the recorded arithmetic at the names of the equations. No source text, JS objects or
 * executable expressions are sent to the page. Numeric tokens are indexes into the row's terms. */
import {
  GROUP_IDS,
  GROUP_NAMES,
  nodeIndex,
  type Calculation,
  type CalculationStep,
  type CalculationTerm,
  type Explanation,
  type Run,
  type Series,
  type SimulatedFigure,
  type Unit,
} from '../../contract';
import { salesOf } from '../model/tiers';
import { Note, numberOf, type Value } from './runtime';
import { STEPS, type StepId } from './steps';

type Tokens = (string | number)[];
const symbol = {
  add: ' + ',
  subtract: ' − ',
  multiply: ' × ',
  divide: ' ÷ ',
  power: ' ^ ',
  remainder: ' mod ',
} as const;

const amount = (name: string, value: Value, unit: Unit): CalculationTerm => ({
  name,
  value: numberOf(value),
  unit,
});

function definition(name: StepId, value: Value): CalculationTerm {
  const [title, unit] = STEPS[name];
  const operand = value instanceof Note && value.operation === 'equation' ? value.terms[0] : value;
  const fact = operand instanceof Note && operand.operation === 'fact' ? operand.key : undefined;
  return { ...amount(title, value, unit), ...(fact && { fact }) };
}

export function rowOf(step: Note): CalculationStep | undefined {
  if (!step.name) {
    return undefined;
  }
  const terms: CalculationTerm[] = [];
  const text = (value: Value, depth = 0): Tokens | undefined => {
    if (!(value instanceof Note)) {
      return Number.isFinite(value) ? [String(value)] : undefined;
    }
    if (value.name) {
      terms.push(definition(value.name, value));
      return [terms.length - 1];
    }
    if (depth > 8 || value.operation === 'fact') {
      return undefined;
    }
    const parts: Tokens[] = [];
    for (const arg of value.terms) {
      // A printed limit must use the same scale as the components on the other side.
      if (
        (value.operation === 'Math.min' || value.operation === 'Math.max') &&
        typeof arg === 'number' &&
        (arg === 0 || arg === 1) &&
        (step.name === 'worry' ||
          step.name === 'gini' ||
          step.name === 'mortgageDefaults' ||
          step.name === 'badLoans')
      ) {
        terms.push(amount(arg === 1 ? 'Upper limit' : 'Lower limit', arg, STEPS[step.name][1]));
        parts.push([terms.length - 1]);
        continue;
      }
      const printed = text(arg, depth + 1);
      if (!printed) {
        return undefined;
      }
      parts.push(printed);
    }
    const op = value.operation;
    if (op === 'negate') {
      return ['−', ...parts[0]!];
    }
    if (op in symbol) {
      const operation = [...parts[0]!, symbol[op as keyof typeof symbol], ...parts[1]!];
      return depth ? ['(', ...operation, ')'] : operation;
    }
    if (op === 'Math.round') {
      return ['round(', ...parts[0]!, ')'];
    }
    if (op === 'Math.floor' || op === 'Math.ceil') {
      return [op === 'Math.floor' ? 'round down(' : 'round up(', ...parts[0]!, ')'];
    }
    if (op === 'Math.exp') {
      return ['exp(', ...parts[0]!, ')'];
    }
    if (op === 'Math.min' || op === 'Math.max') {
      return [
        op === 'Math.min' ? 'min(' : 'max(',
        ...parts.flatMap((part, k) => (k ? [', ', ...part] : part)),
        ')',
      ];
    }
    return undefined;
  };
  const formula = text(step.terms[0]!);
  const [, , rule] = STEPS[step.name] as readonly [string, Unit, string?];
  return formula && terms.length > 0
    ? { ...definition(step.name, step), formula, terms, ...(rule && { rule }) }
    : undefined;
}

function sumOf(
  name: string,
  terms: readonly CalculationTerm[],
  unit: Unit,
  rule: string,
): CalculationStep {
  const value = terms.reduce((sum, term) => sum + term.value, 0);
  return {
    name,
    terms,
    unit,
    value,
    rule,
    formula: terms.flatMap((_, i) => (i ? [' + ', i] : [i])),
  };
}
function ratio(
  name: string,
  rule: string,
  top: CalculationTerm,
  bottom: CalculationTerm,
  unit: Unit,
): CalculationStep {
  return {
    name,
    rule,
    unit,
    terms: [top, bottom],
    value: top.value / bottom.value,
    formula: [0, ' ÷ ', 1],
  };
}

/** For the additive accounts, each change is an actual book entry. Never infer a cause by subtracting
 * the starting value from the clicked number. The direct equations take precedence for ratios and wages. */
function account(
  series: Series,
  month: number,
  title: string,
  unit: Unit,
  rule: string,
): CalculationStep {
  const changes = series.causes.flatMap(cause => {
    const value = numberOf(cause.values[month]!);
    return value !== 0 ? [amount(value > 0 ? cause.up : cause.down, value, unit)] : [];
  });
  const start = amount('At the start', series.baseline, unit);
  if (changes.length <= 4) {
    return sumOf(title, [start, ...changes], unit, rule);
  }
  const added = changes.reduce((sum, one) => sum + Math.max(0, one.value), 0);
  const taken = changes.reduce((sum, one) => sum - Math.min(0, one.value), 0);
  return {
    name: title,
    rule,
    unit,
    value: start.value + added - taken,
    terms: [start, amount('Increases', added, unit), amount('Reductions', taken, unit)],
    formula: [0, ' + ', 1, ' − ', 2],
  };
}

const close = (x: number, y: number) =>
  Number.isFinite(x) &&
  Number.isFinite(y) &&
  Math.abs(x - y) <= 1e-10 * Math.max(1, Math.abs(x), Math.abs(y));

export function readValue(run: Run, figure: SimulatedFigure, month: number): Value | undefined {
  switch (figure.of) {
    case 'metric':
      return run.metrics[figure.id].values[month];
    case 'pay':
      return run.groups[figure.id].pay[month];
    case 'earn':
      return run.earn?.[figure.id]?.values[month];
    case 'money':
      return figure.id === 'priceLevel' || figure.id === 'policyRate'
        ? run.money?.[figure.id]?.values[month]
        : run.money?.kinds?.[figure.id]?.values[month];
    case 'people':
      return run.people[nodeIndex(figure.id)]?.[month];
    case 'sectorSales':
    case 'sectorPeople': {
      const row = run.sectors.find(one => one.id === figure.id);
      return (figure.of === 'sectorSales' ? row?.sales : row?.people)?.[month];
    }
    case 'cheapPlaces':
    case 'dearPlaces':
      return run.sectors.find(one => one.id === figure.id)?.tiers?.[
        figure.of === 'cheapPlaces' ? 'basic' : 'higher'
      ].values[month];
    case 'occupation':
      return run.occupations.find(one => one.id === figure.id)?.people[month];
    case 'gap': {
      const poorest = numberOf(run.fifths[0]![month]!);
      return poorest > 0 ? numberOf(run.fifths[4]![month]!) / poorest : undefined;
    }
    default:
      return undefined;
  }
}

export function describe(
  run: Run,
  figure: SimulatedFigure,
  month: number,
  shown: Explanation,
  named: ReadonlyMap<StepId, Note>,
  world = false,
): Calculation | undefined {
  const actual = readValue(run, figure, month);
  if (
    shown.value === undefined ||
    !shown.unit ||
    actual === undefined ||
    !close(numberOf(actual), shown.value)
  ) {
    return undefined;
  }
  const title = shown.title;
  const unit = shown.unit;
  const steps: CalculationStep[] = [];
  if (figure.of === 'money' && figure.id === 'priceLevel' && month === 0) {
    return {
      month,
      steps: [
        {
          name: title,
          unit,
          value: 1,
          terms: [amount('Starting basket', 1, 'ratio')],
          formula: [0],
        },
      ],
      note: 'Prices start at 100. A basket bought at its starting price costs exactly one times that price.',
    };
  }
  let example: CalculationStep | undefined;
  let note =
    'Each change is measured from the start. Increases and reductions are shown separately below.';
  const include = (...ids: StepId[]) => {
    for (const id of ids) {
      const found = named.get(id);
      const step = found && rowOf(found);
      if (step) {
        steps.push(step);
      }
    }
  };
  const accounts = (id: keyof Run['metrics'], name: string, unit: Unit, rule: string) =>
    account(run.metrics[id], month, name, unit, rule);
  const stateDebt = () => {
    if (month) {
      include('newDebt');
      const parts: StepId[] = [
        'balances',
        'pricesDebt',
        'inflationDebt',
        'foreignDebt',
        'bankDebt',
      ];
      steps.push(
        parts.every(id => named.has(id))
          ? sumOf(
              STEPS.debt[0],
              [
                definition('startingDebt', run.metrics.debtOwed.baseline),
                ...parts.map(id => definition(id, named.get(id)!)),
              ],
              'usd',
              'C12',
            )
          : accounts('debtOwed', 'Debt owed', 'usd', 'C12'),
      );
    } else {
      include('startingDebt');
      if (!steps.length) {
        steps.push(accounts('debtOwed', 'Debt owed', 'usd', 'C12'));
      }
    }
  };
  if (figure.of === 'metric') {
    switch (figure.id) {
      case 'unrestChance':
        include('unrest');
        note =
          'Job losses and inequality change the odds of unrest. The exponential converts the change in log odds back to a factor.';
        break;
      case 'badLoans':
      case 'mortgageDefaults':
      case 'worry':
      case 'resentment':
      case 'gini':
        include(figure.id);
        note = 'The calculation keeps the answer within the limits of the scale.';
        break;
      case 'bankLosses':
        include('lostOnLoans');
        steps.push(accounts(figure.id, title, unit, 'C9'));
        note = 'Only the part of a failed loan that cannot be recovered costs the bank money.';
        break;
      case 'averagePay': {
        note =
          'The wage share converts the full cost of work to the pay people see before tax. A change in prices affects what that pay buys.';
        if (month === 0) {
          include(
            'lookingAtStart',
            'initialWorkers',
            'initialIncome',
            'initialWagePart',
            'startingPay',
          );
          note =
            'The starting pay comes from the country’s records. We divide it by labour income per worker to find the wage share used in later months. People are counted in whole numbers.';
        } else {
          include('payPerWorker', 'quotedPay', 'pricesPay');
          const quote = named.get('quotedPay');
          const prices = named.get('pricesPay');
          if (quote && prices) {
            steps.push(
              sumOf(
                STEPS.realPay[0],
                [definition('quotedPay', quote), definition('pricesPay', prices)],
                unit,
                'W1b',
              ),
            );
          }
        }
        break;
      }
      case 'taxOnPay': {
        const sample = named.get('perWorkerTax');
        example = sample && rowOf(sample);
        note = example
          ? 'Each group pays according to its earnings and the tax brackets. We apply the share collected in this country to income tax and contributions separately.'
          : 'The starting tax receipts and the changes in jobs and pay determine the tax collected.';
        include('payTax', 'payTaxFallback');
        const pay = named.get('taxMove');
        const changes = named.get('extraTax');
        steps.push(
          pay && changes
            ? sumOf(
                STEPS.taxTotal[0],
                [
                  definition('startingTax', run.metrics.taxOnPay.baseline),
                  definition('taxMove', pay),
                  definition('extraTax', changes),
                ],
                unit,
                'C10',
              )
            : accounts('taxOnPay', title, unit, 'C10'),
        );
        break;
      }
      case 'debtOwed':
      case 'publicDebt': {
        note =
          'A year’s change in the budget balance adds to or reduces borrowing one month at a time. Debt is compared with GDP for the same month.';
        stateDebt();
        if (figure.id === 'publicDebt') {
          if (named.has('debtShare')) {
            include('debtShare');
          } else {
            steps.push(
              ratio(
                title,
                'C12b',
                amount('Debt owed', run.metrics.debtOwed.values[month]!, 'usd'),
                amount('GDP at an annual rate', run.metrics.gdp.values[month]!, 'usd_per_year'),
                unit,
              ),
            );
          }
        }
        break;
      }
      case 'employed': {
        const rows = GROUP_IDS.map((id, g) =>
          amount(GROUP_NAMES[id], run.people[g]![month]!, 'people'),
        );
        steps.push(sumOf(title, rows, 'people', 'C3'));
        note = 'The groups count each person at work once.';
        break;
      }
      case 'unemploymentRate': {
        note = 'The labour force includes people working and people looking for work.';
        const looking = sumOf(
          'Looking for work',
          [
            amount('With support', run.people[nodeIndex('benefits')]![month]!, 'people'),
            amount('Without support', run.people[nodeIndex('noIncome')]![month]!, 'people'),
          ],
          'people',
          'C4',
        );
        const active = sumOf(
          'Labour force',
          [looking, amount('People at work', run.metrics.employed.values[month]!, 'people')],
          'people',
          'C4',
        );
        steps.push(looking, active, ratio(title, world ? 'G5' : 'C4', looking, active, unit));
        break;
      }
      default:
        break;
    }
    if (!steps.length || !close(steps.at(-1)!.value, shown.value)) {
      steps.length = 0;
      const rule =
        figure.id === 'gdp'
          ? 'C8'
          : figure.id === 'budgetBalance'
            ? 'C11'
            : figure.id === 'taxRevenue'
              ? 'C10'
              : 'C9';
      steps.push(accounts(figure.id, title, unit, rule));
      note = 'The starting amount and changes in the accounts add up to this figure.';
    }
  } else if (figure.of === 'earn') {
    if (figure.id === 'belowPovertyLine') {
      include('poverty');
      note =
        'The starting survey gives the share below the line. The model adds the change among people living on pay.';
    } else {
      const middle = figure.id === 'medianPay';
      include(middle ? 'publishedMiddle' : 'publishedHigh');
      if (month) {
        include(middle ? 'middle' : 'high');
      }
      note = middle
        ? 'Half of the people at work earn less and half earn more. The starting figure follows the survey. Its change follows the middle of the simulated wages.'
        : 'The highest paid 10% earn more. The starting cutoff follows the survey and moves with the simulated cutoff.';
    }
  } else if (figure.of === 'money') {
    if (figure.id === 'priceLevel') {
      include('monthFactor', 'beforeRent', 'priceLevel', 'priceWithTax');
      note =
        'The annual rate becomes a one-month factor. Rents and any change in sales tax then enter the price people pay. The index starts at 100.';
    } else if (figure.id === 'policyRate') {
      include('interest');
      note = 'The lower limit applies after the bank responds to prices and employment.';
      if (!steps.length && run.money?.policyRate) {
        steps.push(account(run.money.policyRate, month, title, unit, 'C9'));
        note =
          month === 0
            ? 'The starting interest rate is the rate in force before the shock.'
            : 'The bank’s rate includes the changes since the start.';
      }
    } else {
      const series = run.money?.kinds?.[figure.id];
      if (series) {
        steps.push(account(series, month, title, unit, 'C9'));
      }
    }
  } else if (figure.of === 'pay' && actual instanceof Note) {
    const own = rowOf(actual);
    if (own) {
      steps.push(own);
      note = 'Pay in this kind of work is adjusted for what it can buy.';
    }
  } else if (
    figure.of === 'sectorSales' ||
    figure.of === 'cheapPlaces' ||
    figure.of === 'dearPlaces'
  ) {
    const row = run.sectors.find(one => one.id === figure.id);
    const all = figure.of === 'sectorSales';
    const series = all
      ? salesOf(run, figure.id)
      : row?.tiers?.[figure.of === 'cheapPlaces' ? 'basic' : 'higher'];
    if (series) {
      steps.push(account(series, month, title, unit, all ? 'C17' : 'C19'));
      note = all
        ? 'Changes in orders and how much the businesses could deliver determine their sales.'
        : 'Purchases can move between cheaper and dearer places. Adding the two gives all sales in this business.';
    }
  } else if (
    (figure.of === 'occupation' || figure.of === 'sectorPeople') &&
    actual instanceof Note
  ) {
    const inner = actual.terms[0];
    const exact = inner instanceof Note && inner.terms[0];
    if (exact instanceof Note && exact.name === 'allocated') {
      const row = rowOf(exact);
      if (row) {
        steps.push(row);
      }
    }
    const row = rowOf(actual);
    if (row) {
      steps.push(row);
      note =
        actual.name === 'sameJobs'
          ? 'The number at work in this group and the shares within it stayed the same.'
          : actual.name === 'detail'
            ? 'The share is a fraction of a wider occupation. Some jobs in that occupation may have no further breakdown.'
            : 'Jobs are shared in whole people. Rounding across the group keeps the total unchanged.';
    }
  } else if (figure.of === 'gap') {
    steps.push(
      ratio(
        title,
        'C14',
        amount('Share of the richest fifth', run.fifths[4]![month]!, 'share'),
        amount('Share of the poorest fifth', run.fifths[0]![month]!, 'share'),
        unit,
      ),
    );
    note = 'Both shares refer to the same month and the same total income.';
  } else if (figure.of === 'people' && !month) {
    steps.push({
      name: title,
      unit,
      value: numberOf(actual),
      terms: [amount('People at the start', actual, unit)],
      formula: [0],
      rule: 'C1',
    });
    note = 'Each person starts in one group. Later months count the people who arrive and leave.';
  } else if (figure.of === 'people') {
    const movement = (direction: 'from' | 'to') =>
      run.flows
        .filter(flow => flow[direction] === nodeIndex(figure.id))
        .reduce((sum, flow) => sum + numberOf(flow.people[month]!), 0);
    const before = amount('Last month', run.people[nodeIndex(figure.id)]![month - 1]!, 'people');
    const incoming = amount('Arrivals', movement('to'), 'people');
    const outgoing = amount('Departures', movement('from'), 'people');
    steps.push({
      name: title,
      unit,
      value: before.value + incoming.value - outgoing.value,
      rule: 'C2',
      terms: [before, incoming, outgoing],
      formula: [0, ' + ', 1, ' − ', 2],
    });
    note = 'A move adds one person here and takes one away from the place they left.';
  }
  if (!steps.length || !close(steps.at(-1)!.value, shown.value)) {
    return undefined;
  }
  return { month, steps, note, ...(world && { world }), ...(example && { example }) };
}
