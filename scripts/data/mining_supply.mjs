// Compare bilateral goods with matched production accounts. This script never writes model records.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { parseLine, readTable } from './lib/csv.mjs';
import { mineralFlows, pairedOutput } from './lib/mining-trade.ts';
import { trade, miningShare } from './lib/mining-review.mjs';
import { codesByName } from './lib/undata.mjs';
import { accounts } from './lib/figaro-review.mjs';
import { lookup, middle, total } from './lib/review-edition.mjs';
import { records } from '../world/records.mjs';

const places = 'ARM ECU ERI KGZ LAO LSO MNG MOZ MRT NCL NGA SUR TGO UZB'.split(' ');
const codeOf = codesByName(readTable('data/taxonomy/countries.csv').map(r => [r.name, r.iso3]));
const series = new Map(places.map(id => [id, new Map()]));
for (const [table, path] of [
  ['2.4', 'undata/table24_2024'],
  ['2.6', 'kind_pay/un26_2024'],
]) {
  const text = execFileSync('unzip', ['-p', 'data/raw/' + path + '.zip'], {
    encoding: 'utf8',
    maxBuffer: 2 ** 27,
  });
  const lines = text.trimEnd().split(/\r?\n/);
  const names = parseLine(lines.shift()).map(s => s.toLowerCase());
  for (const line of lines) {
    const values = parseLine(line);
    const c = series.get(codeOf(values[0]));
    if (!c) {
      continue;
    }
    const get = key => values[names.indexOf(key.toLowerCase())]?.trim();
    assert.equal(get('SNA93 Table Code'), table);
    assert.equal(get('Year'), '2024');
    const code = get('SNA93 Item Code');
    const field =
      table === '2.4'
        ? { B: 'added', 'B.1*g': 'gdp' }[code]
        : get('Sub Item') === 'Mining and quarrying (B)'
          ? { 'P.1': 'output', 'P.2': 'purchases', 'B.1g': 'industryAdded' }[code]
          : null;
    if (!field || !get('Value')) {
      continue;
    }
    const meta = {
      year: Number(get('Year')),
      series: Number(get('Series')),
      currency: get('Currency'),
      system: get('SNA system'),
      calendar: get('Fiscal year type'),
    };
    assert(meta.currency && meta.system && meta.calendar && Number.isFinite(meta.series));
    const key = JSON.stringify(meta);
    if (!c.has(key)) {
      c.set(key, meta);
    }
    const row = c.get(key);
    assert(!Object.hasOwn(row, field) && Number.isFinite(Number(get('Value'))), line);
    row[field] = Number(get('Value'));
  }
}
const data = accounts(),
  facts = await records('facts'),
  known = lookup(facts);
const suppliers = Map.groupBy(
  facts.filter(f => f.indicator === 'sector_inputs' && f.category.startsWith('mining|')),
  f => f.iso3,
);
const inputs = new Map([...suppliers].map(([iso, rows]) => [iso, total(rows.map(r => +r.value))]));
const fallback = middle(
  [...inputs]
    .filter(
      ([iso]) => iso !== 'WLD' && Number(known(iso, 'sector_value_added', 'mining')?.value) > 0.03,
    )
    .map(([, value]) => value),
);
const flows = mineralFlows(places);
const amounts = await trade(flows.include);
const model = [],
  products = [],
  output = [];
const ratio = x => (x === undefined ? '—' : (100 * x).toFixed(1));
const millions = thousands => (thousands / 1000).toFixed(1);
const number = x => x.toLocaleString('en-US', { maximumFractionDigits: 2 });
const line = fields => '| ' + fields.join(' | ') + ' |';
for (const iso of places) {
  const item = known(iso, 'sector_export_share', 'mining'),
    branch = known(iso, 'sector_value_added', 'mining');
  const gdp = data.get(iso)['Gross Domestic Product (GDP)'];
  const { sold, overlap, remaining, leading } = flows.summary(iso);
  assert(Math.abs(amounts.get(iso).mined - sold) < 0.001);
  const share = inputs.get(iso) ?? fallback;
  const { raw, limited } = miningShare(sold, gdp, +branch.value, share);
  assert.equal(item.source_id, 'cepii_baci');
  assert.equal(item.year, '2024');
  assert.equal(+item.value, limited);
  assert(raw > 1.5 && item.note.includes(raw.toFixed(2)), iso + ' raw ' + raw);
  assert(!inputs.has(iso));
  const { direct, added } = pairedOutput([...series.get(iso).values()], 2024);
  const stress = (raw * remaining) / sold;
  const exposure = v => (sold * 1000) / gdp / v;
  model.push(
    line([
      iso,
      branch.year,
      millions(sold),
      millions(sold / raw),
      ratio(raw),
      ratio(limited),
      millions(overlap),
      ratio(stress),
    ]),
  );
  const { code, value, bought, tonnes, from, to } = leading;
  const partner = (p, sum) => (p ? p[0] + ' (' + ratio(p[1] / sum) + '%)' : '—');
  products.push(
    line([
      iso,
      code,
      ratio(value / sold),
      tonnes === undefined ? '—' : number(tonnes),
      partner(to, value),
      millions(bought),
      partner(from, bought),
    ]),
  );
  const production = direct && direct.output / direct.gdp;
  output.push(
    line([
      iso,
      added?.series ?? '—',
      ratio(added && added.added / added.gdp),
      ratio(added && exposure(added.added / added.gdp / (1 - share))),
      direct?.series ?? '—',
      ratio(production),
      ratio(production && exposure(production)),
      ratio(production && (exposure(production) * remaining) / sold),
    ]),
  );
  if (process.argv.includes('--detail')) {
    console.log(iso, JSON.stringify({ added, direct, leading }));
  }
}
const report =
  [
    '# Mining exports compared with domestic production',
    '',
    'These are the fourteen countries where the value of traded mining goods exceeds estimated sales by more than half. Each comparison keeps the published 95% limit and the uncapped result visible. No model input changes. See [the country evidence](mining_origins.md).',
    '',
    '## Model and a sensitivity test',
    '',
    'Dollar columns are millions of current US dollars. The model uses the reported industry share from the year shown with 2024 GDP. All fourteen lack a direct mining input share. We use the same donor median of ' +
      ratio(fallback) +
      '% to turn value added into estimated sales. The raw percentage divides exports by those sales.',
    '',
    'For each six-digit product we take the smaller of the 2024 imports and exports. The last column subtracts that overlap before dividing by sales. This extreme assumption only tests the scale of same-year trade in like products. Imports may be used locally, re-exported later or processed into a different product. Prices and margins differ. A match cannot establish origin.',
    '',
    '| Place | Share year | Exports $m | Sales $m | Raw % | Capped % | Overlap $m | After subtraction % |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...model,
    '',
    '## Leading exported good in 2024',
    '',
    'The buyer and supplier are the largest partner by value for that product. Each percentage beside a partner is its share of that direction. Export mass is shown only when every sale of the leading good reports a positive quantity. A dash means unavailable. Partner flows in [CEPII BACI, HS22, 202601](https://www.cepii.fr/CEPII/en/bdd_modele/bdd_modele_item.asp?id=37) reconcile reports from both sides. A supplier does not identify the mine of origin.',
    '',
    '| Place | HS code | % of mineral exports | Tonnes sold | Main buyer | Same good imported $m | Main supplier |',
    '| --- | --- | ---: | ---: | --- | ---: | --- |',
    ...products,
    '',
    '## Same-year accounts',
    '',
    'The first comparison replaces just the value-added share with 2024 mining (ISIC B) from [UNdata 2.4](https://data.un.org/Data.aspx?d=SNA&f=group_code%3a204). The second replaces estimated sales with 2024 output at basic prices from [UNdata 2.6](https://data.un.org/Data.aspx?d=SNA&f=group_code%3a206). We divide P.1 by GDP in the same currency, year, calendar, accounting system and series. P.1 less P.2 must agree with B.1g in 2.6. A separate B in 2.4 is required. The newest matched series may differ from the latest value-added series. We keep UN 2024 dollar GDP fixed in each comparison.',
    '',
    '| Place | 2.4 series | Value added / GDP % | Exports / revised sales % | Matched series | Output / GDP % | Exports / output % | After subtraction % |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...output,
    '',
    'Gross output includes unsold production. Product exports can include processing, transport and trade margins outside the extraction industry. The production accounts leave a gap that only matched product supply and use, trade origin and inventories could resolve.',
    '',
    'Reproduce with `node scripts/data/mining_supply.mjs --verify`. The inputs are the [BACI edition and trade headings](checking_amounts.md), [UN expenditure accounts](https://data.un.org/Data.aspx?d=SNAAMA&f=grID%3a101) and the two 2024 UN country tables. Use `--write` to refresh this comparison only.',
  ].join('\n') + '\n';
const path = 'docs/research/mining_supply.md';
if (process.argv.includes('--write')) {
  writeFileSync(path, report);
}
if (process.argv.includes('--verify')) {
  assert.equal(readFileSync(path, 'utf8'), report);
}
console.log(model.join('\n'), output.join('\n'), products.join('\n'));
