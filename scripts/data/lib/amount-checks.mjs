// Follow the 1 January register. Distinguish older inputs from subsequent industry updates.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseLine, readTable } from './csv.mjs';
import { middle, total, key } from './review-edition.mjs';
import original from '../../sources/world-inputs.json' with { type: 'json' };

const spending = 'consumption_share_by_band',
  income = 'income_share_by_band';
const worldKeys = [...new Set(Object.keys(original.results).map(k => k.split('/')[1]))];
const amounts = [
  'health_spending',
  'office_vacancy',
  'state_debt_in_currency',
  'gdp',
  'employment',
  'workforce',
];
export const indicators = [spending, income, ...worldKeys, ...amounts];
const json = file => JSON.parse(readFileSync('data/raw/' + file, 'utf8'));
const six = x => Number(x.toPrecision(6));
const tenths = Array.from({ length: 10 }, (_, i) => 'd' + (i + 1));
export function normalise(values) {
  const sum = total(values);
  assert(sum > 0 && values.every(x => Number.isFinite(x) && x >= 0));
  return values.map(v => v / sum);
}
function fifths() {
  const result = new Map();
  for (const r of readTable('data/raw/amounts/dna_consumption.csv')) {
    if (
      !['MEX', 'SWE'].includes(r.REF_AREA) ||
      r.TRANSACTION !== 'P31DC' ||
      r.UNIT_MEASURE !== 'XDC' ||
      !/^CP(0[1-9]|1[012])$/.test(r.EXPENDITURE) ||
      !/^QG[1-5]$/.test(r.INCOME_GROUP) ||
      !r.OBS_VALUE
    ) {
      continue;
    }
    const name = [r.REF_AREA, r.TIME_PERIOD, r.INCOME_GROUP].join('/');
    if (!result.has(name)) {
      result.set(name, new Map());
    }
    assert(!result.get(name).has(r.EXPENDITURE), name);
    result.get(name).set(r.EXPENDITURE, Number(r.OBS_VALUE));
  }
  return (iso, year) =>
    normalise(
      [1, 2, 3, 4, 5].map(i => {
        const parts = result.get([iso, year, 'QG' + i].join('/'));
        assert.equal(parts.size, 12);
        return total([...parts.values()]);
      }),
    );
}

export function consumptionReview({ facts, known, add, state }) {
  const targets = facts.filter(r => r.indicator === spending && state(r) === 'expired');
  const fifth = fifths();
  const counts = { oecd: 0, donors: 0, comparisons: 0 };
  for (const [iso, rows] of Object.entries(Object.groupBy(targets, f => f.iso3))) {
    const full = tenths.map(t => known(iso, spending, t));
    const { method_id: method, year } = full[0];
    const distribution = [];
    const details = [];
    if (method === 'm_quintile_to_decile') {
      const parts = fifth(iso, year);
      for (const [i, p] of parts.entries()) {
        const pair = tenths.slice(i * 2, i * 2 + 2).map(t => known(iso, income, t));
        assert.equal(pair[0].year, pair[1].year);
        const shares = normalise(pair.map(f => +f.value));
        const note =
          'OECD distributional accounts, ' +
          year +
          ', P31DC, sum CP01 to CP12 in national currency. Fifth ' +
          (i + 1) +
          ' takes ' +
          (p * 100).toFixed(3) +
          '%. Divide it by income shares from ' +
          pair[0].year +
          '. This assumes spending follows income within the fifth.';
        for (const share of shares) {
          distribution.push(p * share);
          details.push(note);
        }
      }
      counts.oecd += rows.length;
    } else {
      assert.equal(method, 'm_fill_median');
      for (const f of full) {
        const [, count, list] = f.locator.match(/^Median of (\d+) countries .*?\. (.*)$/);
        const donors = list.split(', ');
        assert(!donors.includes(iso) && new Set(donors).size === +count);
        const input = donors.map(d => known(d, spending, f.category));
        assert(
          input.every(r => r && r.method_id !== 'm_fill_median'),
          key(f),
        );
        const years = input.map(r => +r.year);
        distribution.push(middle(input.map(r => +r.value)));
        details.push(
          'Took the median of the ' +
            count +
            ' listed shares for this tenth (' +
            Math.min(...years) +
            '–' +
            Math.max(...years) +
            '). Divided by the sum of all ten unrounded medians before rounding to six significant digits. This checks the calculation using the selected countries.',
        );
      }
      counts.donors += rows.length;
    }
    const check = normalise(distribution);
    full.forEach((f, i) => {
      const rounded = method === 'm_fill_median' ? six(check[i]) : Number(check[i].toFixed(5));
      assert.equal(rounded, +f.value, key(f));
      counts.comparisons++;
      if (rows.includes(f)) {
        add(f, check[i], details[i], { rounded });
      }
    });
  }
  assert.deepEqual(counts, { oecd: 20, donors: 666, comparisons: 760 });
  console.log('Consumption shares', counts);
}

export function healthReview({ facts, add, state }) {
  const [edition, rows] = json('amounts/SH.XPD.GHED.GD.ZS.json');
  assert.equal(edition.sourceid, '2');
  assert.equal(edition.lastupdated, '2026-12-16', 'A newer release must be reviewed separately');
  assert.equal(edition.total, rows.length);
  const targets = facts.filter(f => f.indicator === 'health_spending' && state(f) === 'expired');
  for (const f of targets) {
    const found = rows.filter(
      r => r.countryiso3code === f.iso3 && r.date === f.year && r.indicator.id === f.locator,
    );
    assert.equal(found.length, 1, key(f));
    const percent = found[0].value;
    assert(Number.isFinite(percent) && percent > 0);
    add(
      f,
      percent / 100,
      'WHO domestic general government spending on health, WDI source 2 dated 16 December 2026. SH.XPD.GHED.GD.ZS for ' +
        f.iso3 +
        ' in ' +
        f.year +
        ' reports ' +
        percent +
        '% of GDP. Divided by 100.',
      { check: 'source_reread' },
    );
  }
  assert.equal(targets.length, 77);
  console.log('Health spending', targets.length);
}

export function unusualReview({ known, add }) {
  const vacancy = (iso, value, note) =>
    add(known(iso, 'office_vacancy'), value, note, {
      rounded: +value.toPrecision(4),
      check: 'source_reread',
    });
  const hk = file => {
    const rows = readFileSync('data/raw/second/hk_' + file + '.csv', 'utf8')
      .trim()
      .split(/\r?\n/)
      .filter(r => r.startsWith('2025,'));
    assert.equal(rows.length, 1);
    return parseLine(rows[0]).map(Number);
  };
  const stock = hk('stock'),
    empty = hk('vac');
  assert.equal(total(stock.slice(1, 4)), stock[4]);
  assert.equal(empty[1] + empty[3] + empty[5], empty[7]);
  assert.equal(Number((empty[7] / stock[4]).toFixed(3)), empty[8]);
  vacancy(
    'HKG',
    empty[7] / stock[4],
    'Hong Kong Rating and Valuation Department, private offices by grade, end of 2025. ' +
      empty[7] +
      ' vacant square metres over ' +
      stock[4] +
      ' in stock. The grades add to both totals and the printed rate is ' +
      (empty[8] * 100).toFixed(1) +
      '%.',
  );
  const release = readFileSync('data/raw/second/sg_release.html', 'utf8');
  const percent = release.match(
    /island-wide vacancy rate of office space decreased to ([\d.]+)% as at the end of 3rd Quarter 2026/,
  );
  assert(percent);
  vacancy(
    'SGP',
    +percent[1] / 100,
    'Urban Redevelopment Authority, office space, end of September 2026. The current quarter is ' +
      percent[1] +
      '%. The previous quarter was 11%.',
  );
  const debt = json('check_trade_debt/dcur.json');
  const amount = currency => {
    const columns = {
      freq: 'A',
      sector: 'S13',
      na_item: 'GD',
      geo: 'EL',
      unit: 'MIO_EUR',
      time: '2025',
      currency,
    };
    const cell = debt.id.reduce(
      (acc, k, i) => debt.size[i] * acc + debt.dimension[k].category.index[columns[k]],
      0,
    );
    return debt.value[cell];
  };
  const values = ['USD', 'NAC', 'FOR'].map(amount);
  assert.deepEqual(values, [5, 362319.3, 675]);
  const share = values[0] / (values[1] + values[2]);
  add(
    known('GRC', 'state_debt_in_currency', 'USD'),
    share,
    'Eurostat gov_10dd_dcur, Greece, S13, GD, 2025. Five million euros issued in dollars, divided by 362,319.3 million in national and 675 million in foreign currency. Round the ratio to five decimal places.',
    { rounded: +share.toFixed(5) },
  );
  for (const indicator of ['business_crime_cost', 'insured_theft_losses']) {
    const peers = ['HKG', 'JPN', 'KOR', 'SGP'].map(iso => known(iso, indicator));
    assert.equal(new Set(peers.map(f => +f.value)).size, 1);
    add(
      known('TWN', indicator),
      middle(peers.map(f => +f.value)),
      'Hong Kong, Japan, South Korea and Singapore all have the same value for this series. The median recovers the Taiwan estimate and provides no independent evidence about actual losses.',
    );
  }
  console.log('Two offices, Greek debt and two Taiwan loss estimates checked');
}

export function worldReview({ facts, known, add, eligible }) {
  let updated = 0;
  for (const [id, archived] of Object.entries(original.results)) {
    const [iso, indicator, category] = id.split('/');
    const f = known(iso, indicator, category);
    const gross = ['business_crime_cost', 'insured_theft_losses'].includes(indicator);
    const weight = r =>
      +(gross ? known(r.iso3, 'gdp') : (known(r.iso3, 'employment') ?? known(r.iso3, 'workforce')))
        ?.value;
    const inputs = facts.filter(
      r =>
        r.indicator === indicator && r.category === category && r.iso3 !== 'WLD' && weight(r) > 0,
    );
    assert.equal(inputs.length, gross ? 182 : 180, id);
    const sum = total(inputs.map(weight));
    const calculate = get => total(inputs.map(r => weight(r) * get(r))) / sum;
    const earlier = calculate(r => original.changes[key(r)] ?? +r.value);
    assert.equal(six(earlier), archived, id);
    const now = calculate(r => +r.value);
    assert.equal(six(now), +f.value, id);
    if (!eligible(f)) {
      updated++;
      continue;
    }
    add(
      f,
      now,
      'Rebuilt the world mean from ' +
        inputs.length +
        ' countries with positive ' +
        (gross ? 'GDP' : 'employment') +
        ' weights. Divided the weighted total by the sum of those weights. Includes estimates. Compared the 1 January and current calculations separately.',
      { rounded: six(now) },
    );
  }
  console.log(
    'Reconstructed both editions of',
    Object.keys(original.results).length,
    'world means. A different reader must check',
    updated,
  );
}
