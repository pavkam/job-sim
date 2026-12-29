/**
 * Our own estimates worked out again by someone who did not enter them (task 385).
 * Written from the words in data/methods, before the authors' scripts were opened. Changes no fact.
 *
 *   node scripts/data/again/estimates.mjs [topic ...]   says what agrees and writes data/checks/again_dev2_<topic>.csv
 *   ... --dry                                           only says it
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { agrees, countries, facts, median, parse, sum } from './read.mjs';

const RAW = 'data/raw/again';
const WHO = 'job-shock-dev-2';
const DAY = '2026-12-29';
const WORLD = 'WLD';
const FILL = 'm_fill_median';

const by = method => facts.filter(fact => fact.method_id === method);
const places = new Map();
for (const fact of facts) {
  places.set([fact.iso3, fact.indicator, fact.category].join('/'), fact);
}
const valueOf = (iso3, indicator, category = '') =>
  places.get([iso3, indicator, category].join('/'))?.value;

/** The publisher's own file, read once. */
function fetched(name, url, accept = '*/*') {
  const path = `${RAW}/${name}`;
  if (!existsSync(path)) {
    mkdirSync(RAW, { recursive: true });
    execFileSync('curl', ['-sSf', '-m', '180', '-A', 'Mozilla/5.0', '-H', `Accept: ${accept}`, '-o', path, url]);
  }
  return readFileSync(path, 'utf8');
}
function worldBank(code, source = '') {
  const url = `https://api.worldbank.org/v2/country/all/indicator/${code}?format=json&per_page=20000&date=2000:2026${source}`;
  const rows = JSON.parse(fetched(`${code}.json`, url))[1];
  return new Map(
    rows
      .filter(({ value }) => value !== null)
      .map(row => [`${row.countryiso3code || row.country.id}/${row.date}`, row.value]),
  );
}
const at = (table, { iso3, year }) => table.get(`${iso3}/${year}`);

// --- Who lends a figure to a country that has none: the four steps decided on 2026-12-29 -----------------------

const LEVELS = ['Low income', 'Lower-middle income', 'Upper-middle income', 'High income'];
const LEAST = 4;

function donorsFor(iso3, pool) {
  const { region, income_level: level } = countries.get(iso3);
  const others = pool.filter(donor => donor.iso3 !== iso3);
  const rank = LEVELS.indexOf(level);
  const rankOf = donor => LEVELS.indexOf(countries.get(donor.iso3).income_level);
  const same = rank < 0 ? [] : others.filter(donor => rankOf(donor) === rank);
  const steps = [
    region ? same.filter(donor => countries.get(donor.iso3).region === region) : [],
    same,
    rank < 0 ? [] : others.filter(donor => rankOf(donor) >= 0 && Math.abs(rankOf(donor) - rank) <= 1),
  ];
  return steps.find(({ length }) => length >= LEAST) ?? others;
}

const isPlace = ({ iso3 }) => iso3 !== WORLD && countries.has(iso3);
/** Countries with a figure that is not itself such a guess. */
const poolOf = (indicator, category) =>
  facts.filter(
    fact =>
      fact.indicator === indicator &&
      fact.category === category &&
      fact.method_id !== FILL &&
      isPlace(fact),
  );

const cached = make => {
  const known = new Map();
  return (...key) => {
    const id = key.join('/');
    if (!known.has(id)) {
      known.set(id, make(...key));
    }
    return known.get(id);
  };
};
const pool = cached(poolOf);
const donorsSaid = ({ locator }) => Number(/(\d+) (?:[a-z-]+ )*countries/.exec(locator)?.[1] ?? NaN);

/** Rows of one country that are scaled together. `whole` is what they have to add up to. */
function scaled(rows, raw, whole) {
  const total = sum(raw);
  return rows.map((fact, k) => ({ fact, value: (raw[k] * whole) / total }));
}
const perCountry = rows => [...Map.groupBy(rows, ({ iso3 }) => iso3)];
const perBand = rows => [...Map.groupBy(rows, ({ category }) => category.split('|')[0]).values()];

/** Shares that make up a whole are filled together. */
/** Only a country that has all four sources of income lends any of them. */
const isWhole = ({ iso3, indicator, category }) =>
  indicator !== 'income_source_by_band' ||
  ['wages', 'self_employment', 'capital', 'benefits'].every(
    source => valueOf(iso3, indicator, `${category.split('|')[0]}|${source}`) !== undefined,
  );

function filled({ indicator, iso3 }, rows) {
  const lent = rows.map(fact => donorsFor(iso3, pool(indicator, fact.category).filter(isWhole)));
  const donors = lent.map(({ length }) => length);
  const middle = lent.map(some => median(some.map(({ value }) => value)));
  const done = list => list.map((entry, k) => ({ ...entry, donors: donors[k] }));
  if (indicator === 'tax_by_type') {
    // The share of each kind of tax in all tax, then the total tax of the country.
    const raw = rows.map(({ category }, k) =>
      median(lent[k].map(donor => donor.value / taxTotal(donor.iso3, category)))
    );
    return done(scaled(rows, raw, valueOf(iso3, 'tax_revenue')));
  }
  if (indicator === 'income_source_by_band') {
    return perBand(rows).flatMap(band => {
      const own = band.map(fact => rows.indexOf(fact));
      return scaled(band, own.map(k => middle[k]), 1).map((entry, k) => ({ ...entry, donors: donors[own[k]] }));
    });
  }
  if (/share_by_band$/.test(indicator)) {
    return done(scaled(rows, middle, 1));
  }
  return rows.map((fact, k) => ({ fact, value: middle[k], donors: donors[k] }));
}
const taxTotal = cached(iso3 =>
  sum(facts.filter(fact => fact.iso3 === iso3 && fact.indicator === 'tax_by_type').map(({ value }) => value)));

const fills = file =>
  [...Map.groupBy(by(FILL).filter(fact => fact.file === file && isPlace(fact)), ({ indicator }) => indicator).values()].flatMap(
    rows => perCountry(rows).flatMap(([iso3, own]) => filled({ indicator: own[0].indicator, iso3 }, own)),
  );

/** A guessed tax stays below all that the state takes in, and guessed parts of GDP make 100% with the published ones. */
const PARTS = { household_consumption: 1, government_consumption: 1, investment: 1, exports: 1, imports: -1 };
function withinLimits(found) {
  const guesses = new Map(found.map(entry => [`${entry.fact.iso3}/${entry.fact.indicator}`, entry]));
  return found.map(entry => {
    const { iso3, indicator } = entry.fact;
    const guess = id => guesses.get(`${iso3}/${id}`);
    if (indicator === 'tax_revenue') {
      const takesIn = (valueOf(iso3, 'government_spending') ?? NaN) + (valueOf(iso3, 'government_balance') ?? 0);
      return takesIn > 0 && takesIn < entry.value ? { ...entry, value: takesIn } : entry;
    }
    if (!(indicator in PARTS)) {
      return entry;
    }
    const parts = Object.entries(PARTS).map(([id, sign]) => ({
      id,
      isGuess: Boolean(guess(id)),
      amount: sign * (guess(id)?.value ?? valueOf(iso3, id) ?? NaN),
    }));
    const all = sum(parts.map(({ amount }) => amount));
    if (!guess(indicator) || Math.abs(all - 1) < 0.005) {
      return entry;
    }
    // k times the guessed parts, less the guessed imports over k, make what the published parts leave of 100%.
    const guessed = sum(parts.filter(({ id, isGuess }) => isGuess && id !== 'imports').map(({ amount }) => amount));
    const bought = guess('imports')?.value ?? 0;
    const left = 1 - sum(parts.filter(({ isGuess }) => !isGuess).map(({ amount }) => amount));
    const k = guessed > 0 ? (left + Math.sqrt(left ** 2 + 4 * guessed * bought)) / (2 * guessed) : -bought / left;
    return k >= 0.5 && k <= 1.5 ? { ...entry, value: indicator === 'imports' ? entry.value / k : entry.value * k } : entry;
  });
}

// --- The other methods ----------------------------------------------------------------------------------------

function progressivity() {
  const ratio = cached(category =>
    facts
      .filter(
        fact =>
          fact.indicator === 'tax_share_by_band' &&
          fact.category === category &&
          fact.method_id !== 'm_tax_progressivity' &&
          isPlace(fact),
      )
      .map(fact => ({ iso3: fact.iso3, value: fact.value / valueOf(fact.iso3, 'income_share_by_band', category) })),
  );
  return perCountry(by('m_tax_progressivity').filter(isPlace)).flatMap(([iso3, rows]) => {
    const lent = rows.map(({ category }) => donorsFor(iso3, ratio(category)));
    const raw = rows.map(
      ({ category }, k) => valueOf(iso3, 'income_share_by_band', category) * median(lent[k].map(({ value }) => value)),
    );
    return scaled(rows, raw, 1).map((entry, k) => ({ ...entry, donors: lent[k].length }));
  });
}

/** Each tenth holds a fixed multiple of the one below. The multiple is found by halving. */
function wealth() {
  return perCountry(by('m_wealth_deciles')).flatMap(([iso3, rows]) => {
    const rest = 1 - valueOf(iso3, 'wealth_share_by_band', 'd10');
    const poorest = sum(['d1', 'd2', 'd3', 'd4'].map(band => valueOf(iso3, 'wealth_share_by_band', band)));
    const powers = multiple => Array.from({ length: 9 }, (_, k) => multiple ** (k + 1));
    let low = 1;
    let high = 50;
    for (let k = 0; k < 200; k += 1) {
      const middle = (low + high) / 2;
      const steps = powers(middle);
      if ((rest * sum(steps.slice(0, 4))) / sum(steps) > poorest) {
        low = middle;
      } else {
        high = middle;
      }
    }
    const steps = powers(low);
    return rows.map(fact => ({
      fact,
      value: (rest * steps[Number(fact.category.slice(1)) - 1]) / sum(steps),
      note: 'The split into tenths. The shares of the poorest 40% and the richest 10% are taken from the table, not read again',
    }));
  });
}

/** How often mortgages go bad compared with all loans: the middle of the European countries. */
function europeanRatio() {
  const table = readFileSync('scripts/data/society.ts', 'utf8').matchAll(/^ {2}[A-Z]{3}: \{ eurostat: .*?nplTotal: ([\d.]+), nplMortgage: ([\d.]+)/gm);
  return median([...table].map(([, all, mortgages]) => Number(mortgages) / Number(all)));
}

function society() {
  const european = europeanRatio();
  const men = worldBank('SP.DYN.AMRT.MA');
  const women = worldBank('SP.DYN.AMRT.FE');
  const badLoans = worldBank('FB.AST.NPER.ZS');
  const credit = worldBank('FD.AST.PRVT.GD.ZS');
  const gdp = worldBank('NY.GDP.MKTP.CD');
  const answers = ['fin24ba', 'fin24bb', 'fin24bc', 'fin24bd'].map(code => worldBank(code, '&source=28'));
  const edges = [0, 0.5, 1.5, 2.5, 4];
  const months = shares => {
    const half = sum(shares) / 2;
    let below = 0;
    for (let k = 0; k < shares.length; k += 1) {
      if (below + shares[k] >= half) {
        return edges[k] + ((edges[k + 1] - edges[k]) * (half - below)) / shares[k];
      }
      below += shares[k];
    }
    return NaN;
  };
  const again = 'Input read again at the World Bank';
  const said = 'Worked out from the numbers in the locator, which were not read again at the source';
  const german = valueOf('DEU', 'theft_rate');
  return [
    ...by('working_age_deaths_from_adult_mortality').map(fact => ({
      fact,
      value: (-Math.log(1 - (at(men, fact) + at(women, fact)) / 2000) / 45) * 100_000,
      note: again,
    })),
    ...by('savings_months_findex').map(fact => ({
      fact,
      value: months(answers.map(answer => at(answer, fact))),
      note: again,
    })),
    ...by('mortgage_npl_from_bank_npl').map(fact => ({
      fact,
      value: (at(badLoans, fact) / 100) * european,
      note: `${again}. The European ratio (${european.toFixed(4)}) is the median of the table of the European Banking Authority in scripts/data/society.ts, which was not read again`,
    })),
    ...by('office_loans_from_bank_credit').map(fact => ({
      fact,
      value: (at(credit, fact) / 100) * 0.1585,
      note: `${again}. The European ratio (0.158) was not worked out again`,
    })),
    ...by('business_crime_from_shrink').map(fact => ({
      fact,
      value: (Number(/USD ([\d.]+) bn/.exec(fact.locator)[1]) * 1e9) / at(gdp, fact),
      note: 'GDP read again at the World Bank, the losses taken from the locator',
    })),
    ...by('insured_theft_scaled').map(fact => ({
      fact,
      value:
        valueOf('DEU', 'insured_theft_losses') *
        Math.min(3, Math.max(0.2, valueOf(fact.iso3, 'theft_rate') / german)),
    })),
    ...by('insured_theft_sum').map(fact => ({ fact, value: (350 + 293) / 4_386_940, note: said })),
    ...by('office_loans_eba').map(fact => ({
      fact,
      value:
        (Number(/([\d.]+) bn EUR/.exec(fact.locator)[1]) * 1000) / Number(/\((\d+) m EUR/.exec(fact.locator)[1]),
      note: said,
    })),
    ...by('savings_months_oecd').map(fact => {
      const [three, six] = [...fact.locator.matchAll(/\(([\d.]+)%\)/g)].map(([, share]) => Number(share));
      const line =
        three >= 50
          ? 150 / three
          : six >= 50
            ? 3 + (3 * (50 - three)) / (six - three)
            : 6 + (6 * (50 - six)) / (100 - six);
      return { fact, value: line / 2, note: said };
    }),
    ...peers(),
  ];
}

/** At least three peers: same World Bank region and income, else income, else region. */
function peers() {
  const meta = new Map(
    JSON.parse(fetched('countries.json', 'https://api.worldbank.org/v2/country?format=json&per_page=400'))[1].map(
      ({ id, region, incomeLevel }) => [id, { region: region.id, level: incomeLevel.id }],
    ),
  );
  // Dev 2 entered the empty offices of these two after the first check, so somebody else checks them.
  const isMine = ({ iso3, indicator }) => indicator === 'office_vacancy' && ['BMU', 'CAN'].includes(iso3);
  return by('gap_median_peers').filter(fact => !isMine(fact)).map(fact => {
    const own = meta.get(fact.iso3) ?? {};
    const known = facts.filter(
      other =>
        other.indicator === fact.indicator &&
        other.file === 'society.csv' &&
        other.method_id !== 'gap_median_peers' &&
        other.iso3 !== WORLD,
    );
    const alike = (...parts) =>
      known.filter(({ iso3 }) => parts.every(part => meta.get(iso3)?.[part] === own[part]));
    const used =
      [alike('region', 'level'), alike('level'), alike('region')].find(({ length }) => length >= 3) ?? known;
    return { fact, value: median(used.map(({ value }) => value)), donors: used.length };
  });
}

function support() {
  const reach = new Map(
    parse(
      fetched(
        'ilo_social_assistance.csv',
        'https://rplumber.ilo.org/data/indicator/?id=SDG_0131_SEX_SOC_RT_A&sex=SEX_T&classif1=SOC_CONTIG_VULN&format=.csv',
      ),
    ).map(row => [`${row.ref_area}/${row.time}`, Number(row.obs_value)]),
  );
  const perHead = worldBank('NY.GDP.PCAP.CD');
  const covered = by('assistance_coverage').filter(fact => at(reach, fact) !== undefined);
  const enough = covered.filter(({ value }) => value > 0).map(fact => at(reach, fact));
  const modelled = facts
    .filter(fact => fact.indicator === 'assistance_replacement' && !fact.method_id)
    .map(({ iso3, value }) => ({ value, perHead: perHead.get(`${iso3}/2025`) ?? Infinity }))
    .sort((a, b) => a.perHead - b.perHead);
  const poorest = median(modelled.slice(0, 5).map(({ value }) => value));
  return [
    ...by('assistance_coverage').map(fact => ({
      fact,
      value: Math.min(1, (at(reach, fact) ?? median(enough)) / 100) * 0.66,
      note:
        at(reach, fact) === undefined
          ? 'No ILO figure: the median reach of the countries that have a scheme'
          : 'Reach read again at the ILO. The share of eligible people who claim (66%) was not read again',
    })),
    ...by('assistance_none').map(fact => ({
      fact,
      value: at(reach, fact) < 5 ? 0 : NaN,
      note: 'Reach read again at the ILO: under 5%',
    })),
    ...by('assistance_poorest_peers').map(fact => ({
      fact,
      value: poorest,
      note: 'GDP per head read again at the World Bank',
    })),
  ];
}

function world() {
  const weights = cached(
    name =>
      new Map(facts.filter(({ indicator, category }) => indicator === name && !category).map(fact => [fact.iso3, fact.value])),
  );
  const mean = (fact, weight) => {
    const used = facts.filter(
      other =>
        other.indicator === fact.indicator &&
        other.category === fact.category &&
        isPlace(other) &&
        weights(weight).has(other.iso3),
    );
    const heavy = other => weights(weight).get(other.iso3);
    return { fact, value: sum(used.map(other => other.value * heavy(other))) / sum(used.map(heavy)), donors: used.length };
  };
  return [
    ...by('world_weighted_mean').map(fact => mean(fact, /weighted by (\w+)/.exec(fact.locator)[1])),
    ...by('m_world_weighted').map(fact => mean(fact, 'gdp')),
    ...by('m_world_workforce').map(fact => mean(fact, 'employment')),
    ...by('taiwan_from_peers').map(fact => ({
      fact,
      value: median(
        ['KOR', 'JPN', 'SGP', 'HKG'].map(iso3 => valueOf(iso3, fact.indicator)).filter(value => value !== undefined),
      ),
    })),
  ];
}

// Our kinds of business in the groups of the OECD's table T0101, and those in the three parts of the World Bank.
const GROUP = Object.fromEntries(
  Object.entries({
    A: 'agri',
    BDE: 'mining utilities',
    C: 'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh',
    F: 'construction',
    GTI: 'wholesale retail transport logistics hotels food_service',
    J: 'info_comms',
    K: 'banking insurance',
    L: 'real_estate',
    M_N: 'legal_account prof_other admin_support',
    OTQ: 'public_admin education health social_care',
    RTU: 'arts_sport personal_household',
  }).flatMap(([group, kinds]) => kinds.split(' ').map(kind => [kind, group])),
);
const PART = { A: 'NV.AGR.TOTL.ZS', BDE: 'NV.IND.TOTL.ZS', C: 'NV.IND.TOTL.ZS', F: 'NV.IND.TOTL.ZS' };
const partOf = ({ category }) => PART[GROUP[category]] ?? 'NV.SRV.TOTL.ZS';
/** Codes that a source publishes for several of our kinds of business. Law and consulting share theirs with measured parts, so they are left out. */
const TOGETHER = Object.fromEntries(
  Object.entries({
    I: 'hotels food_service',
    Q: 'health social_care',
    C: 'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh',
    G: 'wholesale retail',
    H: 'transport logistics',
    K: 'banking insurance',
  }).flatMap(([group, kinds]) => kinds.split(' ').map(kind => [kind, group])),
);
const workers = ({ iso3, category }) => valueOf(iso3, 'employment_by_sector', category);

/** How much more or less a group makes per worker than the country: the middle of the countries in the OECD's table. */
function productivity() {
  const table = (name, item) =>
    parse(
      fetched(
        name,
        `https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NAMAIN10@DF_TABLE1_OUTPUT,/A....${item}....XDC.V..?startPeriod=2015`,
        'application/vnd.sdmx.data+csv',
      ),
    ).filter(row => row.TABLE_IDENTIFIER === 'T0101' && row.TRANSFORMATION === 'N' && row.OBS_VALUE !== '');
  const gdp = new Map(table('oecd_gdp.csv', 'B1GQ').map(row => [`${row.REF_AREA}/${row.TIME_PERIOD}`, Number(row.OBS_VALUE)]));
  const groups = [...new Set(Object.values(GROUP))];
  const newest = new Map();
  for (const [key, rows] of Map.groupBy(table('oecd_value_added.csv', 'B1G'), row => `${row.REF_AREA}/${row.TIME_PERIOD}`)) {
    const [iso3, year] = key.split('/');
    const made = Object.fromEntries(rows.map(row => [row.ACTIVITY, Number(row.OBS_VALUE)]));
    made.BDE ??= made.BTE - made.C;
    const isWhole = groups.every(group => Number.isFinite(made[group]));
    if (isWhole && gdp.has(key) && countries.has(iso3) && iso3 !== WORLD && !(newest.get(iso3)?.year > year)) {
      newest.set(iso3, { year, made, all: gdp.get(key) });
    }
  }
  return Object.fromEntries(
    groups.map(group => {
      const kinds = Object.keys(GROUP).filter(kind => GROUP[kind] === group);
      const ratios = [...newest].flatMap(([iso3, { made, all }]) => {
        const share = sum(kinds.map(kind => valueOf(iso3, 'employment_by_sector', kind) ?? NaN));
        return share > 0.002 ? [made[group] / all / share] : [];
      });
      return [group, median(ratios)];
    }),
  );
}

/** Value added by kind of business where the publishers don't give it. */
function sectors() {
  const rows = facts.filter(fact => fact.indicator === 'sector_value_added' && isPlace(fact));
  const own = rows.filter(({ source_id: source }) => source !== 'ours_fill');
  const lenders = Map.groupBy(
    own.filter(({ value, quality }) => value > 0 && quality === 'measured'),
    ({ category }) => category,
  );
  const typical = median([...Map.groupBy(own, ({ iso3 }) => iso3).values()].map(list => sum(list.map(({ value }) => value))));
  const relative = productivity();
  const parts = cached(worldBank);
  const guessed = perCountry(rows).flatMap(([iso3, list]) => {
    const isOurs = ({ method_id: method }) => method === FILL || method === 'm_sector_estimate';
    const estimates = list.filter(({ method_id: method }) => method === 'm_sector_estimate');
    const weight = fact => workers(fact) * relative[GROUP[fact.category]];
    const raw = list.filter(isOurs).map(fact => {
      if (fact.method_id === FILL) {
        const donors = donorsFor(iso3, lenders.get(fact.category));
        return { fact, value: median(donors.map(({ value }) => value)), donors: donors.length };
      }
      const alike = estimates.filter(other => partOf(other) === partOf(fact));
      return { fact, value: ((at(parts(partOf(fact)), fact) / 100) * weight(fact)) / sum(alike.map(weight)) };
    });
    // A country without any figure of its own is scaled to what the kinds of business typically add up to.
    const scale = list.every(isOurs) ? typical / sum(raw.map(({ value }) => value)) : 1;
    return raw.map(entry => ({ ...entry, value: entry.value * scale }));
  });
  const shared = by('m_sector_split').flatMap(fact => {
    const group = (fact.source_id === 'oecd_namain10' ? GROUP : TOGETHER)[fact.category];
    return group ? [{ fact, group: `${fact.iso3}/${group}` }] : [];
  });
  const split = [...Map.groupBy(shared, ({ group }) => group).values()].flatMap(list => {
    const [made, people] = [sum(list.map(({ fact }) => fact.value)), sum(list.map(({ fact }) => workers(fact)))];
    return list.map(({ fact }) => ({
      fact,
      value: (made * workers(fact)) / people,
      note: 'The split inside the group, by the people who work there. The value added of the group was not read again',
    }));
  });
  return [...guessed, ...split];
}

// Dev 2 changed these exporters (another year), so somebody else checks them.
const CHANGED = 'AFG ASM ERI GRL GUM SMR SSD SYR TWN YEM'.split(' ');

// These were read again by job-shock-review-2.
const READ =
  'BGD BLR COD COM CUW DZA FRO GIN GNQ HTI KIR KNA LCA MLI MNE NCL PLW PNG PYF ROU RUS SLB SLE SOM SRB SXM TCD TKM TLS TON TUV VEN VUT'.split(
    ' ',
  );

/** Exports to each partner over the GDP of the exporter, in the same year. */
function trade() {
  // A large file: only its first columns are read, and nothing in them is quoted.
  const dollars = new Map();
  const file = fetched(
    'imts_all.csv',
    'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,IMTS/*.XG_FOB_USD+MG_CIF_USD.*.A?startPeriod=2021&endPeriod=2025',
    'application/vnd.sdmx.data+csv;version=1.0.0',
  );
  for (const [, from, to, year, value] of file.matchAll(/^[^,]*,([^,]*),XG_FOB_USD,([^,]*),A,(\d+),([^,]+),/gm)) {
    dollars.set([from, to, year].join('/'), Number(value));
  }
  const sent = facts.filter(fact => fact.indicator === 'exports_to' && ![...CHANGED, ...READ].includes(fact.iso3));
  return perCountry(sent).flatMap(([iso3, list]) => {
    const raw = list.map(
      ({ category, year }) => (dollars.get([iso3, category, year].join('/')) ?? NaN) / valueOf(iso3, 'gdp'),
    );
    const isScaled = list.some(({ method_id: method }) => method === 'm_trade_scaled');
    const all = sum(raw);
    return list.map((fact, k) => ({
      fact,
      value: isScaled ? (raw[k] * valueOf(iso3, 'exports')) / all : raw[k],
      note: isScaled
        ? 'Exports read again at the IMF. Scaled so that the partners shown, not all partners, add up to all exports'
        : 'Exports read again at the IMF, divided by our GDP',
    }));
  });
}

// Which codes of the OECD's revenue table make up each kind of tax; a minus takes one away.
const TAXES = {
  income: ['1100'],
  profit: ['1200'],
  social: ['2000'],
  property: ['4000'],
  consumption: ['5000', '-5123', '-5124'],
  trade: ['5123', '5124'],
  // Income taxes that aren't split: all of them (1000) without those of people and of companies.
  other: ['3000', '6000', '1000', '-1100', '-1200'],
};

// Dev 2 changed the taxes of these, so somebody else checks them.
const MENDED = 'BWA CUB ECU GRC HRV NRU PAK SLE'.split(' ');

/** Taxes by kind over GDP, read again at the OECD: all levels of government together. */
function taxes() {
  const file = fetched(
    'tax.csv',
    'https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,DSD_REV_COMP_GLOBAL@DF_RSGLOBAL/all?startPeriod=2020&dimensionAtObservation=AllDimensions',
    'application/vnd.sdmx.data+csv',
  );
  const shares = new Map();
  for (const [, iso3, code, year, value] of file.matchAll(
    /^[^,]*,([^,]*),TAX_REV,S13,T_(\d+),_T,PT_B1GQ,A,(\d+),([^,]*),/gm,
  )) {
    shares.set([iso3, code, year].join('/'), value === '' ? undefined : Number(value) / 100);
  }
  return facts
    .filter(fact => fact.indicator === 'tax_by_type' && fact.source_id === 'oecd_rs_global' && fact.method_id !== 'm_tax_unsplit' && !MENDED.includes(fact.iso3))
    .map(fact => {
      const codes = TAXES[fact.category];
      const keyOf = code => [fact.iso3, code.replace('-', ''), fact.year].join('/');
      const share = code => shares.get(keyOf(code)) ?? 0;
      const value = sum(codes.map(code => (code.startsWith('-') ? -1 : 1) * share(code)));
      if (codes.some(code => shares.get(keyOf(code)) !== undefined)) {
        return { fact, value, note: 'Read again at the OECD and added up by us' };
      }
      // Nothing published. That is none only if the group it belongs to is complete without it.
      const isEmpty = codes.some(code => shares.has(keyOf(code)));
      const rest = { income: '1000', profit: '1000', trade: '5000', property: '' }[fact.category];
      if (isEmpty || rest === '' || (rest && share(rest) > 0)) {
        return {
          fact,
          value: NaN,
          note: 'The OECD has no figure of its own for this kind of tax in this year, so it is unknown and not zero',
        };
      }
      return { fact, value, note: 'The OECD has no such tax for this country, and its total adds up without it' };
    });
}

/** Where households get their income and who pays the taxes on it, by fifth, read again at the OECD. */
function incomes() {
  const amounts = new Map();
  for (const row of parse(
    fetched(
      'dna_income.csv',
      'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_EGDNA_INC_INC@DF_INC_INC/all?startPeriod=2012&dimensionAtObservation=AllDimensions',
      'application/vnd.sdmx.data+csv',
    ),
  )) {
    if (row.UNIT_MEASURE === 'XDC' && row.INSTR_ASSET === '_Z' && row.OBS_VALUE !== '') {
      const key = [row.REF_AREA, row.TIME_PERIOD, row.INCOME_GROUP, row.ACCOUNTING_ENTRY, row.TRANSACTION];
      amounts.set(key.join('/'), Number(row.OBS_VALUE));
    }
  }
  const note = 'Read again at the OECD: the amounts of the fifth in national currency';
  const listed = facts.filter(
    fact =>
      fact.method_id === 'm_quintile_to_decile' &&
      ['income_source_by_band', 'tax_share_by_band'].includes(fact.indicator),
  );
  return listed.map(fact => {
    const [band, source] = fact.category.split('|');
    const fifth = Math.ceil(Number(band.slice(1)) / 2);
    const amount = (item, group = fifth) => amounts.get([fact.iso3, fact.year, `QG${group}`, item].join('/'));
    if (fact.indicator === 'tax_share_by_band') {
      // Both tenths pay the same rate, so the taxes of the fifth are shared by their income.
      const earns = tenth => valueOf(fact.iso3, 'income_share_by_band', `d${tenth}`);
      const part = earns(Number(band.slice(1))) / (earns(2 * fifth - 1) + earns(2 * fifth));
      const all = sum([1, 2, 3, 4, 5].map(group => amount('D/D5', group)));
      return { fact, value: (amount('D/D5') / all) * part, note };
    }
    const together = amount('B/B3G') === undefined ? amount('B/B2A3G') : undefined;
    const parts = {
      wages: amount('C/D1'),
      self_employment: amount('B/B3G') ?? 0,
      capital: (amount('B/B2G') ?? together ?? 0) + (amount('C/D4') ?? amount('N/D4') ?? 0),
      benefits: amount('C/D62'),
    };
    return { fact, value: parts[source] / sum(Object.values(parts)), note };
  });
}

/** Which topic covers which facts. */
const TOPICS = {
  society,
  support,
  world,
  wealth,
  sectors,
  trade,
  taxes,
  incomes,
  tax_shares: progressivity,
  band_fill: () => fills('economy_band_fill.csv'),
  filled: () => withinLimits(fills('economy_filled.csv')),
  sector_exports: () => fills('economy_sector_exports.csv'),
  // Dev 2 built the household shares: somebody else checks what follows from them.
  sector_households: () => fills('economy_sector_households.csv'),
};

// --- What came out --------------------------------------------------------------------------------------------

const quote = text => (/[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text);
const HEAD =
  'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note';
const difference = ({ fact, value }) => (value === 0 ? (fact.value === 0 ? 0 : 100) : (fact.value / value - 1) * 100);
const isSame = ({ fact, value }) => Number.isFinite(value) && agrees(fact, value);

function rowsFor(found) {
  const line = (fact, category, value, off, result, note) =>
    [fact.iso3, fact.indicator, category, 'recalculated', '', value, off, result, WHO, DAY, note].map(quote).join(',');
  return [...Map.groupBy(found, ({ fact }) => `${fact.iso3}/${fact.indicator}`)].flatMap(([, list]) => {
    const { iso3, indicator } = list[0].fact;
    const whole = facts.filter(fact => fact.iso3 === iso3 && fact.indicator === indicator).length;
    const notes = [...new Set(list.map(({ note }) => note ?? '').filter(Boolean))].join('. ');
    const end = notes ? `. ${notes}` : '';
    const single = entry =>
      line(
        entry.fact,
        entry.fact.category,
        Number.isFinite(entry.value) ? String(Number(entry.value.toPrecision(6))) : '',
        Number.isFinite(entry.value) ? difference(entry).toFixed(2) : '',
        isSame(entry) ? 'agrees' : 'differs_open',
        `Worked out again from the words of the method by someone who did not enter it${entry.note ? `. ${entry.note}` : ''}`,
      );
    // One row for all only if it really is all: an empty category counts for every number of this country and indicator.
    if (list.length < 2 || list.length < whole || !list.every(isSame)) {
      return list.map(single);
    }
    const most = Math.max(...list.map(entry => Math.abs(difference(entry))));
    return [
      line(
        list[0].fact,
        '',
        '',
        most.toFixed(2),
        'agrees',
        `${list.length} numbers worked out again from the words of the method by someone who did not enter them, largest difference ${most.toFixed(2)}%${end}`,
      ),
    ];
  });
}

const asked = process.argv.slice(2);
const isDry = asked.includes('--dry');
const topics = asked.filter(name => name in TOPICS);
for (const topic of topics.length > 0 ? topics : Object.keys(TOPICS)) {
  const found = TOPICS[topic]();
  const off = found.filter(entry => !isSame(entry));
  const counted = found.filter(({ fact, donors }) => donors !== undefined && Number.isFinite(donorsSaid(fact)));
  const miscounted = counted.filter(({ fact, donors }) => donorsSaid(fact) !== donors);
  const far = off.filter(entry => !(Math.abs(difference(entry)) <= 10));
  console.log(
    `${topic}: ${found.length - off.length} of ${found.length} agree, ${far.length} are off by more than 10%, number of donors as said ${counted.length - miscounted.length} of ${counted.length}`,
  );
  for (const [indicator, list] of Map.groupBy(off, ({ fact }) => fact.indicator)) {
    const worst = list.sort((a, b) => Math.abs(difference(b)) - Math.abs(difference(a)))[0];
    console.log(
      `   ${indicator}: ${list.length} off, worst ${worst.fact.iso3} ${worst.fact.category} ${worst.fact.text}, by the method ${worst.value.toPrecision(5)} (${worst.fact.locator.slice(0, 90)})`,
    );
  }
  if (!isDry) {
    writeFileSync(`data/checks/again_dev2_${topic}.csv`, `${[HEAD, ...rowsFor(found)].join('\n')}\n`);
  }
}
