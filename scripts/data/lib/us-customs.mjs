// Archived USAFacts table, from Census, August 2026 and the whole of 2025. All values are fractions.
const other = {
  Eswatini: 'SWZ',
  Brunei: 'BRN',
  Micronesia: 'FSM',
  Czechia: 'CZE',
  'Cabo Verde': 'CPV',
  Russia: 'RUS',
  'The Bahamas': 'BHS',
  Burma: 'MMR',
  'South Korea': 'KOR',
  Laos: 'LAO',
  "Cote d'Ivoire": 'CIV',
  'Holy See': 'VAT',
  'Sao Tome and Principe': 'STP',
};
export const customsMethod = {
  method_id: 'm_customs_usa',
  title: 'US customs rates in August 2026',
  explanation:
    'USAFacts reports duties as a share of the value of goods imported from each partner. The base includes goods that entered duty free. Dividing by the value of goods subject to duty alone would give a different rate.\n\nThe rate covers August 2026. The comparison covers all of 2025. A blank cell means the figure is missing. A reported zero remains zero.',
  formula:
    'Rate = duties in August 2026 / value of all goods imported from the partner in August 2026',
  inputs: '',
};
function fraction(raw) {
  if (raw === '' || raw === null || raw === undefined) {
    return undefined;
  }
  if (!/^\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(String(raw)) || Number(raw) > 1) {
    throw new Error('Invalid customs share ' + raw);
  }
  return Number(raw);
}
export function customsRows(page, countries) {
  const source = page.replaceAll('\\"', '"');
  const title = '(August 2026 and 2025)';
  const match = source.match(
    /"metadata":\["Country","Recent month","2025"\]\}\},"data":\{"regions":(\[[^\]]+\])/,
  );
  if (!source.includes(title) || !match) {
    throw new Error('Expected the USAFacts August 2026 customs table');
  }
  const names = new Map([...countries.map(c => [c.name, c.iso3]), ...Object.entries(other)]);
  const covered = new Map();
  for (const r of JSON.parse(match[1])) {
    const now = fraction(r['Recent month']),
      last = fraction(r['2025']);
    if (now === undefined) {
      continue;
    }
    const code = names.get(r.Country);
    if (!code || covered.has(code) || code === 'USA' || code === 'WLD') {
      throw new Error('Missing or duplicated US trade partner ' + r.Country);
    }
    covered.set(code, { now, last });
  }
  return covered;
}
export function customsFact(category, { now, last }) {
  const value = now > 0 && now < 0.00001 ? +now.toPrecision(5) : +now.toFixed(5);
  const before =
    last === undefined
      ? 'No figure for 2025.'
      : 'The whole of 2025: ' + (last * 100).toFixed(1) + '%.';
  return {
    iso3: 'USA',
    indicator: 'customs_rate_paid',
    category,
    value,
    unit: 'share',
    year: '2026',
    source_id: 'usafacts_customs',
    locator: 'Table by country, August 2026',
    quality: 'measured',
    method_id: 'm_customs_usa',
    note: 'August 2026. ' + before + ' These rates change fast.',
  };
}
