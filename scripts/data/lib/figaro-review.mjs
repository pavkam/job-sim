// Separate re-read of Eurostat's sparse JSON-stat tables, OECD TiVA and UN expenditure data.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { parseLine, readTable } from './csv.mjs';
import { total, middle } from './review-edition.mjs';

export const machines = ['machine_import_share', 'machine_export_share'];
export const demand = [
  'consumption_import_share',
  'investment',
  'government_consumption',
  'exports',
  'imports',
];

function codes() {
  const [, countries] = JSON.parse(readFileSync('data/raw/tourism/countries.json'));
  const iso = new Map(countries.filter(c => c.region.id !== 'NA').map(c => [c.iso2Code, c.id]));
  iso.set('UK', 'GBR');
  iso.set('EL', 'GRC');
  const high = new Set(countries.filter(c => c.incomeLevel.id === 'HIC').map(c => c.id));
  high.add('TWN');
  return { iso, high };
}

export function table(j, destination, year) {
  assert.equal(j.source, 'ESTAT');
  const axes = Object.fromEntries(
    j.id.map((name, i) => {
      const codes = [];
      for (const [code, index] of Object.entries(j.dimension[name].category.index)) {
        codes[index] = code;
      }
      assert.equal(codes.length, j.size[i]);
      const stride = j.size.slice(i + 1).reduce((a, b) => a * b, 1);
      return [name, { codes, at: k => codes[Math.floor(k / stride) % codes.length] }];
    }),
  );
  for (const [name, value] of Object.entries({
    c_dest: destination,
    time: year,
    unit: 'MIO_EUR',
    freq: 'A',
  })) {
    assert.deepEqual(axes[name].codes, [value], name);
  }
  const { ind_ava, ind_use, c_orig } = axes;
  const visit = fn => {
    for (const [k, v] of Object.entries(j.value)) {
      assert(Number.isFinite(v));
      fn(ind_ava.at(+k), ind_use.at(+k), c_orig.at(+k), v);
    }
  };
  return { supply: ind_ava.codes, uses: ind_use.codes, visit };
}

export function machineReview({ facts, add }) {
  const { iso, high } = codes();
  const folder = 'data/raw/machine_imports/';
  const imported = new Map(),
    sales = new Map();
  for (const path of readdirSync(folder).filter(f => f.endsWith('_2023.json'))) {
    const dest = path.split('_2023')[0];
    const input = table(JSON.parse(readFileSync(folder + path)), dest, '2023');
    assert.deepEqual(input.supply.toSorted(), ['C26', 'C28', 'J62_63']);
    assert.equal(input.uses.length, 69);
    let all = 0,
      foreign = 0;
    input.visit((_p, _u, origin, v) => {
      all += v;
      if (origin === 'DOM' || origin === dest) {
        return;
      }
      foreign += v;
      sales.set(origin, (sales.get(origin) ?? 0) + v);
    });
    if (dest === 'WRL_REST') {
      continue;
    }
    assert(iso.has(dest) && all > foreign && foreign > 0);
    imported.set(iso.get(dest), foreign / all);
  }
  assert.equal(imported.size, 49);
  assert.equal(sales.size, 50);
  const sum = total([...sales.values()]);
  const groups = Map.groupBy([...imported], ([iso3]) => high.has(iso3));
  assert.equal(groups.get(true).length, 37);
  for (const f of facts.filter(f => machines.includes(f.indicator))) {
    if (f.method_id === 'm_machine_import_fill') {
      assert.equal(f.year, '2023');
      const group = groups.get(high.has(f.iso3));
      assert(f.locator.includes('median of ' + group.length + ' FIGARO'));
      const share = middle(group.map(([, share]) => share));
      add(
        f,
        share,
        'FIGARO 2023, C26, C28 and J62_63. Summed foreign supply across all uses and divided by total supply per country. Median of the ' +
          group.length +
          ' ' +
          (high.has(f.iso3) ? 'high' : 'middle') +
          ' income ratios before rounding, compared at four decimals.',
        { rounded: +share.toFixed(4) },
      );
    } else if (
      f.indicator === 'machine_export_share' &&
      ['ALB', 'MKD', 'MNE', 'SRB'].includes(f.iso3)
    ) {
      const origin = f.locator.match(/c_orig=(\w+);/)[1];
      assert.equal(iso.get(origin), f.iso3);
      assert.equal(f.year, '2023');
      const share = sales.get(origin) / sum;
      add(
        f,
        share,
        'FIGARO 2023, C26, C28 and J62_63. Added foreign destinations for ' +
          origin +
          ' across all uses and divided by all cross-border sales in the 50 tables. Includes sales to and from the rest of the world. Compared at six decimals.',
        { rounded: +share.toFixed(6) },
      );
    }
  }
}

// Iterate imported costs through successive domestic suppliers. The original calculation solves a linear system.
export function content(inputs, foreign, domestic) {
  let y = inputs.map(() => 0);
  for (let pass = 0; pass < 500; pass++) {
    const prev = y;
    y = inputs.map((output, i) =>
      output > 0
        ? (foreign[i] + total(prev.map((fraction, j) => fraction * domestic[i][j]))) / output
        : 0,
    );
    if (y.every((v, i) => Math.abs(v - prev[i]) < 1e-13)) {
      return y;
    }
  }
  throw new Error('Imported content failed to converge');
}

export function households(input, dest) {
  const products = input.uses.filter(
    code => !['P3_S13', 'P3_S14', 'P3_S15', 'P5M', 'P51G'].includes(code),
  );
  const industry = new Map(products.map((id, i) => [id, i]));
  const blank = () => products.map(() => 0);
  const inputs = blank(),
    foreign = blank(),
    domestic = products.map(blank),
    purchases = blank();
  let visitors = 0,
    direct = 0;
  input.visit((product, use, origin, value) => {
    const i = industry.get(use),
      j = industry.get(product);
    if (i !== undefined) {
      inputs[i] += value;
      if (j !== undefined) {
        if (origin === dest) {
          domestic[i][j] += value;
        } else {
          foreign[i] += value;
        }
      }
    } else if (use === 'P3_S14') {
      if (product === 'OP_NRES') {
        visitors += value;
      } else if (product === 'OP_RES') {
        direct += value;
      } else if (j !== undefined) {
        if (origin === dest) {
          purchases[j] += value;
        } else {
          direct += value;
        }
      }
    }
  });
  const y = content(inputs, foreign, domestic);
  const bought = total(purchases),
    residents = bought + visitors;
  assert(bought > 0 && residents > 0);
  const indirect = (total(purchases.map((v, i) => v * y[i])) * residents) / bought;
  return (direct + indirect) / (residents + direct);
}

const items = {
  investment: 'Gross fixed capital formation (including Acquisitions less disposals of valuables)',
  government_consumption: 'General government final consumption expenditure',
  exports: 'Exports of goods and services',
  imports: 'Imports of goods and services',
  gdp: 'Gross Domestic Product (GDP)',
};
export function accounts() {
  const iso = new Map(readTable('data/taxonomy/countries.csv').map(r => [r.name, r.iso3]));
  for (const [country, code] of Object.entries({
    'Cabo Verde': 'CPV',
    'Sint Maarten (Dutch part)': 'SXM',
    'Bolivia (Plurinational State of)': 'BOL',
    Congo: 'COG',
    "Lao People's Democratic Republic": 'LAO',
    'United Republic of Tanzania: Mainland': 'TZA',
    'Syrian Arab Republic': 'SYR',
  })) {
    iso.set(country, code);
  }
  const data = new Map();
  const text = execFileSync('unzip', ['-p', 'data/raw/economy_ama/undata_101_USD.zip'], {
    encoding: 'utf8',
    maxBuffer: 2 ** 27,
  });
  for (const line of text.split(/\r?\n/)) {
    if (!line.includes('","2024","')) {
      continue;
    }
    const [country, year, component, amount] = parseLine(line);
    const id = iso.get(country);
    if (!id || !Object.values(items).includes(component)) {
      continue;
    }
    assert.equal(year, '2024');
    assert(amount && Number.isFinite(+amount));
    if (!data.has(id)) {
      data.set(id, {});
    }
    assert(!Object.hasOwn(data.get(id), component), id);
    data.get(id)[component] = Number(amount);
  }
  return data;
}

export function demandReview({ facts, add, state }) {
  const { iso } = codes();
  const ama = accounts();
  const tiva = readTable('data/raw/tiva/dfd_fva.csv').filter(
    r =>
      r.TIME_PERIOD === '2022' &&
      r.ACTIVITY === '_T' &&
      r.COUNTERPART_AREA === 'W' &&
      r.UNIT_MEASURE === 'USD' &&
      r.UNIT_MULT === '6',
  );
  for (const f of facts.filter(f => demand.includes(f.indicator))) {
    if (f.indicator === 'consumption_import_share') {
      if (f.method_id === 'm_consumption_import_figaro') {
        const dest = f.locator.match(/c_dest (\w+),/)[1];
        assert.equal(iso.get(dest), f.iso3);
        assert.equal(f.year, '2024');
        const input = table(
          JSON.parse(readFileSync('data/raw/figaro/into_' + dest + '_2024.json')),
          dest,
          '2024',
        );
        assert.equal(input.supply.length, 70);
        assert.equal(input.uses.length, 69);
        const share = households(input, dest);
        add(
          f,
          share,
          'Eurostat FIGARO 2024. P3_S14 purchases from abroad plus OP_RES, plus imported inputs traced through 64 domestic industries to convergence. Removed visitor spending with signed OP_NRES and scaled indirect imports to resident purchases. Compared at four significant digits.',
          { rounded: +share.toPrecision(4) },
        );
      } else if (f.method_id === 'm_consumption_import_tiva') {
        assert.equal(f.year, '2022');
        const country = tiva.filter(r => r.REF_AREA === f.iso3);
        assert.equal(country.length, 2, f.iso3);
        const { DFD_FVA, FD_VA } = Object.fromEntries(country.map(r => [r.MEASURE, +r.OBS_VALUE]));
        const share = DFD_FVA / FD_VA;
        add(
          f,
          share,
          'OECD TiVA 2026. In 2022, ' +
            DFD_FVA +
            ' of ' +
            FD_VA +
            ' million dollars, DF_MAINLV, industries _T, counterpart W. Foreign value added in all domestic final demand includes government and investment. The household share remains a proxy. Compared at four significant digits.',
          { rounded: +share.toPrecision(4) },
        );
      }
    } else if (f.source_id === 'un_sna_main_aggregates' && state(f) === 'open') {
      const a = ama.get(f.iso3);
      const item = items[f.indicator];
      assert(
        f.locator.includes(item) && f.year === '2024' && a?.[items.gdp] > 0,
        f.iso3 + ' ' + item,
      );
      const share = a[item] / a[items.gdp];
      add(
        f,
        share,
        'UNdata SNA main aggregates, table 101 USD, 2024. ' +
          item +
          ' divided by GDP at current prices in that same table. Fixed investment excludes changes in inventories. Compared at six significant digits.',
        { rounded: +share.toPrecision(6) },
      );
    }
  }
}
