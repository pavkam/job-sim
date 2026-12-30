/**
 * Writes countries of model/ from the tables in data/. Usage: node scripts/world/convert.mjs BRA USA DEU
 * It writes the kit's names, all sources, methods and notes, and for each country its details, links and large tables. A country's own
 * file is for people: it is written only where there is none yet, and then lacks its currency, so that it doesn't compile until
 * someone has read it.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import prettier from 'prettier';
import { createServer } from 'vite';

const FILES = {
  BRA: 'brazil',
  USA: 'usa',
  DEU: 'germany',
  SAU: 'saudiArabia',
  ECU: 'ecuador',
  IND: 'india',
};
const wanted = process.argv.slice(2);
const server = await createServer({
  server: { middlewareMode: true, watch: null },
  logLevel: 'error',
  appType: 'custom',
});
const { parseCsv } = await server.ssrLoadModule('/src/engine/csv.ts');
const { INDICATORS } = await server.ssrLoadModule('/src/contract/indicators.ts');
const { SECTIONS, FIRST } = await server.ssrLoadModule('/model/bridge.ts');
await server.close();
const ind = Object.fromEntries(INDICATORS.map(one => [one.id, one]));
const read = folder =>
  readdirSync(`data/${folder}`)
    .filter(f => f.endsWith('.csv'))
    .flatMap(f => parseCsv(readFileSync(`data/${folder}/${f}`, 'utf8')));
const rows = read('facts');
/** What publishers say about how far off their numbers may be, by fact. */
const errors = Object.fromEntries(
  read('errors').map(one => [[one.iso3, one.indicator, one.category].join('~'), one]),
);
const places = Object.fromEntries(
  parseCsv(readFileSync('data/taxonomy/countries.csv', 'utf8')).map(one => [one.iso3, one]),
);
const byId = (list, id) => Object.fromEntries(list.map(one => [one[id], one]));
const sources = byId(read('sources'), 'source_id');
const methods = byId(read('methods'), 'method_id');
const config = { ...(await prettier.resolveConfig('model/x.ts')), parser: 'typescript' };
const save = async (path, text) => {
  mkdirSync(path.slice(0, path.lastIndexOf('/')), { recursive: true });
  writeFileSync(path, await prettier.format(text, config));
};
const q = text => JSON.stringify(text);
const key = name => (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(name) ? name : q(name));

// Names of sources and methods, plain where they are used most.
const PLAIN = {
  wb_wdi_2: 'worldBank',
  imf_weo: 'imfOutlook',
  ours_fill: 'ourFill',
  eurostat_figaro: 'figaro',
  oecd_nasu: 'oecdSupplyUse',
  ilostat_modelled_2026nov: 'iloModel',
  ilostat_lfs_isco2: 'workSurveys',
  wb_pip: 'incomeSurveys',
  imf_gfs_cofog: 'imfStateBooks',
  imf_imts: 'imfTrade',
  wb_wdi_infant: 'worldBankBirths',
  imf_bop: 'imfPayments',
  wb_wdi_trade: 'worldBankTrade',
  imf_pip: 'imfHoldings',
  us_tic_mfh: 'usTreasury',
  bis_cbpol: 'policyRates',
  cb_target_bra: 'bankOfBrazilPage',
  cb_target_emu: 'ecbPage',
  cb_target_usa: 'federalReservePage',
  oecd_rs_global: 'oecdTaxes',
  bra_lei_7998: 'brazilLaw7998',
  bra_lei_8036: 'brazilLaw8036',
};
const camel = id => {
  const name = id
    .replace(/^m_/, '')
    .replace(/[^a-zA-Z0-9]+(.)?/g, (_, next) => (next ?? '').toUpperCase());
  return ['default', 'package', 'import'].includes(name) || /^[0-9]/.test(name) ? `_${name}` : name;
};
const unique = (ids, plain = {}) => {
  const taken = new Set();
  return Object.fromEntries(
    ids.map(id => {
      let name = plain[id] ?? camel(id);
      while (taken.has(name)) {
        name += '2';
      }
      taken.add(name);
      return [id, name];
    }),
  );
};
const sourceName = unique(Object.keys(sources), PLAIN);
const methodName = unique(Object.keys(methods));

// The names of each axis, in the order of the taxonomy where it has one.
const AXIS = {
  group: 'Group',
  occupation: 'Occupation',
  isco08: 'IscoGroup',
  isic4: 'IsicSection',
  sector: 'Industry',
  age: 'Age',
  band: 'Tenth',
  tax: 'Tax',
  spending: 'Spending',
  buyer: 'Buyer',
  income: 'IncomeKind',
  country: 'Code',
  religion: 'Belief',
  currency: 'CurrencyCode',
  asset: 'Asset',
  cohort: 'Cohort',
  holder: 'Holder',
  claim: 'Claim',
  good: 'Good',
  fifth: 'Fifth',
  home_tenure: 'HomeTenure',
  rent_rule: 'RentRule',
  forecast: 'ForecastYear',
  step: 'TaxStep',
};
const order = ['groups', 'occupations', 'sectors', 'spending_kinds'].flatMap(f =>
  parseCsv(readFileSync(`data/taxonomy/${f}.csv`, 'utf8')).map(one => Object.values(one)[0]),
);
const axes = {};
for (const row of rows) {
  const by = ind[row.indicator]?.by;
  if (by && row.category) {
    by.split('|').forEach(
      (axis, k) => AXIS[axis] && (axes[axis] ??= new Set()).add(row.category.split('|')[k]),
    );
  }
  if (row.iso3 !== 'WLD') {
    (axes.country ??= new Set()).add(row.iso3);
  }
}
axes.country.delete('other');
const sorted = axis => {
  const names = [...axes[axis]];
  const at = name => (order.includes(name) ? order.indexOf(name) : 1e6);
  return axis === 'country' || axis === 'isic4' || axis === 'isco08' || axis === 'forecast'
    ? names.sort()
    : axis === 'band' || axis === 'step'
      ? names.sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)))
      : names.sort((a, b) => at(a) - at(b));
};
const constOf = name =>
  name
    .replace(/([a-z])([A-Z])/g, '$1_$2')
    .toUpperCase()
    .replace(/Y$/, 'IE')
    .replace(/X$/, 'XE') + 'S';
await save(
  'model/kit/names.ts',
  `/** The names of the world. Written by scripts/world/convert.mjs until the tables are gone. */
${Object.entries(AXIS)
  .filter(([axis]) => axes[axis])
  .map(
    ([axis, name]) =>
      `export const ${constOf(name)} = [${sorted(axis).map(q).join(', ')}] as const;\nexport type ${name} = (typeof ${constOf(name)})[number];`,
  )
  .join('\n')}
export type AnyName = ${Object.entries(AXIS)
    .filter(([axis]) => axes[axis])
    .map(([, name]) => name)
    .join(' | ')};
/** A table has a cell for every name of its axis. */
export type By<K extends string, V = number> = Readonly<Record<K, V>>;
`,
);
await save(
  'model/sources.ts',
  `/** Every source, once. */
import { source } from './kit/number';

${Object.entries(sources)
  .map(
    ([id, one]) =>
      `export const ${sourceName[id]} = source({ title: ${q(one.title)}, publisher: ${q(one.publisher)}, url: ${q(one.url)}, read: ${q(one.accessed)} });`,
  )
  .join('\n')}
`,
);
await save(
  'model/methods.ts',
  `/** How numbers of ours were made, once each. */
import type { Method } from './kit/number';

${Object.entries(methods)
  .map(
    ([id, one]) =>
      `export const ${methodName[id]}: Method = { title: ${q(one.title)}, explanation: ${q(one.explanation)} };`,
  )
  .join('\n')}
`,
);

const UNIT = {
  share: ['share', 'share'],
  share_of_gdp: ['ofGdp', 'of GDP'],
  people: ['people', 'people'],
  usd_per_year: ['dollarsAYear', 'dollars a year'],
  usd: ['dollars', 'dollars'],
  months: ['months', 'months'],
  years: ['years', 'years'],
  ratio: ['ratio', 'ratio'],
  index: ['index', 'index'],
  per_100k: ['per100k', 'per 100,000'],
  per_million: ['perMillion', 'per million'],
  per_year: ['aYear', 'a year'],
  count: ['count', 'count'],
};
const number = text => (/^\d{5,}$/.test(text) ? text.replace(/\B(?=(\d{3})+$)/g, '_') : text);
const text = (cells, field) => {
  const own = cells.map(cell => cell[field] ?? '');
  if (own.every(one => one === own[0])) {
    return own[0] === '' ? undefined : q(own[0]);
  }
  // What most of them say stands once, as the rest.
  const count = {};
  for (const one of own) {
    count[one] = (count[one] ?? 0) + 1;
  }
  const [rest, times] = Object.entries(count).sort((a, b) => b[1] - a[1])[0];
  const told = cells.filter(cell => times === 1 || (cell[field] ?? '') !== rest);
  const parts = told.map(
    cell => `${key(cell.category.replaceAll('|', '.'))}: ${q(cell[field] ?? '')}`,
  );
  return `{ ${[...parts, ...(times > 1 ? [`rest: ${q(rest)}`] : [])].join(', ')} }`;
};
/** Notes that at least five countries repeat word for word stand once in model/notes.ts, and a written file names them. */
const repeated = {};
for (const { indicator, note, iso3 } of rows) {
  if (note !== '') {
    ((repeated[indicator] ??= {})[note] ??= new Set()).add(iso3);
  }
}
const common = {};
for (const [indicator, notes] of Object.entries(repeated)) {
  Object.keys(notes)
    .filter(note => notes[note].size >= 5)
    .sort()
    .forEach((note, k) => {
      common[`${indicator}~${note}`] = `${camel(indicator)}${k === 0 ? '' : k + 1}`;
    });
}
const noteOf = (cells, used) => {
  const [{ indicator, note }] = cells;
  const shared = common[`${indicator}~${note}`];
  if (shared === undefined || cells.some(cell => cell.note !== note)) {
    return text(cells, 'note');
  }
  used.notes = true;
  return `note.${shared}`;
};
/** The place of a number for a file that people read: the publisher's own code, without what the code already says. */
const SHORTER = [
  [/^World Bank (WDI indicator|API,) /, ''],
  [/^ILOSTAT /, ''],
  [/^WEO ([A-Z_]+):.*$/, '$1'],
  [/;? ?,? ?sex=SEX_T/g, ''],
  [/,? ?;? ?classif1=/g, ', '],
  [/^(LAP_2GDP_NOC_RT_A),.*$/, '$1'],
  [/; ECO_SECTOR_TOTAL; CUR_TYPE_USD; (survey \S+) \(monthly.*$/, ', $1, times 12'],
  [/^PIP pip endpoint, (survey .*?), welfare_type=(\w+); decile1$/, '$1, $2, decile1 to decile10'],
  [/^(.*?), sector (\w+), \d{4}.*this kind is.*$/, '$1, $2, each kind as its share of all taxes'],
  [/^(.*?), sector (\w+), \d{4}.*over IMF WoRLD revenue.*$/, '$1, $2, in the coverage of the IMF'],
  [/^OECD Global Revenue Statistics \((\w+)\)/, '$1'],
  [/^IMF Global Debt Database GDD, (\w+) \(.*?\); times one minus.*$/, '$1, the rest'],
  [/^IMF Global Debt Database GDD, (\w+) \(.*?\)/, '$1'],
  [/^World Bank Global Findex, fin24ba.*$/, 'fin24ba to fin24bd'],
  [/^OECD Wealth Distribution Database, (\w+), MEASURE=(\w+),.*$/, '$1, $2, PL_25 and PL_50'],
  [
    /^World Bank Quarterly Public Sector Debt, .*general government, (\w+)$/,
    'DP.DOD.DECX and DECD, .CR.GG.CD, $1',
  ],
  [
    /^Calculated from World Bank (\S+) .*?IMF WEO (\w+) times (\w+).*$/,
    '$1, over $2 times $3 of the IMF',
  ],
  [/^Calculated from WEO (\w+) .*?minus (\w+) .*?divided by (\w+).*$/, '$1 less $2, over $3'],
  [/^OECD (DF_NRR), .*?month 2.*$/, '$1, single, average wage, second month'],
  [
    /^EMP_2EMP_SEX_OCU_NB_A and EMP_2EMP_SEX_ECO_NB_A; split by cluster medians of (\w+)$/,
    'EMP_2EMP_SEX_OCU_NB_A, split by the medians of $1',
  ],
  [/^(\w+) \((survey \S+), \d+\) for the split;.*$/, '$1, $2'],
];
const shorter = place => SHORTER.reduce((all, [from, to]) => all.replace(from, to), place).trim();
const placeOf = (cells, brief) => {
  if (!brief) {
    return text(cells, 'locator') ?? "''";
  }
  const all = [...new Set(cells.map(cell => shorter(cell.locator)))];
  // Ten tenths or seven taxes from one table: the first says it for all where only its own name differs.
  if (all.length === 1 || /decile1 to decile10$/.test(all[0])) {
    return q(all[0]);
  }
  return all.join(', ').length <= 90 ? q(all.join(', ')) : (text(cells, 'locator') ?? "''");
};
/** The published error of a part, one for each cell that has one. */
const errorOf = own => {
  const found = own.flatMap(cell => {
    const error = errors[[cell.iso3, cell.indicator, cell.category].join('~')];
    return error ? [[cell, error]] : [];
  });
  if (found.length === 0) {
    return '';
  }
  const [[first, { source_id: source, locator }]] = found;
  if (
    found.some(
      ([cell, one]) =>
        cell.category.includes('|') || one.source_id !== source || one.locator !== locator,
    )
  ) {
    throw new Error(
      `${first.iso3} ${first.indicator}: errors from several places, or in a table of two axes, have no form here yet`,
    );
  }
  const said = ({ low, high, covers }) => `{ low: ${low}, high: ${high}, covers: ${covers} }`;
  const all =
    first.category === ''
      ? said(found[0][1])
      : `{ ${found.map(([cell, one]) => `${key(cell.category)}: ${said(one)}`).join(', ')} }`;
  return `.within(${all}, from.${sourceName[source]}.at(${q(locator)}, ${first.year}))`;
};
/** The text of one fact, in as few parts as its origins allow. In `brief`, for a file that people read. */
function fact(cells, used, big, brief = false) {
  const id = cells[0].indicator;
  const { unit, by } = ind[id];
  const origins = {};
  for (const cell of cells) {
    (origins[[cell.quality, cell.source_id, cell.year, cell.method_id].join('~')] ??= []).push(
      cell,
    );
  }
  const parts = Object.values(origins).map(own => {
    const [first] = own;
    const [name, long] = UNIT[unit];
    let value;
    const names = by === '' ? [] : by.split('|');
    if (names.length === 0) {
      value = number(first.value);
    } else if (names.length === 1) {
      value = `{ ${own.map(one => `${key(one.category)}: ${number(one.value)}`).join(', ')} }`;
    } else {
      const at = {};
      for (const one of own) {
        const [row, column] = one.category.split('|');
        (at[row] ??= {})[column] = number(one.value);
      }
      const columns = sorted(names[1]).filter(column =>
        Object.values(at).some(line => column in line),
      );
      const whole = Object.values(at).every(line => columns.every(column => column in line));
      if (whole && big) {
        used.table.add('table');
        used.names.add(constOf(AXIS[names[1]]));
        const all = columns.length === axes[names[1]].size;
        if (!all) {
          used.names.delete(constOf(AXIS[names[1]]));
        }
        value = undefined;
        first.text = `table(${q(long)}, ${all ? constOf(AXIS[names[1]]) : `[${columns.map(q).join(', ')}]`})({ ${Object.entries(
          at,
        )
          .map(([row, line]) => `${key(row)}: [${columns.map(column => line[column]).join(', ')}]`)
          .join(', ')} })`;
      } else {
        value = `{ ${Object.entries(at)
          .map(
            ([row, line]) =>
              `${key(row)}: { ${Object.entries(line)
                .map(([column, one]) => `${key(column)}: ${one}`)
                .join(', ')} }`,
          )
          .join(', ')} }`;
      }
    }
    if (value !== undefined) {
      if (big) {
        used.table.add('list');
      } else {
        used.number.add(name);
      }
      value = big ? `list(${q(long)}, ${value})` : `${name}(${value})`;
    } else {
      value = first.text;
    }
    used.number.add(first.quality);
    if (first.method_id) {
      used.method = true;
    }
    const note = noteOf(own, used);
    const from = `from.${sourceName[first.source_id]}.at(${placeOf(own, brief)}, ${first.year || 0}${note ? `, ${note}` : ''})`;
    const how = first.method_id ? `method.${methodName[first.method_id]}` : undefined;
    if (first.quality === 'estimated') {
      return `estimated(${value}, ${how}, ${from})`;
    }
    return `${first.quality}(${value}, ${from}${how ? `, ${how}` : ''})${errorOf(own)}`;
  });
  if (parts.length > 1) {
    used.number.add('joined');
  }
  return parts.length > 1 ? `joined(${parts.join(', ')})` : parts[0];
}
const begin = () => ({ number: new Set(), table: new Set(), names: new Set(), method: false });
const heads = (used, up) =>
  [
    used.names.size && `import { ${[...used.names].sort().join(', ')} } from '${up}kit/names';`,
    used.number.size && `import { ${[...used.number].sort().join(', ')} } from '${up}kit/number';`,
    used.table.size && `import { ${[...used.table].sort().join(', ')} } from '${up}kit/table';`,
    used.method && `import * as method from '${up}methods';`,
    used.notes && `import * as note from '${up}notes';`,
    used.number.size && `import * as from from '${up}sources';`,
  ]
    .filter(Boolean)
    .join('\n');
const exposure = begin();
const world = {};
for (const row of rows) {
  if (row.iso3 === 'WLD') {
    (world[row.indicator] ??= []).push(row);
  }
}
const machines = [
  ['programs', 'automation_exposure'],
  ['robots', 'robot_exposure'],
]
  .map(([name, id]) => `${name}: ${fact(world[id], exposure, true)},`)
  .join('\n');
await save(
  'model/work/exposure.ts',
  `/** What machines can do of the work of each occupation, 0 to 1. The same in every country. Written by scripts/world/convert.mjs. */\n${heads(exposure, '../')}\n\nexport const exposure = {\n${machines}\n};\n`,
);
const supply = begin();
const worldSupply = fact(world.sector_inputs, supply, true);
await save(
  'model/work/supply.ts',
  `/** What each kind of business buys from the others, for countries that have no table of their own. Written by scripts/world/convert.mjs. */\n${heads(supply, '../')}\n\nexport const worldSupply = ${worldSupply};\n`,
);
await save(
  'model/notes.ts',
  `/** What holds for a fact in many countries. Written by scripts/world/convert.mjs. */\n${Object.entries(
    common,
  )
    .map(([at, name]) => `export const ${name} = ${q(at.slice(at.indexOf('~') + 1))};`)
    .join('\n')}\n`,
);
const LARGE = ['industries', 'jobs', 'baskets'];
/** What a country gets from its region, see model/regions/. */
const LENT = { DEU: ['officesEmpty'] };
const LINKS = [
  ['sellsTo', 'exports_to'],
  ['holdsStateBondsOf', 'holds_state_bonds_in'],
  ['holdsBondsOf', 'holds_bonds_in'],
  ['holdsSharesOf', 'holds_shares_in'],
  ['ownsCompaniesIn', 'owns_companies_in'],
];
/** Facts that stand with the currency, the taxes or the links. */
const ELSEWHERE = [
  'policy_rate',
  'inflation_target',
  'monetary_regime',
  'union_gdp_weight',
  'tax_by_type',
];
const placed = new Set([
  ...Object.values(SECTIONS).flatMap(section => Object.values(section)),
  ...LINKS.map(([, id]) => id),
  ...ELSEWHERE,
]);
for (const iso of wanted) {
  const file = FILES[iso] ?? iso.toLowerCase();
  const own = {};
  for (const row of rows) {
    if (row.iso3 === iso) {
      (own[row.indicator] ??= []).push(row);
    }
  }
  const homeless = Object.keys(own).filter(id => !placed.has(id));
  if (homeless.length > 0) {
    // The test in model/ fails where the engine reads one of them. The others wait for their place.
    console.warn(`${iso}: left out, no place in model/bridge.ts yet: ${homeless.join(', ')}`);
  }
  const body = (section, want, used, big = false, brief = false) =>
    Object.entries(SECTIONS[section])
      .filter(([name, id]) => own[id] && want(name) && !LENT[iso]?.includes(name))
      .map(([name, id]) => `${name}: ${fact(own[id], used, big, brief)},`)
      .join('\n');
  for (const section of LARGE) {
    const used = begin();
    // Only some countries publish what their industries buy from each other. The others name the world's table.
    const borrows = section === 'industries' && !own.sector_inputs;
    const inside = `${body(section, () => true, used, true)}${borrows ? '\nbuysFrom: worldSupply,' : ''}`;
    const type = section[0].toUpperCase() + section.slice(1);
    await save(
      `model/countries/${file}/${section}.ts`,
      `/** Written by scripts/world/convert.mjs. */\n${heads(used, '../../')}\nimport type { ${type} } from '../../kit/sections';\n${borrows ? "import { worldSupply } from '../../work/supply';\n" : ''}\nexport const ${section}: ${type} = {\n${inside}\n};\n`,
    );
  }
  const known = section => Object.values(SECTIONS[section]).some(id => own[id]);
  const small = Object.keys(SECTIONS).filter(section => !LARGE.includes(section) && known(section));
  const isFirst = section => name => (FIRST[section] ?? []).includes(name);
  const used = begin();
  const rest = small
    .map(
      section =>
        `export const ${section} = {\n${body(section, name => !isFirst(section)(name), used)}\n} satisfies Partial<Country['${section}']>;`,
    )
    .join('\n\n');
  await save(
    `model/countries/${file}/details.ts`,
    `/** What stands beside the country: the facts that one looks for less often, in the same sections. */\n${heads(used, '../../')}\nimport type { Country } from '../../kit/country';\n\n${rest}\n`,
  );
  const uD = begin();
  const spending = (own.income_share_by_band ?? []).some(row =>
    row.locator.includes('welfare_type=consumption'),
  );
  const draft = small
    .map(section =>
      FIRST[section]
        ? `${section}: {\n${section === 'households' && spending ? "surveyCounts: 'spending',\n" : ''}${body(section, isFirst(section), uD, false, true)}\n...details.${section},\n},`
        : `${section}: details.${section},`,
    )
    .join('\n\n');
  const taxes = fact(own.tax_by_type, uD, false, true);
  // A country's own file belongs to people: written once, never over what stands there.
  const path = `model/countries/${file}.ts`;
  if (!existsSync(path)) {
    const { name, region, income_level: incomeLevel } = places[iso];
    await save(
      path,
      `import { countryModel } from '../kit/country';
${heads(uD, '../')}
import { normalTaxation } from '../taxation/normal';
import { baskets } from './${file}/baskets';
import * as details from './${file}/details';
import { industries } from './${file}/industries';
import { jobs } from './${file}/jobs';

export const ${file} = countryModel({
name: ${q(name)}, code: '${iso}', region: ${q(region)}, incomeLevel: ${q(incomeLevel)},
currency: undefined,

${draft}

taxation: normalTaxation.adjusted({ brings: ${taxes} }),
industries, jobs, baskets });
`,
    );
  }
  const uL = begin();
  const links = LINKS.filter(([, id]) => own[id])
    .map(([name, id]) => `${name}: ${fact(own[id], uL, true)},`)
    .join('\n');
  const Name = file[0].toUpperCase() + file.slice(1);
  await save(
    `model/links/${file}.ts`,
    `/** Written by scripts/world/convert.mjs. */\n${heads(uL, '../')}\nimport type { Outward } from '../kit/link';\n\nexport const from${Name}: Outward = {\n${links}\n};\n`,
  );
  for (const id of ELSEWHERE.slice(0, 4)) {
    for (const row of own[id] ?? []) {
      console.log(
        iso,
        id,
        row.category,
        row.value,
        row.year,
        sourceName[row.source_id],
        row.locator,
      );
    }
  }
}
