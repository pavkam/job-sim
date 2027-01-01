/**
 * The files of model/ from rows: one row for each number, source, method, check or effect. The same rows always give the same files.
 *
 * A country's file has what was measured or decided for it. Three things stand once, for all countries: what a publisher's list says
 * about each of its numbers (model/series/), tables of more than 12 numbers (model/tables/), and what our methods gave
 * (model/estimates/).
 */
import { taxonomyRows } from '../../model/kit/taxonomy/index.ts';
import { writeChecks } from './checks.mjs';
import { writeEffects, writePast } from './studies.mjs';

/** Paths and texts, not yet formatted. `given` are rows by the name of their table, `tools` what load.mjs reads of the app. */
export function filesOf(given, tools, tell = () => {}) {
  const { INDICATORS, SECTIONS, CHECKED, listOf, toEffect, isOwnCheck } = tools;
  const order = ['groups', 'occupations', 'sectors', 'spending_kinds'].flatMap(f =>
    taxonomyRows(f).map(one => Object.values(one)[0]),
  );
  /** By place, fact, year and cell, each in the order of its list, so that the files don't depend on the order of the rows. */
  const rankOf = new Map([...INDICATORS.map(({ id }) => id), ...order].map((id, k) => [id, k + 1]));
  const natural = new Intl.Collator('en', { numeric: true });
  const rankOfRow = ({ iso3, indicator, year = '', category }) => [
    iso3,
    ...[indicator, ...(category === '' ? [] : category.split('|'))].map(
      part => `${String(rankOf.get(part) ?? 9999)} ${part}`,
    ),
    year,
  ];
  const inOrder = (all, cellsOf = one => one) =>
    all
      .map(one => [rankOfRow(cellsOf(one)).join('~'), one])
      .sort(([a], [b]) => natural.compare(a, b))
      .map(([, one]) => one);
  const records = {
    ...given,
    ...Object.fromEntries(
      ['facts', 'checks', 'errors', 'episodes', 'episode_checks'].map(name => [
        name,
        inOrder(given[name], ({ cells }) => cells),
      ]),
    ),
  };
  const ind = Object.fromEntries(INDICATORS.map(one => [one.id, one]));
  const read = table => records[table].map(({ cells }) => cells);
  const rows = read('facts');
  /** What publishers say about how far off their numbers may be, by fact. */
  const errors = Object.fromEntries(
    read('errors').map(one => [[one.iso3, one.indicator, one.category].join('~'), one]),
  );
  const places = Object.fromEntries(taxonomyRows('countries').map(one => [one.iso3, one]));
  const byId = (list, id) => Object.fromEntries(list.map(one => [one[id], one]));
  const sources = byId(read('sources'), 'source_id');
  const methods = byId(read('methods'), 'method_id');
  const files = new Map();
  const save = (path, text) => files.set(path, text);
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
    return ['default', 'package', 'import'].includes(name) || /^[0-9]/.test(name)
      ? `_${name}`
      : name;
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
    tenure: 'Tenure',
    measure: 'Measure',
    agreement: 'Agreement',
    arrangement: 'Arrangement',
    aim: 'MoneyAim',
    leaving: 'MoneyLeaving',
    lawful: 'LawfulAim',
    decider: 'Decider',
    lever: 'Lever',
    status: 'FarmWorker',
    household_kind: 'HouseholdKind',
    sex: 'Sex',
    size: 'WorkplaceSize',
    company_size: 'CompanySize',
    answer: 'Answer',
    month: 'BenefitMonth',
    schooling: 'Schooling',
    borrower: 'Borrower',
    anchor: 'Anchor',
    level: 'RuleLevel',
    rule: 'BudgetRule',
    steers: 'Steer',
    growth: 'GrowthRule',
    part: 'FundPart',
    edge: 'Edge',
  };
  // Every place on the map has a code, also where nobody has published a number yet.
  const axes = { country: new Set(Object.keys(places).filter(iso => iso !== 'WLD')) };
  for (const row of rows) {
    const by = ind[row.indicator]?.by;
    if (by && row.category) {
      by.split('|').forEach(
        (axis, k) => AXIS[axis] && (axes[axis] ??= new Set()).add(row.category.split('|')[k]),
      );
    }
    if (row.iso3 !== 'WLD') {
      axes.country.add(row.iso3);
    }
  }
  axes.country.delete('other');
  const sorted = axis => {
    const names = [...axes[axis]];
    const at = name => (order.includes(name) ? order.indexOf(name) : 1e6);
    return axis === 'country' || axis === 'isic4' || axis === 'isco08' || axis === 'forecast'
      ? names.sort()
      : axis === 'band' || axis === 'step' || axis === 'month'
        ? names.sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)))
        : names.sort((a, b) => at(a) - at(b));
  };
  const constOf = name =>
    name
      .replace(/([a-z])([A-Z])/g, '$1_$2')
      .toUpperCase()
      .replace(/Y$/, 'IE')
      .replace(/X$/, 'XE') + 'S';
  save(
    'model/kit/names.ts',
    `/** The names of the world. From the lists in model/kit/taxonomy, by scripts/world/files.mjs. */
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
  const formulas = byId(read('formulas'), 'method_id');
  const textList = (text, by) =>
    `[${(text ?? '')
      .split(by)
      .map(one => one.trim())
      .filter(Boolean)
      .map(q)
      .join(', ')}]`;
  /** TeX is full of backslashes, so it stands as it is. */
  const texCode = tex =>
    /`|\$\{/.test(tex) || tex.endsWith('\\') ? q(tex) : `String.raw\`${tex}\``;
  const mathsCode = id => {
    const maths = formulas[id];
    if (maths === undefined) {
      return undefined;
    }
    const { formula_tex: tex, where, numbers_tex: numbers, values } = maths;
    return `{ tex: ${texCode(tex)}, where: ${textList(where, '|')}${numbers ? `, numbers: { tex: ${texCode(numbers)}, from: ${textList(values, '|')} }` : ''} }`;
  };
  save(
    'model/sources.ts',
    `/** Every source, once. */
import { source } from './kit/number';

${Object.entries(sources)
  .map(
    ([id, one]) =>
      `export const ${sourceName[id]} = source({ id: ${q(id)}, title: ${q(one.title)}, publisher: ${q(one.publisher)}, url: ${q(one.url)}, read: ${q(one.accessed)}, licence: ${q(one.licence)} });`,
  )
  .join('\n')}
`,
  );
  save(
    'model/methods.ts',
    `/** How numbers of ours were made, once each. */
import type { Method } from './kit/number';

${Object.entries(methods)
  .map(
    ([id, one]) =>
      `export const ${methodName[id]}: Method = { id: ${q(id)}, title: ${q(one.title)}, explanation: ${q(one.explanation)}, formula: ${q(one.formula)}, inputs: ${textList(one.inputs, /[|;]/)}, ${mathsCode(id) ? `maths: ${mathsCode(id)}` : ''} };`,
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
    calendar_year: ['calendarYear', 'calendar year'],
  };
  const number = text => (/^\d{5,}$/.test(text) ? text.replace(/\B(?=(\d{3})+$)/g, '_') : text);
  /**
   * What the cells say of their place, or in their note: one text for all, or one for each cell that says something else. Where the texts
   * differ by the name of the cell alone, {cell} stands for it.
   */
  const toldOf = (cells, field) => {
    const own = cells.map(cell => cell[field] ?? '');
    if (own.every(one => one === own[0])) {
      return own[0];
    }
    if (cells.every(({ category }) => category.length > 1 && !category.includes('|'))) {
      const [first, ...others] = cells.map((cell, k) => own[k].replaceAll(cell.category, '{cell}'));
      if (others.every(one => one === first)) {
        return first;
      }
    }
    // A row that says the same in every cell says it once.
    const byRow = {};
    if (cells.every(({ category }) => category.includes('|'))) {
      cells.forEach(({ category }, k) => (byRow[category.split('|')[0]] ??= new Set()).add(own[k]));
      if (Object.values(byRow).every(({ size }) => size === 1)) {
        return Object.fromEntries(Object.entries(byRow).map(([name, [one]]) => [name, one]));
      }
    }
    const count = {};
    for (const one of own) {
      count[one] = (count[one] ?? 0) + 1;
    }
    const [rest, times] = Object.entries(count).sort((a, b) => b[1] - a[1])[0];
    const told = cells.filter(cell => times === 1 || (cell[field] ?? '') !== rest);
    return {
      ...Object.fromEntries(
        told.map(cell => [cell.category.replaceAll('|', '.'), cell[field] ?? '']),
      ),
      ...(times > 1 && { rest }),
    };
  };
  /** A text for each cell as code: what all of them begin and end with stands once, and cells with the same words stand together. */
  const textCode = told => {
    if (typeof told === 'string') {
      return q(told);
    }
    const all = Object.values(told);
    const [first] = all;
    let start = 0;
    while (start < first.length && all.every(one => one[start] === first[start])) {
      start++;
    }
    const shortest = Math.min(...all.map(one => one.length)) - start;
    let end = 0;
    while (end < shortest && all.every(one => one.at(-1 - end) === first.at(-1 - end))) {
      end++;
    }
    // Whole words only, so that a line still reads.
    start = first.lastIndexOf(' ', start - 1) + 1;
    const tail = end === 0 ? '' : first.slice(first.length - end);
    const after = tail.includes(' ') ? tail.slice(tail.indexOf(' ')) : '';
    const cells = {};
    for (const [cell, one] of Object.entries(told)) {
      (cells[one.slice(start, one.length - after.length)] ??= []).push(cell);
    }
    const listed = pieces =>
      `{ ${pieces.map(([names, one]) => `${key(names)}: ${q(one)}`).join(', ')} }`;
    if (start + after.length < 12 && Object.values(cells).every(names => names.length === 1)) {
      return listed(Object.entries(told));
    }
    const inside = listed(Object.entries(cells).map(([one, names]) => [names.join(' '), one]));
    return `words(${q(first.slice(0, start))}, ${inside}${after === '' ? '' : `, ${q(after)}`})`;
  };
  /** The same words, whatever the country and the year. The kit puts both back in, see model/kit/series.ts. */
  const patternOf = (told, iso, year) => {
    const one = words =>
      words
        .replaceAll(places[iso].name, '{country}')
        .replaceAll(iso, '{code}')
        .replaceAll(year || '{year}', '{year}');
    return typeof told === 'string'
      ? one(told)
      : Object.fromEntries(Object.entries(told).map(([cell, words]) => [cell, one(words)]));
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
  /** Words as code. A note that many countries repeat has a name in model/notes.ts. */
  const noteCode = (told, indicator) => {
    const shared = common[`${indicator}~${told}`];
    return shared === undefined ? textCode(told) : `note.${shared}`;
  };
  /** The error of a part as its publisher states it, or the range that we give to an estimate: one for each cell that has one. */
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
    const said = ({ low, high, covers }) =>
      `{ low: ${low}, high: ${high}${covers === '' ? '' : `, covers: ${covers}`} }`;
    const all =
      first.category === ''
        ? said(found[0][1])
        : `{ ${found.map(([cell, one]) => `${key(cell.category)}: ${said(one)}`).join(', ')} }`;
    return source === ''
      ? `.between(${all}, ${q(locator)})`
      : `.within(${all}, from.${sourceName[source]}.at(${q(locator)}, ${first.year}))`;
  };

  /** Tables with more numbers than this stand in model/tables/, one file for each. */
  const WIDE = 12;
  /** So many countries make a publisher's list. Below it a country names the source itself. */
  const LIST = 3;
  /** Where each fact stands: its section, and its name in it. */
  const LINKS = {
    sellsTo: 'exports_to',
    holdsStateBondsOf: 'holds_state_bonds_in',
    holdsBondsOf: 'holds_bonds_in',
    holdsSharesOf: 'holds_shares_in',
    ownsCompaniesIn: 'owns_companies_in',
    profitsControlledFrom: 'foreign_profit_owner',
    banksLendTo: 'bank_loans_to',
    paysCustomsTo: 'customs_rate_paid',
  };
  const ALL_SECTIONS = {
    ...SECTIONS,
    links: LINKS,
    taxation: { brings: 'tax_by_type' },
    currency: { rate: 'policy_rate', target: 'inflation_target' },
  };
  const placeOfFact = Object.fromEntries(
    Object.entries(ALL_SECTIONS).flatMap(([section, facts]) =>
      Object.entries(facts).map(([fact, id]) => [id, [section, fact]]),
    ),
  );
  const cap = name => name.slice(0, 1).toUpperCase() + name.slice(1);
  const KIND = { measured: 'measures', modelled: 'models', estimated: 'guesses' };

  /** What a file uses of the kit, so that it imports that and no more. */
  const imports = (whole, up) => {
    const text = whole.replace(/"(?:[^"\\]|\\.)*"/g, '""').replace(/\/\*\*.*?\*\//g, '');
    const from = (names, path) => {
      const used = names.filter(name => new RegExp(`(?<![\\w.'"])${name}(?=[(),.\\s])`).test(text));
      return used.length > 0 ? `import { ${used.sort().join(', ')} } from '${up}${path}';` : '';
    };
    const all = (name, path) =>
      new RegExp(`(?<![\\w.'"])${name}\\.`).test(text)
        ? `import * as ${name} from '${up}${path}';`
        : '';
    return [
      from(['countryModel', 'placeOnMap'], 'kit/country'),
      from(['estimatedBy', 'withRest', 'middle', 'asEstimated'], 'kit/estimate'),
      from(['worldMiddle'], 'kit/medians'),
      from(Object.values(AXIS).map(constOf), 'kit/names'),
      from(
        [
          'words',
          'measured',
          'modelled',
          'estimated',
          'joined',
          'noneKnown',
          ...Object.values(UNIT).map(([name]) => name),
        ],
        'kit/number',
      ),
      from(Object.values(KIND), 'kit/series'),
      from(['grid', 'row'], 'kit/table'),
      all('method', 'methods'),
      from(
        ['floatingCurrency', 'peggedCurrency', 'basketCurrency', 'foreignMoney', 'stillCurrency'],
        'money/currency',
      ),
      all('note', 'notes'),
      all('by', 'series'),
      all('from', 'sources'),
      all('table', 'tables'),
      from(['normalTaxation'], 'taxation/normal'),
      from(['worldSupply'], 'work/supply'),
    ]
      .filter(Boolean)
      .join('\n');
  };

  /** Rows of columns that a file names once: by the world's own name where they are all of an axis, else as written here. */
  const columnsIn = held => names => {
    const axis = Object.keys(axes).find(
      one =>
        AXIS[one] &&
        names.length === axes[one].size &&
        names.every((name, k) => sorted(one)[k] === name),
    );
    if (axis !== undefined) {
      return constOf(AXIS[axis]);
    }
    const all = `[${names.map(q).join(', ')}] as const`;
    return (held[all] ??=
      `columns${Object.keys(held).length === 0 ? '' : Object.keys(held).length + 1}`);
  };
  /** The numbers of a part: one, a list, or a table with a line for each row. With `columns` a list stands as a row under its names. */
  const valueOf = (cells, columns) => {
    const names = ind[cells[0].indicator].by === '' ? [] : ind[cells[0].indicator].by.split('|');
    if (names.length === 0) {
      return number(cells[0].value);
    }
    const rowOf = line =>
      `{ ${Object.entries(line)
        .map(([name, one]) => `${key(name)}: ${one}`)
        .join(', ')} }`;
    if (names.length === 1) {
      const line = Object.fromEntries(cells.map(one => [one.category, number(one.value)]));
      if (!columns || cells.length < 6 || !AXIS[names[0]] || names[0] === 'country') {
        return `{ ${cells.map(one => `${key(one.category)}: ${line[one.category]}`).join(', ')} }`;
      }
      const named = sorted(names[0]).filter(one => one in line);
      return `row(${columns(named)})([${named.map(one => line[one]).join(', ')}])`;
    }
    const at = {};
    for (const one of cells) {
      const [row, column] = one.category.split('|');
      (at[row] ??= {})[column] = number(one.value);
    }
    const lines = Object.entries(at);
    const named = sorted(names[1]).filter(column => lines.some(([, line]) => column in line));
    if (cells.length > WIDE && lines.every(([, line]) => named.every(column => column in line))) {
      const head = columns ? columns(named) : `[${named.map(q).join(', ')}]`;
      return `grid(${head})({ ${lines.map(([row, line]) => `${key(row)}: [${named.map(column => line[column]).join(', ')}]`).join(', ')} })`;
    }
    return `{ ${lines.map(([row, line]) => `${key(row)}: ${rowOf(line)}`).join(', ')} }`;
  };
  /** One origin of a fact in a country: its cells, and what is said about them. */
  const partsOf = (cells, iso) => {
    const origins = {};
    for (const cell of cells) {
      (origins[[cell.quality, cell.source_id, cell.year, cell.method_id].join('~')] ??= []).push(
        cell,
      );
    }
    return Object.values(origins).map(own => {
      const [first] = own;
      const [at, note] = [toldOf(own, 'locator'), toldOf(own, 'note')];
      return {
        cells: own,
        indicator: first.indicator,
        quality: first.quality,
        source: sourceName[first.source_id],
        method: first.method_id ? methodName[first.method_id] : '',
        year: first.year || 0,
        unit: UNIT[ind[first.indicator].unit],
        at,
        note,
        // The same words for every country and year are the same words.
        atPattern: iso === 'WLD' ? at : patternOf(at, iso, first.year),
        notePattern: iso === 'WLD' ? note : patternOf(note, iso, first.year),
        error: errorOf(own),
      };
    });
  };
  const own = {};
  for (const row of rows) {
    if (row.iso3 !== 'WLD') {
      ((own[row.iso3] ??= {})[row.indicator] ??= []).push(row);
    }
  }
  const countries = [...axes.country].filter(
    iso => own[iso]?.employment_by_occupation && own[iso]?.gdp && own[iso]?.employment_by_group,
  );
  /**
   * Places on the map that can't be simulated. Of these the graph has what was counted there, and what we worked out from such a count.
   * A number that only says what other countries are like isn't known of the place, so it stays out and the app says that nobody counted it.
   */
  const onMap = Object.keys(places).filter(iso => iso !== 'WLD' && !countries.includes(iso));
  /** Methods that take the number of other countries, or one number for all. */
  const BORROWED = new Set([
    'm_spending_ratio_fill',
    'm_fill_median',
    'm_spending_share_fill',
    'm_capital_fill',
    'm_eating_out_cheap_fill',
    'm_banks_fill',
    'gap_median_peers',
    'm_construction_share_fill',
    'm_profit_owned_abroad_fill',
    'm_tenants_moved_filled',
    'm_rent_rule_filled',
    'm_fill_cluster_median',
    'm_mining_state_share_fill',
    'm_mining_export_share_fill',
    'm_law_not_read',
    'm_ai_preparedness_fill',
    'm_profit_received_abroad_fill',
    'm_machine_import_fill',
    'office_vacancy_natural',
    'assistance_poorest_peers',
    'm_other_earner_filled',
    'm_pension_age_fill',
  ]);
  /** Methods that begin with a count of the place where there is one. Else the words of the record say that they don't. */
  const BORROWED_WHERE = {
    m_migrants_fill: /^Median of/,
    m_company_debt_fill: /^median of/i,
    m_unemployment_spending: /^Median of/,
    m_tenants_filled: /the middle of (all|the)/,
    m_mining_fuel_share_rents: /^No oil/,
  };
  /** Methods that change another fact of the same place, which has to be known itself. */
  const WORKED_OUT_FROM = {
    m_tax_progressivity: 'income_share_by_band',
    m_actual_rent_filled: 'home_tenure_by_income',
    m_actual_rent_total: 'actual_rent_share_by_income',
    m_unemployment_spending: 'benefit_coverage',
  };
  const isBorrowed = row => {
    if (row.quality !== 'estimated') {
      return false;
    }
    const from = WORKED_OUT_FROM[row.method_id];
    const first = from && own[row.iso3][from];
    return (
      BORROWED.has(row.method_id) ||
      BORROWED_WHERE[row.method_id]?.test(row.locator) ||
      (from !== undefined && (first === undefined || first.every(isBorrowed)))
    );
  };
  const dropped = {};
  for (const iso of onMap) {
    own[iso] = Object.fromEntries(
      Object.entries(own[iso] ?? {}).map(([id, all]) => {
        for (const row of all.filter(isBorrowed)) {
          dropped[row.method_id] = (dropped[row.method_id] ?? 0) + 1;
        }
        return [id, all.filter(row => !isBorrowed(row))];
      }),
    );
  }
  for (const iso of onMap) {
    own[iso] = Object.fromEntries(Object.entries(own[iso]).filter(([, all]) => all.length > 0));
  }
  const written = [...countries, ...onMap];
  /** What each country is called in the code: brazil, saudiArabia, coteDIvoire. */
  const fileOf = iso =>
    iso === 'USA'
      ? 'usa'
      : camel(
          places[iso].name
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/^[A-Z]+/, start => start.toLowerCase()),
        );
  const parts = Object.fromEntries(
    written.map(iso => [
      iso,
      Object.fromEntries(Object.entries(own[iso]).map(([id, cells]) => [id, partsOf(cells, iso)])),
    ]),
  );
  const homeless = [...new Set(written.flatMap(iso => Object.keys(own[iso])))].filter(
    id =>
      !placeOfFact[id] && !['monetary_regime', 'union_gdp_weight', 'anchor_currency'].includes(id),
  );
  if (homeless.length > 0) {
    throw new Error(`No place in model/bridge.ts: ${homeless.join(', ')}`);
  }

  /** Lists of a publisher or a method: who gives the numbers of a fact, and what is said of most of them. */
  const most = all => {
    const count = {};
    for (const one of all) {
      count[one] = (count[one] ?? 0) + 1;
    }
    return Object.entries(count).sort((a, b) => b[1] - a[1])[0][0];
  };
  const originOf = part => [part.quality, part.source, part.method].join('~');
  /** The lists of a fact, each with whose it is where there are several. */
  function listsOf(found) {
    const by = {};
    for (const part of found) {
      (by[originOf(part)] ??= []).push(part);
    }
    const large = Object.entries(by).filter(([, all]) => all.length >= LIST);
    const taken = new Set();
    return Object.fromEntries(
      large.map(([origin, all]) => {
        const [{ quality, source, method: how }] = all;
        const whose = [
          source,
          `${source}${cap(how || quality)}`,
          `${source}${cap(how)}${cap(quality)}`,
        ];
        const tries = large.length === 1 ? [''] : whose;
        const name = tries.find(one => !taken.has(one));
        taken.add(name);
        const same = field => JSON.parse(most(all.map(one => JSON.stringify(one[field]))));
        return [
          origin,
          {
            name,
            quality,
            source,
            how,
            indicator: all[0].indicator,
            unit: all[0].unit[1],
            at: same('atPattern'),
            note: same('notePattern'),
          },
        ];
      }),
    );
  }
  const listText = ({ quality, source, how, indicator, unit, at, note }) => {
    const more = [
      'error: noneKnown',
      note !== '' && `note: ${noteCode(note, indicator)}`,
      how && `method: method.${how}`,
    ].filter(Boolean);
    return `${KIND[quality]}(${q(unit)}, from.${source}, ${textCode(at)}, { ${more.join(', ')} })`;
  };
  const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  /** One part as code: by its list, or by its source where no list has it. */
  const inFile = name => `list${cap(name)}`;
  const say = (part, lists, prefix = inFile, columns = undefined) => {
    const list = lists[originOf(part)];
    const value = valueOf(part.cells, columns);
    if (list === undefined) {
      const said = part.note === '' ? '' : `, ${noteCode(part.note, part.indicator)}`;
      const place = `from.${part.source}.at(${textCode(part.at)}, ${part.year}${said})`;
      const how = part.method ? `method.${part.method}` : '';
      const is = `${part.unit[0]}(${value})`;
      return part.quality === 'estimated'
        ? `estimated(${is}, ${how}, ${place})${part.error}`
        : `${part.quality}(${is}, ${place}${how ? `, ${how}` : ''})${part.error}`;
    }
    const here = [
      !equal(part.atPattern, list.at) && `at: ${textCode(part.at)}`,
      !equal(part.notePattern, list.note) && `note: ${noteCode(part.note, part.indicator)}`,
    ].filter(Boolean);
    return `${prefix(list.name)}.of(${value}, ${part.year}${here.length > 0 ? `, { ${here.join(', ')} }` : ''})${part.error}`;
  };
  const together = said => (said.length > 1 ? `joined(${said.join(', ')})` : said[0]);
  const isGuess = ({ quality }) => quality === 'estimated';
  const byMiddle = part => part.method === 'fillMedian';
  // Save the question and its dated source. The build looks up the donors and writes their result and locator.
  const question = part => {
    const note = part.note === '' ? '' : ', ' + noteCode(part.note, part.indicator);
    const origin = 'from.' + part.source + '.at(where, ' + part.year + note + ')';
    const answer =
      '(value, where) => estimated(value, method.fillMedian, ' + origin + ')' + part.error;
    return (
      'middle(' +
      [
        q(part.indicator),
        q(part.unit[1]),
        JSON.stringify(part.cells.map(c => c.category)),
        answer,
      ].join(', ') +
      ')'
    );
  };
  /** What the tables of a fact hold in all, so that a large one stands whole in one place. */
  const isWide = found => found.reduce((sum, { cells }) => sum + cells.length, 0) > WIDE;

  /** A file with a line for each country. What several countries share stands once above them. */
  function perCountry(folder, section, fact, lines) {
    const found = Object.values(lines).flat();
    const lists = listsOf(found.filter(part => !byMiddle(part)));
    const held = {};
    const columns = columnsIn(held);
    const said = Object.entries(lines).map(([iso, all]) => [
      iso,
      all.some(byMiddle)
        ? [
            'asEstimated(' +
              all
                .map(part => (byMiddle(part) ? question(part) : say(part, lists, inFile, columns)))
                .join(', ') +
              ')',
          ]
        : all.map(part => say(part, lists, inFile, columns)),
      all,
    ]);
    const count = {};
    for (const [, texts] of said) {
      count[together(texts)] = (count[together(texts)] ?? 0) + 1;
    }
    const names = {};
    const taken = new Set();
    const shared = [];
    const body = said.map(([iso, texts, all]) => {
      const whole = together(texts);
      if (count[whole] === 1 || whole.length < 90) {
        return `${iso}: ${whole},`;
      }
      if (names[whole] === undefined) {
        const { region, income_level: income } = places[iso];
        const told = JSON.stringify(all[0].at);
        const base =
          [region, income].filter(one => one && told.includes(one)).join(' ') || 'shared';
        let name = camel(base.replace(/^./, start => start.toLowerCase()));
        for (let k = 2; taken.has(name); k++) {
          name = `${camel(base.replace(/^./, start => start.toLowerCase()))}${k}`;
        }
        taken.add(name);
        names[whole] = name;
        shared.push(`const ${name} = ${whole};`);
      }
      return `${iso}: ${names[whole]},`;
    });
    const text = `${Object.entries(held)
      .map(([all, name]) => `const ${name} = ${all};`)
      .join('\n')}
${Object.values(lists)
  .map(list => `const ${inFile(list.name)} = ${listText(list)};`)
  .join('\n')}

${shared.join('\n')}

export const ${fact} = {
${body.join('\n')}
} satisfies ByCountry;`;
    save(
      `model/${folder}/${section}/${fact}.ts`,
      `/** ${ind[ALL_SECTIONS[section][fact]].what}. */\n${imports(text, '../../')}\nimport type { ByCountry } from '../../kit/estimate';\n\n${text}\n`,
    );
  }

  const inCountry = {};
  const estimates = {};
  const tables = {};
  for (const iso of written) {
    for (const [id, found] of Object.entries(parts[iso])) {
      if (!placeOfFact[id]) {
        continue;
      }
      const [section, fact] = placeOfFact[id];
      const guesses = section === 'currency' ? [] : found.filter(isGuess);
      const known = section === 'currency' ? found : found.filter(part => !isGuess(part));
      if (guesses.length > 0) {
        ((estimates[section] ??= {})[fact] ??= {})[iso] = guesses;
      }
      if (known.length > 0) {
        const store = isWide(known) ? tables : inCountry;
        ((store[section] ??= {})[fact] ??= {})[iso] = known;
      }
    }
  }
  for (const [folder, all] of [
    ['estimates', estimates],
    ['tables', tables],
  ]) {
    for (const [section, facts] of Object.entries(all)) {
      for (const [fact, lines] of Object.entries(facts)) {
        perCountry(folder, section, fact, lines);
      }
      save(
        `model/${folder}/${section}/index.ts`,
        Object.keys(facts)
          .sort()
          .map(fact => `export { ${fact} } from './${fact}';`)
          .join('\n'),
      );
    }
  }
  save(
    'model/tables/index.ts',
    `/** Large tables that one publisher gives for many countries, one file for each, with a line for each country. */\n${Object.keys(
      tables,
    )
      .sort()
      .map(section => `export * as ${section} from './${section}';`)
      .join('\n')}\n`,
  );
  save(
    'model/estimates/index.ts',
    `/** What our methods gave for each country, by section and fact. A method that becomes a function takes its files away. */\nimport type { Results } from '../kit/estimate';\n${Object.keys(
      estimates,
    )
      .sort()
      .map(section => `import * as ${section} from './${section}';`)
      .join(
        '\n',
      )}\n\nexport const ESTIMATES = { ${Object.keys(estimates).sort().join(', ')} } satisfies Results;\n`,
  );
  const lists = {};
  for (const [section, facts] of Object.entries(inCountry)) {
    const all = Object.entries(facts).flatMap(([fact, lines]) => {
      const found = listsOf(Object.values(lines).flat());
      (lists[section] ??= {})[fact] = found;
      const all = Object.values(found);
      if (all.length === 0) {
        return [];
      }
      return all[0].name === ''
        ? `export const ${fact} = ${listText(all[0])};`
        : `export const ${fact} = { ${all.map(list => `${list.name}: ${listText(list)}`).join(', ')} };`;
    });
    const text = all.join('\n');
    save(
      `model/series/${section}.ts`,
      `/** Whose numbers the countries give here, where they stand, and what holds for all of them. */\n${imports(text, '../')}\n\n${text}\n`,
    );
  }
  save(
    'model/series/index.ts',
    Object.keys(inCountry)
      .sort()
      .map(section => `export * as ${section} from './${section}';`)
      .join('\n'),
  );

  /** by.work.unemployed, or by.state.income.oecdTaxes where several publishers count the same. */
  const inSeries = (section, fact) => name => `by.${section}.${fact}${name && `.${name}`}`;

  /** The order in which a country is read, with a heading for each part. */
  const READ = [
    ['Who lives there', ['population']],
    ['Work and pay', ['work', 'jobs']],
    ['Who loses a job, and who leaves work', ['jobLoss', 'leavingWork', 'cohorts']],
    ['The state', ['state', 'taxation', 'taxLaw']],
    ['Money and banks', ['currency', 'money', 'banks']],
    ['Trade, and what is owned abroad', ['abroad', 'links']],
    ['What the country makes', ['economy', 'industries', 'companies', 'farms']],
    ['Households and homes', ['households', 'homes', 'baskets']],
    ['Crime', ['crime']],
  ];
  const forgotten = Object.keys(ALL_SECTIONS).filter(
    one => !READ.some(([, all]) => all.includes(one)),
  );
  if (forgotten.length > 0) {
    throw new Error(`No heading for ${forgotten.join(', ')}`);
  }
  /** The money of each country, by its ISO 4217 code. A union stands in model/money/. */
  const MONEY = Object.fromEntries(
    (
      'CUW XCG SXM XCG SYC SCR GUM USD PRI USD PSE ILS AFG AFN AGO AOA ALB ALL ARE AED ARG ARS ARM AMD ABW AWG AUS AUD AZE AZN BDI BIF BGD BDT BHR BHD BHS BSD BIH BAM BLR BYN BLZ BZD ' +
      'BOL BOB BRA BRL BRB BBD BRN BND BTN BTN BWA BWP CAN CAD CHE CHF CHL CLP CHN CNY COD CDF COL COP COM KMF CPV CVE CRI CRC CUB CUP ' +
      'CZE CZK DJI DJF DNK DKK DOM DOP DZA DZD EGY EGP ERI ERN ETH ETB FJI FJD GBR GBP GEO GEL GHA GHS GIN GNF GMB GMD GTM GTQ GUY GYD ' +
      'HKG HKD HND HNL HTI HTG HUN HUF IDN IDR IND INR IRN IRR IRQ IQD ISL ISK ISR ILS JAM JMD JOR JOD JPN JPY KAZ KZT KEN KES KGZ KGS ' +
      'KHM KHR KOR KRW KWT KWD LAO LAK LBN LBP LBR LRD LBY LYD LKA LKR LSO LSL MAC MOP MAR MAD MDA MDL MDG MGA MDV MVR MEX MXN MKD MKD ' +
      'MMR MMK MNG MNT MOZ MZN MRT MRU MUS MUR MWI MWK MYS MYR NAM NAD NGA NGN NIC NIO NOR NOK NPL NPR NZL NZD NCL XPF OMN OMR PAK PKR ' +
      'PER PEN PHL PHP PNG PGK POL PLN PRK KPW PRY PYG PYF XPF QAT QAR ROU RON RUS RUB RWA RWF SAU SAR SDN SDG SGP SGD SLB SBD SLE SLE ' +
      'SOM SOS SRB RSD SSD SSP STP STN SUR SRD SWE SEK SWZ SZL SYR SYP THA THB TJK TJS TKM TMT TON TOP TTO TTD TUN TND TUR TRY TWN TWD ' +
      'TZA TZS UGA UGX UKR UAH URY UYU USA USD UZB UZS VEN VES VNM VND VUT VUV WSM WST YEM YER ZAF ZAR ZMB ZMW ZWE ZWG'
    )
      .match(/\w{3} \w{3}/g)
      .map(pair => pair.split(' ')),
  );
  const moneyNames = new Intl.DisplayNames('en', { type: 'currency' });
  /** Kenyan shilling, Hong Kong dollar. */
  const moneyName = iso =>
    moneyNames
      .of(MONEY[iso])
      .replace(
        / (?!(Kong|Taiwan|Zealand|Rican|Guinean|Lankan|Leonean|Verdean|Arabian|Korean|African|Sudanese|Tomean|Arab|Emirates)\b)([A-Z])/g,
        (_, __, letter) => ` ${letter.toLowerCase()}`,
      );
  /** Money that others hold on to or share: an object of its own in model/money/. */
  const ISSUED = {
    USD: 'dollar',
    EUR: 'euro',
    INR: 'rupee',
    ZAR: 'rand',
    ILS: 'shekel',
    AUD: 'australianDollar',
    CHF: 'swissFranc',
    HKD: 'hongKongDollar',
    SGD: 'singaporeDollar',
  };
  const OWNERS = {
    USA: 'dollar',
    IND: 'rupee',
    ZAF: 'rand',
    ISR: 'shekel',
    AUS: 'australianDollar',
    CHE: 'swissFranc',
    HKG: 'hongKongDollar',
    SGP: 'singaporeDollar',
  };
  const UNIONS = {
    EMU: 'euro',
    WAEMU: 'westAfricanFranc',
    CEMAC: 'centralAfricanFranc',
    ECCU: 'easternCaribbeanDollar',
  };
  const moneyOf = (iso, used) => {
    const [regime] = parts[iso].monetary_regime ?? [];
    if (regime === undefined) {
      tell(`${iso}: nobody lists its monetary regime`);
      if (parts[iso].policy_rate || parts[iso].inflation_target) {
        throw new Error(`${iso}: a rate or a target, but no monetary_regime`);
      }
      return `stillCurrency({ name: ${q(moneyName(iso))}, bank: {} })`;
    }
    const [kind, held, union] = regime.cells[0].category.split('|');
    const anchor = own[iso].anchor_currency?.[0].category ?? held;
    const shared = UNIONS[union] ?? OWNERS[iso];
    if (shared) {
      used.add(shared);
      return shared;
    }
    const judged = regime.quality === 'estimated';
    if (judged && kind !== 'target') {
      throw new Error(
        `${iso}: only a currency that floats may have a regime that we judge ourselves`,
      );
    }
    const placeCode = ({ source, at, year, note, indicator }) =>
      `from.${source}.at(${textCode(at)}, ${year}${note === '' ? '' : `, ${noteCode(note, indicator)}`})`;
    const seen = placeCode(regime);
    const [price] = parts[iso].anchor_currency ?? [];
    const bank = ['policy_rate', 'inflation_target']
      .filter(id => parts[iso][id] && !(kind === 'dollarised' && id === 'policy_rate'))
      .map(
        id =>
          `${placeOfFact[id][1]}: ${together(parts[iso][id].map(part => say(part, lists.currency[placeOfFact[id][1]], inSeries('currency', placeOfFact[id][1]))))}`,
      )
      .join(', ');
    const to = ISSUED[anchor];
    if (to) {
      used.add(to);
    }
    if (kind === 'dollarised') {
      if (!to) {
        throw new Error(
          `${iso} pays with ${anchor}, and model/money has no such money. Give it a file there and name it in ISSUED and OWNERS`,
        );
      }
      return `foreignMoney(${to}, ${seen}${price ? `, ${placeCode(price)}` : ''})`;
    }
    const name = `name: ${q(moneyName(iso))}`;
    const maker = {
      target: 'floatingCurrency',
      peg: 'peggedCurrency',
      basket: 'basketCurrency',
      none: 'stillCurrency',
    }[kind];
    return `${maker}({ ${name}, ${kind === 'peg' ? `to: ${to ?? "'a basket'"}, ` : ''}bank: { ${bank} }, seen: ${seen}${judged ? `, judgedBy: method.${regime.method}` : ''}${price ? `, price: ${placeCode(price)}` : ''} })`;
  };

  for (const iso of written) {
    const file = fileOf(iso);
    const runs = countries.includes(iso);
    const path = `model/${runs ? 'countries' : 'places'}/${file}.ts`;
    const money = new Set();
    const factText = id => {
      const [section, fact] = placeOfFact[id];
      const found = parts[iso][id];
      const known = found.filter(part => !isGuess(part));
      const guesses = found.filter(isGuess);
      const by =
        guesses.length > 0
          ? `estimatedBy(${[...new Set(guesses.map(part => `method.${part.method}`))].join(', ')})`
          : '';
      if (known.length === 0) {
        return by;
      }
      const told = isWide(known)
        ? `table.${section}.${fact}.${iso}`
        : together(known.map(part => say(part, lists[section][fact], inSeries(section, fact))));
      return by ? `withRest(${told}, ${by})` : told;
    };
    const sectionText = section => {
      if (section === 'currency') {
        if (!runs && !parts[iso].monetary_regime) {
          return '';
        }
        return `currency: ${moneyOf(iso, money)},`;
      }
      const lines = Object.entries(ALL_SECTIONS[section])
        .filter(([, id]) => parts[iso][id])
        .map(([fact, id]) => `${fact}: ${factText(id)},`);
      if (section === 'taxation' && runs) {
        return `taxation: normalTaxation.adjusted({ ${lines.join('\n')} }),`;
      }
      if (runs && section === 'industries' && !parts[iso].sector_inputs) {
        lines.push(
          '/** Nobody publishes what its industries buy from each other, so it has the table of the world. */\nbuysFrom: worldSupply,',
        );
      }
      if (
        section === 'households' &&
        (own[iso].income_share_by_band ?? []).some(row =>
          row.locator.includes('welfare_type=consumption'),
        )
      ) {
        lines.unshift("/** The survey asked what people spend. */\nsurveyCounts: 'spending',");
      }
      return lines.length > 0 ? `${section}: {\n${lines.join('\n')}\n},` : '';
    };
    const { name, region, income_level: incomeLevel } = places[iso];
    const body = READ.map(([heading, sections]) => {
      const said = sections.map(sectionText).filter(Boolean);
      return said.length > 0 ? `// ${heading}\n\n${said.join('\n\n')}` : '';
    })
      .filter(Boolean)
      .join('\n\n');
    const text = `export const ${file} = ${runs ? 'countryModel' : 'placeOnMap'}({
name: ${q(name)}, code: '${iso}',${region && ` region: ${q(region)},`}${incomeLevel && ` incomeLevel: ${q(incomeLevel)},`}

${body}
});`;
    save(
      path,
      `${imports(text, '../')}\n${[...money].map(one => `import { ${one} } from '../money/${one}';`).join('\n')}\n\n${text}\n`,
    );
  }

  for (const [folder, what, all] of [
    ['countries', 'Every country that can be simulated.', countries],
    [
      'places',
      'Places that are only on the map: nobody counted who works there. Each has what was counted, and no more.',
      onMap,
    ],
  ]) {
    save(
      `model/${folder}/index.ts`,
      `/** ${what} */\n${all
        .map(fileOf)
        .filter(name => files.has(`model/${folder}/${name}.ts`))
        .sort()
        .map(name => `export { ${name} } from './${name}';`)
        .join('\n')}\n`,
    );
  }
  tell(
    `${onMap.length} places are only on the map. Estimates that only say what other countries are like stay out of them:`,
    dropped,
  );

  // What is the same in every country, and the notes that many of them share.
  const world = rows.filter(({ iso3 }) => iso3 === 'WLD');
  const ofWorld = id => {
    const found = partsOf(
      world.filter(({ indicator }) => indicator === id),
      'WLD',
    );
    return together(found.map(part => say(part, {})));
  };
  const exposure = `export const exposure = {
programs: ${ofWorld('automation_exposure')},
robots: ${ofWorld('robot_exposure')},
};`;
  save(
    'model/work/exposure.ts',
    `/** What machines can do of the work of each occupation, 0 to 1. The same in every country. */\n${imports(exposure, '../')}\n\n${exposure}\n`,
  );
  const supply = `export const worldSupply = ${ofWorld('sector_inputs')};`;
  save(
    'model/work/supply.ts',
    `/** What each kind of business buys from the others, for countries that have no table of their own. */\n${imports(supply, '../').replace(/import \{ worldSupply.*\n?/, '')}\n\n${supply}\n`,
  );
  // The world as a whole. Each number names its source itself, since no publisher's list has the world.
  const heldByWorld = {};
  const worldColumns = columnsIn(heldByWorld);
  const worldFact = id =>
    together(
      partsOf(
        world.filter(({ indicator }) => indicator === id),
        'WLD',
      ).map(part =>
        byMiddle(part)
          ? 'worldMiddle(' + question(part) + ')'
          : say(part, {}, inFile, worldColumns),
      ),
    );
  const known = new Set(world.map(({ indicator }) => indicator));
  const worldBody = READ.map(([heading, sections]) => {
    const said = sections
      .map(section => {
        const lines = Object.entries(ALL_SECTIONS[section])
          .filter(([, id]) => known.has(id))
          .map(
            ([fact, id]) => `${fact}: ${id === 'sector_inputs' ? 'worldSupply' : worldFact(id)},`,
          );
        return lines.length > 0 ? `${section}: {\n${lines.join('\n')}\n},` : '';
      })
      .filter(Boolean);
    return said.length > 0 ? `// ${heading}\n\n${said.join('\n\n')}` : '';
  })
    .filter(Boolean)
    .join('\n\n');
  const worldHomeless = [...known].filter(
    id => !placeOfFact[id] && !['automation_exposure', 'robot_exposure'].includes(id),
  );
  if (worldHomeless.length > 0) {
    throw new Error(
      `The world has facts without a place in model/bridge.ts: ${worldHomeless.join(', ')}`,
    );
  }
  const worldText = `${Object.entries(heldByWorld)
    .map(([all, name]) => `const ${name} = ${all};`)
    .join('\n')}

export const wholeWorld: World = {
name: ${q(places.WLD.name)}, code: 'WLD',

${worldBody}
};`;
  save(
    'model/world.ts',
    `/** The world as a whole: sums and means of all countries, and what is only known of all together. */\nimport type { World } from './kit/country';\n${imports(worldText, './')}\n\n${worldText}\n`,
  );
  save(
    'model/notes.ts',
    `/** What holds for a fact in many countries. */\n${Object.entries(common)
      .map(([at, name]) => `export const ${name} = ${q(at.slice(at.indexOf('~') + 1))};`)
      .join('\n')}\n`,
  );

  const inModel = new Set(
    written.flatMap(iso =>
      Object.values(own[iso]).flatMap(all =>
        all.map(row => [iso, row.indicator, row.category].join('~')),
      ),
    ),
  );
  const words = { sourceName, save, q, key };
  const unplaced = writeChecks({
    ...{ tables: records, isOwnCheck, CHECKED, ...words },
    written: (iso, indicator, category) =>
      iso === 'WLD' || inModel.has([iso, indicator, category].join('~')),
  });
  tell(`${unplaced} checks are of numbers that stay out of model/`);
  writeEffects({ tables: records, listOf, toEffect, camel, ...words });
  writePast({ tables: records, isOwnCheck, methodName, INDICATORS, camel, ...words });
  return files;
}
