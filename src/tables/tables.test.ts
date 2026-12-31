import { expect, test } from 'vitest';
import { type Country, type Fact, type FactKey, type Quality, type Taxonomy } from '../contract';
import { sectorShortName } from '../design/sectorNames';
import { largest, markedNumber, rowMark, sortRows, trim, type Row } from './cells';
import { tableCsv } from './csv';
import { COUNTRIES_TABLE, countryRows, emptyWords, SECTOR_IDS, TABLES } from './tables';
import { GROUP_IDS } from '../contract';
import { behindRegion } from './region';
import { plainBound, roundTo } from './religion';
import { articleOf, savedWords, tableNumber } from './text';

const TAXONOMY: Taxonomy = {
  occupations: [
    { id: 'clerks', name: 'Clerks', group: 'office', isco08: '41' },
    { id: 'tellers', name: 'Bank tellers', group: 'office', isco08: '4211', parent: 'clerks' },
    { id: 'drivers', name: 'Drivers', group: 'trades', isco08: '83' },
  ],
  sectors: [],
};

const fact = (value: number, quality: Quality = 'measured'): Fact => ({
  value,
  quality,
  year: 2025,
});

const country = (facts: Record<FactKey, Fact>, over: Partial<Country> = {}): Country => ({
  iso3: 'PRT',
  name: 'Portugal',
  region: 'Europe',
  incomeLevel: 'High income',
  detail: 'rich',
  facts,
  ...over,
});

const table = (id: string) => TABLES.find(one => one.id === id)!;
const values = (row: Row | undefined) =>
  row?.cells.map(cell => cell && Number(cell.value.toFixed(6)));

test('a number made from others keeps its facts and the weakest quality', () => {
  const rows = table('occupations').rows(
    country({
      employment: fact(5e6),
      average_pay: fact(20000, 'modelled'),
      'employment_by_group:office': fact(0.1),
      'pay_by_group:office': fact(1.5, 'estimated'),
      'employment_by_occupation:clerks': fact(0.1),
    }),
    TAXONOMY,
  );
  const office = rows.find(({ id }) => id === 'office')!;
  expect(values(office)).toEqual([500000, 0.1, 30000, 0.15]);
  expect(office.cells.map(cell => cell?.quality)).toEqual([
    'measured',
    'measured',
    'estimated',
    'estimated',
  ]);
  expect(office.cells[2]?.keys).toEqual(['average_pay', 'pay_by_group:office']);
  expect(office.members.map(({ id, part }) => [id, part])).toEqual([
    ['clerks', undefined],
    ['tellers', true],
  ]);
  expect(values(office.members[0])).toEqual([500000, 0.1, undefined, undefined]);
});

test('what nobody knows is no number', () => {
  const rows = table('state').rows(country({ gdp: fact(1e9) }), TAXONOMY);
  expect(values(rows[0])).toEqual([undefined, undefined, undefined]);
});

test('fifths are the sum of their tenths, and the highest 1 is never added', () => {
  const tenths = [1, 2, 4, 6, 7, 9, 10, 13, 16, 32];
  const facts = Object.fromEntries(
    tenths.map((share, index) => [`income_share_by_band:d${index + 1}`, fact(share / 100)]),
  );
  const rows = table('income').rows(
    country({ ...facts, 'income_share_by_band:top1': fact(0.1) }),
    TAXONOMY,
  );
  expect(rows.map(row => values(row)![0])).toEqual([0.03, 0.1, 0.16, 0.23, 0.48]);
  expect(values(rows[4])![1]).toBe(2.4);
  expect(rows[4]!.members.map(({ name }) => name)).toEqual([
    '81% to 90%',
    'Highest 10%',
    'Highest 1%',
  ]);
});

test('every kind of business stands in exactly one group', () => {
  expect([...SECTOR_IDS].sort()).toEqual(Object.keys(sectorShortName).sort());
});

test('what is bought abroad is taken off', () => {
  const rows = table('spending').rows(
    country({ gdp: fact(1000), imports: fact(0.2), exports: fact(0.3) }),
    TAXONOMY,
  );
  expect(values(rows.at(-1))).toEqual([-200, -0.2, null]);
});

const row = (id: string, value: number | undefined, over: Partial<Row> = {}): Row => ({
  id,
  name: id,
  cells: [value === undefined ? undefined : { value, quality: 'measured', keys: [] }],
  members: [],
  ...over,
});

test('groups and members sort by themselves, parts stay with their member, no number stands last', () => {
  const rows = [
    row('a', 1, {
      members: [row('x', 1), row('part', 9, { part: true }), row('none', undefined), row('y', 5)],
    }),
    row('b', 3),
  ];
  const down = sortRows(rows, { column: 0, order: 'down' });
  expect(down.map(({ id }) => id)).toEqual(['b', 'a']);
  expect(down[1]!.members.map(({ id }) => id)).toEqual(['y', 'x', 'part', 'none']);
  const up = sortRows(rows, { column: 0, order: 'up' });
  expect(up[0]!.members.map(({ id }) => id)).toEqual(['x', 'part', 'y', 'none']);
  expect(sortRows(rows, undefined)).toBe(rows);
  expect(largest(rows, 0)).toBe(9);
});

test('columns and rows without a single number are named or counted instead of shown', () => {
  const columns = [
    { name: 'People', unit: 'people' },
    { name: 'Pay', unit: 'usd_per_year' },
    { name: 'Wealth', unit: 'share' },
  ] as const;
  const line = (id: string, people?: number, pay?: number, members: Row[] = []): Row => ({
    ...row(id, people, { members }),
    cells: [row(id, people).cells[0], row(id, pay).cells[0], undefined],
  });
  const trimmed = trim(columns, [
    line('a', 3, 9, [line('m', 1), line('nurses')]),
    line('b', undefined, undefined, [line('n')]),
  ]);
  expect(trimmed.columns.map(({ name }) => name)).toEqual(['People', 'Pay']);
  expect(trimmed.missing).toEqual(['Wealth']);
  expect(trimmed.groupsOnly).toEqual(['Pay']);
  expect(trimmed.without).toBe(3);
  expect(trimmed.rows.map(({ id }) => id)).toEqual(['a']);
  expect(trimmed.rows[0]!.members.map(({ id, cells }) => [id, cells[1]])).toEqual([['m', null]]);
});

test('the value of each worker is never our own split handed back', () => {
  const made = (building: Quality) =>
    table('gdp').rows(
      country({
        gdp: fact(1000),
        employment: fact(10),
        'sector_value_added:construction': fact(0.1, building),
        'employment_by_sector:construction': fact(0.2),
        'sector_value_added:real_estate': fact(0.3, 'estimated'),
        'employment_by_sector:real_estate': fact(0.1),
      }),
      TAXONOMY,
    )[2]!;
  expect(values(made('measured'))![3]).toBeCloseTo(400 / 3, 5);
  expect(made('measured').members.map(({ cells }) => cells[3]?.value)).toEqual([50, undefined]);
  expect(made('estimated').cells[3]).toBeNull();
});

test('what the state lacks is named so, and its debt has no bar beside the taxes', () => {
  const rows = (balance: number) =>
    table('state').rows(
      country({ gdp: fact(1000), government_balance: fact(balance), public_debt: fact(1.2) }),
      TAXONOMY,
    );
  expect(rows(-0.07)[2]!.name).toBe('Missing, so it borrows');
  expect(rows(0.01)[2]!.name).toBe('Left over');
  expect(largest(rows(0.01), 1)).toBe(0.01);
});

test('a region sums its countries, and leaves out those without a number', () => {
  const some = (iso3: string, people: number, gdp?: number) =>
    country(
      {
        population: fact(people),
        workforce: fact(people / 2),
        unemployment_rate: fact(people === 100 ? 0.1 : 0.05),
        ...(gdp !== undefined && { gdp: fact(gdp) }),
      },
      { iso3, name: iso3 },
    );
  const [region] = countryRows([some('AAA', 100, 1000), some('BBB', 300, 7000), some('CCC', 600)]);
  expect(values(region)).toEqual([1000, 8000, 20, 472.5, 0.055]);
  expect(region!.iso3).toBeUndefined();
  expect(region!.members).toHaveLength(3);
  const { steps } = behindRegion(region!, COUNTRIES_TABLE.columns).known!;
  expect(steps[0]!.text).toBe('People: the sum, from all 3 countries.');
  expect(steps[1]!.text).toBe('Economy: the sum, from 2 of 3 countries.');
});

test('numbers in a table have one decimal and their unit', () => {
  expect(tableNumber(1.4e9, 'people')).toBe('1.4 billion');
  expect(tableNumber(999_960, 'people')).toBe('1.0 million');
  expect(tableNumber(90727.4, 'usd_per_year')).toBe('$90,700');
  expect(tableNumber(682_565, 'people')).toBe('683,000');
  expect(tableNumber(124.54e6, 'people')).toBe('125 million');
  expect(savedWords(-0.501)).toBe('spend 50% more than they earn');
  expect(savedWords(0.124)).toBe('12.4%');
  expect(tableNumber(-0.14, 'share')).toBe('−14.0%');
  expect(tableNumber(0.0002, 'share')).toBe('under 0.1%');
  expect(['United States', 'Portugal', 'Dominican Republic', 'whole world'].map(articleOf)).toEqual(
    ['the ', '', 'the ', 'the '],
  );
});

test('the file has a line for each number, with its source', () => {
  const cell = { value: 0.1, quality: 'estimated', keys: ['gdp'] } as const;
  const csv = tableCsv(
    COUNTRIES_TABLE.columns.slice(0, 1),
    [{ id: 'a', name: 'Trade, "retail"', iso3: 'PRT', cells: [cell], members: [] }],
    () => 'Portugal',
    new Map([
      [
        'PRT',
        new Map([
          [
            'gdp',
            {
              ...fact(1),
              iso3: 'PRT',
              key: 'gdp',
              indicator: 'gdp',
              category: '',
              label: 'GDP',
              unit: 'usd',
              locator: 'NY.GDP',
              checks: [],
              note: '',
              source: {
                id: 's',
                title: 'WDI',
                publisher: 'World Bank',
                url: 'https://example.org',
                accessed: '2026-12-28',
                licence: '',
              },
            },
          ],
        ]),
      ],
    ]),
  );
  expect(csv.trimEnd().split('\r\n')).toEqual([
    'place,group,row,column,value,unit,quality,years,sources,links,place_in_source,made_from',
    'Portugal,,"Trade, ""retail""",People,0.1,people,Our estimate,2025,World Bank: WDI,https://example.org,NY.GDP,gdp',
  ]);
});

test('what each kind of work makes and spends, and spending away where our two estimates contradict each other', () => {
  const facts: Record<FactKey, Fact> = {};
  GROUP_IDS.forEach(id => {
    facts[`employment_by_group:${id}`] = fact(1 / 8);
    facts[`gdp_share_by_group:${id}`] = fact(1 / 8, 'estimated');
    facts[`consumption_share_by_group:${id}`] = fact(1 / 8, 'estimated');
  });
  const money = table('work-money');
  const agreed = trim(money.columns, money.rows(country(facts), TAXONOMY));
  expect(agreed.columns.map(({ name }) => name)).toContain('Share of spending');
  expect(agreed.away).toEqual([]);
  // Farmers who make $2 and spend $53 of every $100.
  facts['gdp_share_by_group:farming'] = fact(0.02, 'estimated');
  facts['consumption_share_by_group:farming'] = fact(0.53, 'estimated');
  const torn = trim(money.columns, money.rows(country(facts), TAXONOMY));
  expect(torn.columns.map(({ name }) => name)).not.toContain('Share of spending');
  expect(torn.missing).toEqual([]);
  expect(torn.away).toHaveLength(1);
});

test('an empty table says why, in a sentence about the place', () => {
  expect(table('income-sources').empty?.('Nigeria')).toMatch(/Nigeria is not among them yet\.$/);
  expect(emptyWords('the Central African Republic')).toMatch(
    /^We found no numbers for this in the Central African Republic yet\./,
  );
});

test('our estimates are marked where they stand, and do not mark measured numbers beside them', () => {
  // United States occupations: the share is our split, the pay is measured.
  expect(rowMark(['estimated', 'estimated', 'measured', 'estimated'])).toBe('measured');
  expect(rowMark(['estimated', 'modelled', 'measured'])).toBe('modelled');
  expect(rowMark(['estimated', 'estimated'])).toBe('estimated');
  expect(markedNumber('12.5 million', 'estimated')).toBe('≈ 12.5 million');
  expect(markedNumber('$90,700', 'measured')).toBe('$90,700');
});

test('a detailed job is shown only where it was counted, else its people stay in the row above, which says so', () => {
  const facts = (quality: Quality) =>
    country({
      employment: fact(5e6),
      'employment_by_group:office': fact(0.1),
      'employment_by_occupation:clerks': fact(0.1),
      'employment_by_occupation:tellers': fact(0.02, quality),
    });
  const office = (quality: Quality) =>
    table('occupations')
      .rows(facts(quality), TAXONOMY)
      .find(({ id }) => id === 'office')!.members;
  expect(office('measured').map(({ id }) => id)).toEqual(['clerks', 'tellers']);
  // Borrowed from the split of another country: not shown.
  const borrowed = office('estimated');
  expect(borrowed.map(({ id }) => id)).toEqual(['clerks']);
  expect(borrowed[0]!.note).toMatch(
    /includes bank tellers, which are counted on their own only in some countries/,
  );
});

test('a source of income that stands within another column is not called missing', () => {
  const { columns, rows } = table('income-sources');
  const place = country({
    'income_source_by_band:d1|wages': fact(0.51),
    'income_source_by_band:d1|capital': fact(0.16),
    'income_source_by_band:d1|benefits': fact(0.33),
  });
  const own = { ...fact(0.1) };
  const [lowest] = rows(place, TAXONOMY)[0]!.members;
  const said = trim(columns, [lowest!]);
  expect(said.missing).toEqual([]);
  expect(said.away.join(' ')).toMatch(/only in one sum with rent.* Benefits include pensions\.$/);
  const apart = country({ ...place.facts, 'income_source_by_band:d1|self_employment': own });
  const [first] = rows(apart, TAXONOMY)[0]!.members;
  expect(trim(columns, [first!]).away).toEqual(['Benefits include pensions.']);
});

test('a detailed job whose published count we lowered stays, marked as our estimate, and says so', () => {
  const office = table('occupations')
    .rows(
      country({
        employment: fact(5e6),
        'employment_by_group:office': fact(0.1),
        'employment_by_occupation:clerks': fact(0.1),
        'employment_by_occupation:tellers': { ...fact(0.09, 'estimated'), counts: 'lowered' },
      }),
      TAXONOMY,
    )
    .find(({ id }) => id === 'office')!.members;
  expect(office.map(({ id }) => id)).toEqual(['clerks', 'tellers']);
  expect(office[0]!.note).toBeUndefined();
  expect(office[1]!.note).toMatch(/published count is higher\. We lowered it/);
  expect(office[1]!.cells[1]!.quality).toBe('estimated');
});

test('the religions of a country, as shares and as people', () => {
  const rows = table('religion').rows(
    country({
      population: fact(1e7),
      'religion:christian': fact(0.85, 'modelled'),
      'religion:unaffiliated': fact(0.15, 'modelled'),
    }),
    TAXONOMY,
  );
  expect(rows.map(({ name }) => name)).toContain('No religion');
  expect(values(rows.find(({ id }) => id === 'christian'))).toEqual([0.85, 8.5e6]);
  expect(values(rows.find(({ id }) => id === 'jewish'))).toEqual([undefined, undefined]);
});

test('a small religion is never said more exactly than its rounded share, and never as nobody', () => {
  const place = country({
    population: fact(286e6),
    'religion:jewish': { value: 0.001, quality: 'modelled', year: 2020 },
    'religion:hindu': { value: 0, quality: 'modelled', year: 2020 },
  });
  const rows = table('religion').rows(place, TAXONOMY);
  const jews = rows.find(({ id }) => id === 'jewish')!;
  const hindus = rows.find(({ id }) => id === 'hindu')!;
  expect(jews.cells[1]?.value).toBe(300_000);
  expect(jews.steps).toEqual([
    '286 million people times 0.1% is about 300,000.',
    'The people are those of 2025, the share is of 2020.',
  ]);
  expect(hindus.cells.map(cell => cell?.said?.table)).toEqual(['under 0.05%', 'under 200,000']);
  const csv = tableCsv(table('religion').columns, [hindus], () => 'Somewhere', new Map());
  expect(csv).toContain(',under 0.000500,share,');
  expect(csv).toContain(',under 200000,people,');
  expect([3, 7300, 10_000, 21_000].map(plainBound)).toEqual([10, 10_000, 10_000, 50_000]);
  // A share of 64.010% carries thousands.
  expect(roundTo(218_934_567, 1710)).toBe(218_935_000);
});
