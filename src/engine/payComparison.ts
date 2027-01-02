import { WORLD, factKey, factOf, type Country } from '../contract';
import type { PackedRecord } from './files';
import { TAXONOMY } from './taxonomy';

const percent = (n: number) => (100 * n).toFixed(2) + '%';
const years = (values: number[]) => [...new Set(values)].sort((a, b) => a - b).join(', ');

/** Compare the source inputs before fitting the jobs table or allocating
 * earnings. Product taxes never become employee compensation. */
export function payComparison(
  country: Country,
  records: Readonly<Record<string, PackedRecord>>,
): string | undefined {
  const income = factOf(country, 'labour_share');
  if (!income || country.iso3 === WORLD) {
    return undefined;
  }
  let compensation = 0;
  let gross = 0;
  let borrowed = 0;
  let wider = 0;
  const weights: number[] = [];
  const observed: number[] = [];
  for (const { id } of TAXONOMY.sectors) {
    const pay = factOf(country, 'sector_pay_share', id);
    const added = factOf(country, 'sector_value_added', id);
    if (!pay || !added) {
      return undefined;
    }
    const weight = Math.max(0, added.value);
    compensation += weight * pay.value;
    gross += weight;
    weights.push(added.year);
    const method = records[factKey('sector_pay_share', id)]?.method;
    if (method === 'm_fill_median') {
      borrowed++;
    } else {
      observed.push(pay.year);
    }
    if (method === 'm_kind_pay_group') {
      wider++;
    }
  }
  if (!(gross > 0 && compensation > income.value)) {
    return undefined;
  }
  return [
    'Employee compensation alone comes to ' +
      percent(compensation) +
      ' of GDP, above the ' +
      percent(income.value) +
      ' for all labour income in ' +
      income.year +
      ' by ' +
      (100 * (compensation - income.value)).toFixed(2) +
      ' percentage points.',
    'Each pay ratio is weighted by its industry’s share of GDP at basic prices in ' +
      years(weights) +
      '. Using gross value added for both gives ' +
      percent(compensation / gross) +
      ' for employees and ' +
      percent(income.value / gross) +
      ' for all workers.',
    observed.length > 0 ? 'The pay figures are from ' + years(observed) + '.' : '',
    wider > 0 ? String(wider) + ' ratios cover wider groups of industries.' : '',
    borrowed > 0
      ? (borrowed === TAXONOMY.sectors.length ? 'All ' : '') +
        String(borrowed) +
        ' ratios are estimates from similar economies.'
      : '',
    'The inputs disagree. The model does not assign negative earnings to people who work for themselves.',
  ]
    .filter(Boolean)
    .join(' ');
}
