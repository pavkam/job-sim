// Reprice stocks, separately for creditors and borrowers. Each four-element vector is in
// home (only when distinct), dollars, euros, then other money. Leave gold out of COFER.
import assert from 'node:assert/strict';
import { readTable, parseLine } from './csv.mjs';
import { json, raw } from './finance-data.mjs';
import { total, key } from './review-edition.mjs';
const folder = 'currency_shares/';
const keys = ['own', 'USD', 'EUR', 'other'];
const index = code => (keys.includes(code) ? keys.indexOf(code) : 3);
const named = { AUS: 'AUD', CHN: 'CNY', CAN: 'CAD', GBR: 'GBP', JPN: 'JPY', CHE: 'CHF' };
const four = x => Number(x.toPrecision(4));
const unit = i => keys.map((_, k) => Number(k === i));
const lower = values => values.toSorted((a, b) => a - b)[Math.ceil(values.length / 2) - 1];

export function positive(amounts) {
  assert.equal(amounts.length, 4);
  assert(amounts.every(Number.isFinite));
  const mass = total(amounts.map(x => Math.max(0, x)));
  return mass > 0 ? amounts.map(x => Math.max(0, x) / mass) : undefined;
}
export function combine(lines) {
  const sums = [0, 0, 0, 0];
  for (const [amount, shares] of lines) {
    assert(
      Number.isFinite(amount) &&
        amount >= 0 &&
        shares.length === 4 &&
        Math.abs(total(shares) - 1) < 1e-8,
    );
    shares.forEach((v, i) => (sums[i] += v * amount));
  }
  return positive(sums);
}
const medians = (rows, ignoreHome = false) =>
  positive(keys.map((_, i) => (!i && ignoreHome ? 0 : lower(rows.map(line => line[i])))));
// The imported edition (de7b6f096) predates six additions to the map and two more currency regimes.
const added = new Set(['GIB', 'GLP', 'GUF', 'MTQ', 'REU', 'TKL']);
const countries = new Map(
  readTable('data/taxonomy/countries.csv')
    .filter(p => !added.has(p.iso3))
    .map(p => [p.iso3, p.income_level]),
);
function currency(r) {
  const own = new Map();
  for (const f of r.facts.filter(
    f => f.indicator === 'monetary_regime' && !['PYF', 'NCL'].includes(f.iso3),
  )) {
    const [kind, anchor, union] = f.category.split('|');
    own.set(f.iso3, union === 'EMU' ? 'EUR' : kind === 'dollarised' ? anchor : 'own');
  }
  for (const iso of 'USA BMU CYM VGB TCA PRI VIR GUM MHL FSM PLW'.split(' ')) {
    own.set(iso, 'USD');
  }
  return own;
}

// Tall archived extracts contain numerous columns of repeated metadata. Retain the requested keys only.
function series(file, select) {
  const [head, ...lines] = raw(folder + file + '.csv')
    .trimEnd()
    .split(/\r?\n/);
  const names = parseLine(head);
  const by = new Map();
  for (const line of lines) {
    const values = line.split(',');
    const read = field => values[names.indexOf(field)];
    const amount = read('OBS_VALUE');
    if (!amount) {
      continue;
    }
    const pair = select(read);
    if (!pair) {
      continue;
    }
    const [dimension, label] = pair;
    assert(label && dimension && Number.isFinite(+amount));
    const group = read('COUNTRY') + '/' + dimension;
    const years = by.get(group) ?? new Map();
    const year = read('TIME_PERIOD');
    const cells = years.get(year) ?? {};
    assert(!Object.hasOwn(cells, label), [file, group, year, label].join('/'));
    cells[label] = +amount;
    years.set(year, cells);
    by.set(group, years);
  }
  return (iso, what) =>
    [...(by.get(iso + '/' + what) ?? [])].sort(([a], [b]) => b.localeCompare(a));
}
function domestic() {
  const pairs = new Map();
  for (const type of ['DC', 'FC']) {
    const rows = json(folder + 'qeds_' + type + '.json').source.data;
    for (const p of rows) {
      const keys = Object.fromEntries(p.variable.map(v => [v.concept, v.id]));
      const quarter = keys.Time.slice(2);
      if (p.value === null || quarter < '2023') {
        continue;
      }
      const byQuarter = pairs.get(keys.Country) ?? {};
      (byQuarter[quarter] ??= {})[type] = p.value;
      pairs.set(keys.Country, byQuarter);
    }
  }
  return iso => {
    const rows = pairs.get(iso) ?? {};
    const latest = Object.keys(rows)
      .sort()
      .reverse()
      .find(q => rows[q].DC + rows[q].FC > 0);
    if (latest) {
      return rows[latest].DC / (rows[latest].DC + rows[latest].FC);
    }
  };
}

export function identified(q, home) {
  const local = index(home);
  if (
    !(q._T > 0) ||
    ['USD', 'EUR'].some(k => q[k] === undefined && !(k === home && q.XDC !== undefined))
  ) {
    return;
  }
  if (total(['XDC', 'USD', 'EUR', 'JPY', 'OTHC'].map(k => q[k] ?? 0)) < 0.9 * q._T) {
    return;
  }
  const amounts = [0, q.USD ?? 0, q.EUR ?? 0, 0];
  const at = local === 1 || local === 2 ? local : 0;
  amounts[at] = Math.max(amounts[at], q.XDC ?? 0);
  amounts[3] = q._T - total(amounts);
  return positive(amounts);
}
function positions(r, home, isos) {
  const cc = series('iipcc', v =>
    v('UNIT') === 'USD' && /^D[CL]NRES_DIC$/.test(v('INDICATOR'))
      ? [v('BOP_ACCOUNTING_ENTRY'), v('CURRENCY')]
      : undefined,
  );
  const wb = domestic();
  const available = (iso, side) =>
    cc(iso, side)
      .map(([, q]) => identified(q, home.get(iso)))
      .find(Boolean);
  const buckets = new Map();
  const group = iso => (home.get(iso) === 'EUR' ? 'EUR' : countries.get(iso));
  const fallback = 'Lower-middle income';
  const debts = new Map();
  const collect = (name, value) => {
    const list = buckets.get(name) ?? [];
    list.push(value);
    buckets.set(name, list);
  };
  for (const iso of isos) {
    const owed = available(iso, 'L_P'),
      owned = available(iso, 'A_P');
    const last = cc(iso, 'L_P')[0]?.[1];
    const local =
      wb(iso) ?? (last?._T > 0 && last.XDC !== undefined ? last.XDC / last._T : undefined);
    const publicDebt = keys.map(
      k => +r.known(iso, 'state_foreign_debt_in_currency', k)?.value || 0,
    );
    const treasury = positive(publicDebt);
    debts.set(iso, { owed, owned, local, treasury });
    if (!countries.has(iso)) {
      continue;
    }
    const level = countries.get(iso);
    if (home.get(iso) === 'own') {
      if ((owed?.[0] ?? local) !== undefined) {
        collect('own/' + level, owed?.[0] ?? local);
      }
      if (owned) {
        collect('asset/' + level, owned);
      }
    }
    const donor = owed ?? treasury;
    if (donor) {
      collect(
        'other/' + group(iso),
        group(iso) === 'EUR' ? donor : (positive([0, ...donor.slice(1)]) ?? unit(3)),
      );
    }
  }
  const reliable = level => (buckets.get('own/' + level)?.length >= 5 ? level : fallback);
  const peers = (name, level) =>
    buckets.get(name + '/' + level) ??
    buckets.get(name + '/' + fallback) ??
    [...buckets].filter(([k]) => k.startsWith(name + '/')).flatMap(([, rows]) => rows);
  return (iso, side) => {
    const { owed, owned, local, treasury } = debts.get(iso);
    const level = countries.get(iso);
    if (side === 'A_P') {
      return owned ?? medians(peers('asset', level), true);
    }
    if (owed) {
      return owed;
    }
    const base = treasury ?? medians(peers('other', group(iso)));
    const i = index(home.get(iso));
    if ((i === 1 || i === 2) && local === undefined) {
      return base;
    }
    const share = local ?? lower(peers('own', reliable(level)));
    const rest =
      positive(base.map((v, k) => (k === 0 || ((i === 1 || i === 2) && k === i) ? 0 : v))) ??
      unit(3);
    return combine([
      [share, unit(i)],
      [1 - share, rest],
    ]);
  };
}

function foreignEquities(home) {
  const byMoney = series('pip_cur', v =>
    v('INDICATOR')
      .split('_')
      .filter((_, i) => i === 1 || i === 3),
  );
  const byIssuer = series('pip_cp', v =>
    v('INDICATOR').startsWith('P_F51_') ? ['F51', v('COUNTERPART_COUNTRY')] : undefined,
  );
  const byOwner = series('dip_out', v => [v('DV_TYPE'), v('COUNTERPART_COUNTRY')]);
  function byPlace(iso, source) {
    for (const [, row] of source) {
      const amounts = [0, 0, 0, 0];
      for (const [place, n] of Object.entries(row)) {
        if (
          n > 0 &&
          place !== iso &&
          /^[A-Z]{3}$/.test(place) &&
          (countries.has(place) || home.has(place))
        ) {
          const code = home.get(place);
          amounts[code === 'USD' ? 1 : code === 'EUR' ? 2 : 3] += n;
        }
      }
      const mix = positive(amounts);
      if (mix) {
        return mix;
      }
    }
  }
  const denominated = (iso, kind) => {
    const pair = byMoney(iso, kind).find(([, x]) => x.USD !== undefined && x.EUR !== undefined);
    if (!pair) {
      return;
    }
    const amounts = [0, 0, 0, 0];
    for (const [code, x] of Object.entries(pair[1])) {
      amounts[code === named[iso] ? 0 : index(code)] += x;
    }
    return positive(amounts);
  };
  return iso => ({
    direct: byPlace(iso, byOwner(iso, 'O')) ?? byPlace(iso, byOwner(iso, 'SCC')),
    shares: denominated(iso, 'F51') ?? byPlace(iso, byIssuer(iso, 'F51')),
    bonds: denominated(iso, 'F3'),
  });
}
function reserves(r, home) {
  const cofer = series('cofer', v =>
    v('TYPE_OF_TRANSFORMATION') === 'SHRO_PT' && v('INDICATOR') === 'AFXRA'
      ? ['shares', v('FXR_CURRENCY').slice(3)]
      : undefined,
  );
  const [q, data] = cofer('G001', 'shares').find(([, row]) => row.USD && row.EUR);
  const currency = Object.entries(data).filter(([name]) => name !== 'T');
  assert(Math.abs(total(currency.map(([, p]) => p)) - 100) < 1e-6);
  for (const f of r.facts.filter(
    p => p.indicator === 'reserve_currency_share' && r.state(p) !== 'current',
  )) {
    assert(f.locator.includes(q));
    const part =
      f.category === 'other'
        ? total(['AUD', 'CAD', 'CHF', 'OTHC'].map(k => data[k]))
        : data[f.category];
    r.add(
      f,
      +(part / 100).toPrecision(6),
      'COFER AFXRA, SHRO_PT, ' +
        q +
        '. The six shares reconcile to 100 percent before rounding. Gold excluded.',
    );
  }
  const latest = kind => {
    const pairs = json(folder + 'FI.RES.' + kind + '.CD.json')[1].filter(p => p.value > 0);
    return Map.groupBy(pairs, p => p.countryiso3code);
  };
  const all = latest('TOTL'),
    ex = latest('XGLD');
  return iso => {
    const values = [0, 0, 0, 0];
    for (const [code, n] of currency) {
      if (code !== (named[iso] ?? home.get(iso))) {
        values[index(code)] += n;
      }
    }
    const gross = all.get(iso)?.[0],
      forex = ex.get(iso)?.[0];
    const gold = gross && forex ? Math.max(0, 1 - forex.value / gross.value) : 0;
    return combine([
      [gold, unit(3)],
      [1 - gold, positive(values)],
    ]);
  };
}

function split(r) {
  const home = currency(r);
  const stock = series('iip_split', v => [v('BOP_ACCOUNTING_ENTRY'), v('INDICATOR')]);
  const universe = new Set(readTable('data/raw/' + folder + 'iip_split.csv').map(p => p.COUNTRY));
  const loans = positions(r, home, universe);
  const portfolio = foreignEquities(home);
  const reserve = reserves(r, home);
  const selected = r.facts.filter(x => x.source_id === 'imf_iip_split' && r.state(x) !== 'current');
  const sets = Map.groupBy(selected, f => f.iso3 + '/' + f.indicator);
  for (const group of sets.values()) {
    const { iso3, indicator } = group[0];
    const asset = indicator === 'foreign_owned_in_currency',
      side = asset ? 'A_P' : 'L_P';
    const [year, p] = stock(iso3, side).find(
      ([, x]) => x.O !== undefined && (x.D !== undefined || x.D_F5 !== undefined),
    );
    const pos = x => Math.max(0, x ?? 0);
    const related = pos(p.D_FL);
    const direct = pos(p.D_F5 ?? (p.D ?? 0) - related),
      shares = pos(p.P_F5_MV),
      bonds = pos(p.P_F3_MV);
    const debt = loans(iso3, side);
    const external = asset ? portfolio(iso3) : undefined;
    const parts = asset
      ? [
          [related + pos(p.O), debt],
          [direct, external.direct ?? debt],
          [shares, external.shares ?? debt],
          [bonds, external.bonds ?? debt],
          [pos(p.R), reserve(iso3)],
        ]
      : [
          [related + pos(p.O) + bonds, debt],
          [shares + direct, unit(index(home.get(iso3)))],
        ];
    const amounts = combine(parts);
    for (const f of group) {
      assert.equal(f.year, year, key(f));
      r.add(
        f,
        four(amounts[index(f.category)]),
        asset
          ? 'Rebuilt the asset side. Split direct loans from equity, priced portfolio shares and bonds separately and removed the issuing currency from reserves. Gold enters other money. Currency shares and issuer proxies can be from a different year.'
          : 'Rebuilt liabilities. Equity in home money, debt securities, direct loans and other debt at the debt mix. Checked the domestic share and the named currencies separately. The split by government debt is a proxy where the full table is missing.',
      );
    }
  }
}

function allDebt(r) {
  const data = readTable('data/raw/debt_holders/iipcc.csv').filter(
    p =>
      p.BOP_ACCOUNTING_ENTRY === 'L_P' &&
      p.INDICATOR === 'DLNRES_DIC' &&
      p.UNIT === 'USD' &&
      p.FREQUENCY === 'A' &&
      p.OBS_VALUE !== '',
  );
  const lookup = Map.groupBy(data, p => p.COUNTRY + '/' + p.TIME_PERIOD);
  const euro =
    'AND AUT BEL CYP DEU ESP EST FIN FRA GRC HRV IRL ITA LTU LUX LVA MLT MNE NLD PRT SVK SVN XKX'.split(
      ' ',
    );
  const dollar = 'ECU FSM MHL PLW SLV TLS USA'.split(' ');
  for (const f of r.facts.filter(
    f => f.indicator === 'foreign_debt_in_currency' && r.state(f) !== 'current',
  )) {
    const home = euro.includes(f.iso3) ? 'EUR' : dollar.includes(f.iso3) ? 'USD' : 'own';
    const sample = Object.fromEntries(
      lookup.get(f.iso3 + '/' + f.year).map(p => [p.CURRENCY, +p.OBS_VALUE]),
    );
    assert(sample._T > 0 && sample.XDC !== undefined);
    const shares = { [home]: sample.XDC / sample._T };
    for (const c of ['USD', 'EUR']) {
      if (c !== home && sample[c] !== undefined) {
        shares[c] = sample[c] / sample._T;
      }
    }
    shares.other = 1 - total(Object.values(shares));
    r.add(
      f,
      four(shares[f.category]),
      'IIPCC, liabilities to nonresidents in the observation year. XDC counts once where home money is the dollar or euro. Unallocated and unnamed currencies remain together. Excludes ownership of shares.',
    );
  }
}
export function confirm(r) {
  allDebt(r);
  split(r);
}
