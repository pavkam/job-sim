// The three BEA workbooks have different populations and units of analysis.
// A reviewed layout identifies the all-industries cells on each year's sheet.
// Suppressed, zero, negative and unallocated amounts have distinct meanings.
import { readXlsx } from '../data/lib/office.mjs';
import { localFile } from '../data/lib/releases.mjs';
import releases from './releases.json' with { type: 'json' };

const measures = {
  inward: 'US inward position at historical cost by ultimate owner',
  income: 'US inward income without current-cost adjustment by ultimate owner',
  outward: 'US outward income without current-cost adjustment by host',
};
const sum = values => values.reduce((a, b) => a + b, 0);

export function amount(cell) {
  if (typeof cell === 'number' && Number.isFinite(cell)) {
    return cell;
  }
  const s = String(cell ?? '').trim();
  if (/^\(?D\)?$/i.test(s)) {
    return null;
  }
  if (!/^-?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(s)) {
    throw new Error('Unrecognised BEA observation ' + s);
  }
  return Number(s.replaceAll(',', ''));
}

export function reconcile(kind, year, rows) {
  if (!Object.hasOwn(measures, kind) || !Number.isInteger(year) || year < 2020 || year > 2025) {
    throw new Error('Wrong BEA measure or year');
  }
  const totals = new Map();
  for (const row of rows) {
    if (row.year !== year || row.kind !== kind || row.unit !== 'million USD') {
      throw new Error('Mixed year, units or measure');
    }
    if (row.industry !== 'all') {
      continue;
    }
    if (!/^(?:[A-Z]{3}|world|unallocated)$/.test(row.country) || totals.has(row.country)) {
      throw new Error('Unknown or duplicate country total ' + row.country);
    }
    totals.set(row.country, amount(row.value));
  }
  const total = totals.get('world');
  totals.delete('world');
  if (total === undefined || total === null || !totals.size) {
    throw new Error('Missing world or country totals');
  }
  const suppressed = [...totals].filter(([, n]) => n === null).map(([k]) => k);
  const observed = [...totals].filter(([, n]) => n !== null);
  const gap = total - sum(observed.map(([, n]) => n));
  // Each published integer may have been rounded by up to half a million.
  const tolerance = (observed.length + 1) / 2;
  if (!suppressed.length && Math.abs(gap) > tolerance) {
    throw new Error('Country totals disagree with the published margin for ' + year);
  }
  return {
    kind,
    year,
    measure: measures[kind],
    total,
    values: Object.fromEntries(observed),
    suppressed,
    gap,
    reconciled: !suppressed.length,
    losses: observed.filter(([, v]) => v < 0).map(([k]) => k),
  };
}

export function compareUs(position, validation) {
  if (position.kind !== 'inward') {
    throw new Error('Only the inward position can check ownership');
  }
  const target = validation.filter(row => row.iso3 === 'USA' && row.year === position.year);
  if (!target.length || position.values.USA === undefined || position.values.USA < 0) {
    throw new Error('Missing matching US year or domestic round-tripping amount');
  }
  const amounts = Object.entries(position.values).filter(
    ([k]) => k !== 'USA' && k !== 'unallocated',
  );
  const abroad = position.total - position.values.USA;
  const hidden = abroad - sum(amounts.map(([, v]) => v));
  const positive = amounts.filter(([, v]) => v > 0);
  const total = sum(positive.map(([, v]) => v)) + Math.max(0, hidden);
  if (!(total > 0 && abroad > 0) || hidden < -(amounts.length + 2) / 2) {
    throw new Error('No consistent foreign position to compare');
  }
  const shares = new Map(
    positive.filter(([, v]) => v / total >= 0.001).map(([k, v]) => [k, v / total]),
  );
  shares.set('other', 1 - sum([...shares.values()]));
  const weight = sum(target.map(r => r.value));
  if (Math.abs(1 - weight) > 0.001) {
    throw new Error('US validation shares do not add up');
  }
  const reference = new Map(target.map(r => [r.category, r.value / weight]));
  const owners = new Set([...reference.keys(), ...shares.keys()]);
  const distances = Array.from(owners, k =>
    Math.abs((reference.get(k) ?? 0) - (shares.get(k) ?? 0)),
  );
  return {
    year: position.year,
    hosts: new Set(validation.map(row => row.iso3)).size,
    roundTripping: position.values.USA,
    abroad,
    unallocated: hidden,
    excludedNegative: position.losses,
    shares: Object.fromEntries(shares),
    totalVariation: sum(distances) / 2,
  };
}

// A layout must be checked against the actual workbook. Each of the six year entries
// identifies a sheet and cells by one-based [row, column]. All labels are matched before reading a value.
export function readInvestment(key) {
  const path = localFile(key);
  const entry = releases[key];
  if (
    !entry.revision ||
    !entry.layout ||
    !Object.hasOwn(measures, key) ||
    (key === 'outward' && !entry.correction)
  ) {
    throw new Error(
      'Need reviewed revision, correction and all-industry cell locations for ' + key,
    );
  }
  const sheets = new Map();
  const used = new Set();
  return Array.from({ length: 6 }, (_, n) => {
    const year = 2020 + n;
    const layout = entry.layout[year];
    if (!layout || !/^xl\/worksheets\/sheet\d+\.xml$/.test(layout.sheet)) {
      throw new Error('Missing BEA worksheet for ' + year);
    }
    if (!sheets.has(layout.sheet)) {
      sheets.set(layout.sheet, readXlsx(path, layout.sheet));
    }
    const sheet = sheets.get(layout.sheet);
    const get = ([r, c]) => sheet[r - 1]?.[c - 1]?.trim();
    const matches = ({ cell, label }) => Boolean(label) && get(cell) === label;
    if (
      get(layout.year) !== String(year) ||
      ![layout.title, layout.industry, layout.unit].every(matches) ||
      !/^all industries$/i.test(layout.industry.label) ||
      !/million.*dollars/i.test(layout.unit.label)
    ) {
      throw new Error('Unexpected BEA heading for ' + key + ' ' + year);
    }
    return reconcile(
      key,
      year,
      layout.countries.map(row => {
        const id = layout.sheet + '|' + row.value.join('|');
        if (!matches(row) || used.has(id)) {
          throw new Error('Unrecognised label or repeated observation for ' + row.country);
        }
        used.add(id);
        return {
          year,
          kind: key,
          country: row.country,
          unit: 'million USD',
          industry: 'all',
          value: get(row.value),
        };
      }),
    );
  });
}
