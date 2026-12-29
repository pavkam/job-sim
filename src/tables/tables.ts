/** What stands in each table. */
import {
  BAND_NAMES,
  GROUP_IDS,
  GROUP_NAMES,
  INCOME_IDS,
  INCOME_NAMES,
  TAX_IDS,
  TAX_NAMES,
  factOf,
  type Country,
  type FactKey,
  type IndicatorId,
  type Taxonomy,
} from '../contract';
import { sectorShortName } from '../design/sectorNames';
import { contradicts } from '../app/hundredPeople';
import { religionRows } from './religion';
import { savedWords } from './text';
import {
  average,
  derive,
  read,
  sum,
  times,
  type Cell,
  type Column,
  type MaybeCell,
  type Row,
} from './cells';

export interface Table {
  readonly id: string;
  readonly section: 'People' | 'Economy' | 'World';
  readonly name: string;
  /** The sentence around the name of the country. */
  readonly title: readonly [before: string, after: string];
  /** Header of the names. */
  readonly head: string;
  readonly explain: string;
  readonly columns: readonly Column[];
  /** One of its rows and several, for the line that says how many have no number. */
  readonly members: readonly [one: string, several: string];
  /** The order it opens with, as a column. Without one the rows have an order of their own. */
  readonly first?: number;
  readonly rows: (country: Country, taxonomy: Taxonomy) => readonly Row[];
  /** What the table says where this place has no number at all. */
  readonly empty?: (place: string) => string;
}

/** Where a table has no number for this place, and nothing more is known about why. */
export const emptyWords = (place: string) =>
  `We found no numbers for this in ${place} yet. As soon as a source is found and checked, they stand here.`;

const FIFTHS = [
  { name: 'Lowest 20%', tenths: ['d1', 'd2'] },
  { name: 'Second 20%', tenths: ['d3', 'd4'] },
  { name: 'Middle 20%', tenths: ['d5', 'd6'] },
  { name: 'Fourth 20%', tenths: ['d7', 'd8'] },
  { name: 'Highest 20%', tenths: ['d9', 'd10'] },
] as const;

type Cells = readonly MaybeCell[];

/** Five fifths of the people, each with its two tenths, and the highest 1 in 100. */
function byIncome(
  country: Country,
  cells: (band: string) => Cells,
  join: (tenths: readonly string[], parts: readonly Cells[]) => Cells,
): Row[] {
  const { iso3 } = country;
  return FIFTHS.map(({ name, tenths }) => {
    const row = (id: string, part?: true): Row => ({
      id,
      name: BAND_NAMES[id]!,
      iso3,
      cells: cells(id),
      members: [],
      ...(part && { part }),
    });
    const highest = tenths[1] === 'd10' && cells('top1').some(Boolean);
    return {
      id: tenths[0],
      name,
      iso3,
      cells: join(tenths, tenths.map(cells)),
      members: [...tenths.map(id => row(id)), ...(highest ? [row('top1', true)] : [])],
    };
  });
}

const column = (parts: readonly Cells[], index: number) => parts.map(cells => cells[index]);

const SECTORS = [
  { name: 'Farming, mining and energy', ids: ['agri', 'mining', 'utilities'] },
  {
    name: 'Factories',
    ids: ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'],
  },
  { name: 'Building and property', ids: ['construction', 'real_estate'] },
  {
    name: 'Shops, transport, food and hotels',
    ids: ['wholesale', 'retail', 'transport', 'logistics', 'hotels', 'food_service'],
  },
  {
    name: 'Services for business, media',
    ids: ['info_comms', 'banking', 'insurance', 'legal_account', 'prof_other', 'admin_support'],
  },
  {
    name: 'Services for people, the state',
    ids: ['public_admin', 'education', 'health', 'social_care', 'arts_sport', 'personal_household'],
  },
] as const;

function bySector(
  country: Country,
  cells: (sector: string) => Cells,
  join: (parts: readonly Cells[]) => Cells,
): Row[] {
  const { iso3 } = country;
  return SECTORS.map(({ name, ids }) => ({
    id: ids[0],
    name,
    iso3,
    cells: join(ids.map(cells)),
    members: ids.map(id => ({
      id,
      name: sectorShortName[id] ?? id,
      iso3,
      cells: cells(id),
      members: [],
    })),
  }));
}

/** The world's sectors in this order are all of them. The test compares it with the taxonomy. */
export const SECTOR_IDS: readonly string[] = SECTORS.flatMap(({ ids }) => ids);

const people = (country: Country, share: MaybeCell) => times(read(country, 'employment'), share);

const dollars = (country: Country, share: MaybeCell) => times(read(country, 'gdp'), share);

const occupations: Table = {
  id: 'occupations',
  section: 'People',
  name: 'Occupations',
  title: ['What people in ', ' do'],
  head: 'Work',
  explain:
    'Everyone who works, in eight groups. A group is the sum of its occupations, its pay their average.',
  members: ['occupation', 'occupations'],
  empty: place => `We found no count of the kinds of work people do in ${place}.`,
  first: 0,
  columns: [
    { name: 'People', unit: 'people', how: 'People are everyone working times the share.' },
    { name: 'Share of all work', unit: 'share', bar: true },
    {
      name: 'Pay a year',
      unit: 'usd_per_year',
      how: 'Pay is the average pay of the country times how this work compares with it.',
    },
    {
      name: 'Share of all pay',
      unit: 'share',
      bar: true,
      how: 'The share of all pay is the share of the workers times how their pay compares with the average.',
    },
  ],
  rows(country, taxonomy) {
    const { iso3 } = country;
    const cells = (of: IndicatorId, pay: IndicatorId, id: string) => {
      const share = read(country, of, id);
      const ratio = read(country, pay, id);
      return [
        people(country, share),
        share,
        times(read(country, 'average_pay'), ratio),
        times(share, ratio),
      ];
    };
    // A detailed job is shown only where it was counted, also where we had to lower that count. A split borrowed from another country is not shown: its
    // people stay inside the occupation above it, which says so.
    const isLowered = (id: string) =>
      factOf(country, 'employment_by_occupation', id)?.counts === 'lowered';
    const counted = ({ id }: Taxonomy['occupations'][number]) =>
      isLowered(id) || read(country, 'employment_by_occupation', id)?.quality !== 'estimated';
    const row = (
      { id, name, parent }: Taxonomy['occupations'][number],
      hidden: readonly string[] = [],
    ): Row => ({
      id,
      name,
      iso3,
      cells: cells('employment_by_occupation', 'pay_by_occupation', id),
      members: [],
      ...(parent !== undefined && { part: true }),
      ...(isLowered(id) && {
        note: 'The published count is higher. We lowered it, because it would hardly fit into the occupation above. Both numbers stand below, under “Exact place and checks”.',
      }),
      ...(hidden.length > 0 && {
        note: `It includes ${hidden.join(', ').toLowerCase()}, which are counted on their own only in some countries, not here.`,
      }),
    });
    return GROUP_IDS.map(group => {
      const own = taxonomy.occupations.filter(one => one.group === group);
      return {
        id: group,
        name: GROUP_NAMES[group],
        iso3,
        cells: cells('employment_by_group', 'pay_by_group', group),
        members: own
          .filter(({ parent }) => parent === undefined)
          .flatMap(one => {
            const details = own.filter(({ parent }) => parent === one.id);
            const hidden = details.filter(detail => !counted(detail)).map(({ name }) => name);
            return [row(one, hidden), ...details.filter(counted).map(detail => row(detail))];
          }),
      };
    });
  },
};

const bands: Table = {
  id: 'income',
  section: 'People',
  name: 'Income bands',
  title: ['How income is shared in ', ''],
  head: 'People',
  explain:
    'If its people were 100, standing in a line from the lowest income to the highest. A group is the sum of its two tenths.',
  members: ['tenth', 'tenths'],
  empty: place => `We found no published figures on how income is shared in ${place}.`,
  columns: [
    { name: 'Share of all income', unit: 'share', bar: true },
    {
      name: 'Against the average',
      unit: 'ratio',
      how: 'Against the average: the share of all income, divided by the share of the people.',
    },
    { name: 'Share of all wealth', unit: 'share', bar: true },
    { name: 'Share of all taxes', unit: 'share' },
  ],
  rows(country) {
    const size = (band: string) => (band === 'top1' ? 0.01 : 0.1);
    const cells = (band: string) => {
      const income = read(country, 'income_share_by_band', band);
      return [
        income,
        derive([income], share => share / size(band)),
        read(country, 'wealth_share_by_band', band),
        read(country, 'tax_share_by_band', band),
      ];
    };
    return byIncome(country, cells, (_, parts) => {
      const income = sum(column(parts, 0));
      return [
        income,
        derive([income], share => share / 0.2),
        sum(column(parts, 2)),
        sum(column(parts, 3)),
      ];
    });
  },
};

/** What a source gives only as a part of another column. It isn't missing: it stands there. */
const WITHIN: Readonly<Partial<Record<(typeof INCOME_IDS)[number], string>>> = {
  self_employment:
    'The source gives income from own work or business here only in one sum with rent, interest and profits, so both stand in that column.',
  pensions: 'Benefits include pensions.',
};

/** Its own numbers are there, so what has none stands within them. */
function within(row: Row): Row {
  const isKnown = row.cells.some(cell => cell !== undefined && cell !== null);
  return {
    ...row,
    cells: row.cells.map((cell, index) =>
      isKnown && cell === undefined && WITHIN[INCOME_IDS[index]!] ? null : cell,
    ),
    members: row.members.map(within),
  };
}

const sources: Table = {
  id: 'income-sources',
  section: 'People',
  name: 'Where income comes from',
  title: ['Where income in ', ' comes from'],
  head: 'People',
  explain:
    'What income is made of, in a line from the lowest income to the highest. A group is the average of its two tenths.',
  members: ['tenth', 'tenths'],
  empty: place =>
    `How much of each income comes from wages, business, rent, pensions and benefits is published only for some countries, most of them rich, and ${place} is not among them yet.`,
  columns: INCOME_IDS.map((id, index) => ({
    name: INCOME_NAMES[id],
    unit: 'share' as const,
    ...(index === 0 && { bar: true }),
    ...(id in WITHIN && { away: WITHIN[id] }),
  })),
  rows(country) {
    const cells = (band: string) =>
      INCOME_IDS.map(source => read(country, 'income_source_by_band', band, source));
    return byIncome(country, cells, (tenths, parts) =>
      INCOME_IDS.map((_, index) =>
        average(
          tenths.map((band, k) => ({
            cell: parts[k]![index],
            weight: read(country, 'income_share_by_band', band),
          })),
        ),
      ),
    ).map(within);
  },
};

export const RELIGION = 'religion';

const religion: Table = {
  id: RELIGION,
  section: 'People',
  name: 'Religion',
  title: ['Religion in ', ''],
  head: 'Religion',
  explain:
    'Everyone who lives there, children too, by the religion they are counted with, or none.',
  members: ['group', 'groups'],
  empty: place => `Our source has no figures on religion for ${place}.`,
  first: 0,
  columns: [
    { name: 'Share of all people', unit: 'share', bar: true },
    {
      name: 'People',
      unit: 'people',
      how: 'People are everyone who lives there times the share, rounded as roughly as the share is.',
    },
  ],
  rows: religionRows,
};

const businesses: Table = {
  id: 'business',
  section: 'Economy',
  name: 'Kinds of business',
  title: ['Where people in ', ' work'],
  head: 'Business',
  explain: 'Every company and public service by what it does. A group is the sum of its kinds.',
  members: ['kind of business', 'kinds of business'],
  empty: place => `We found no count of the people in each kind of business in ${place}.`,
  first: 0,
  columns: [
    { name: 'People', unit: 'people', how: 'People are everyone working times the share.' },
    { name: 'Share of all work', unit: 'share', bar: true },
    { name: 'Companies', unit: 'count' },
    { name: 'Sold to households', unit: 'share' },
    { name: 'Sold abroad', unit: 'share' },
  ],
  rows(country) {
    return bySector(
      country,
      id => {
        const share = read(country, 'employment_by_sector', id);
        return [
          people(country, share),
          share,
          read(country, 'sector_firms', id),
          read(country, 'sector_household_share', id),
          read(country, 'sector_export_share', id),
        ];
      },
      // What a group sells to whom would need its sales, which nobody publishes for every country.
      parts => [
        sum(column(parts, 0)),
        sum(column(parts, 1)),
        sum(column(parts, 2)),
        undefined,
        undefined,
      ],
    );
  },
};

const production: Table = {
  id: 'gdp',
  section: 'Economy',
  name: 'Who makes the GDP',
  title: ['Which business makes the GDP of ', ''],
  head: 'Business',
  explain:
    'GDP is everything a country produces in a year. A group is the sum of its kinds of business.',
  members: ['kind of business', 'kinds of business'],
  empty: place => `We found no figures on what each kind of business adds to the GDP of ${place}.`,
  first: 0,
  columns: [
    {
      name: 'Adds in a year',
      unit: 'usd_per_year',
      how: 'What it adds in a year is the GDP times its share.',
    },
    { name: 'Share of GDP', unit: 'share', bar: true },
    { name: 'Share of all work', unit: 'share', bar: true },
    {
      name: 'For each worker',
      unit: 'usd_per_year',
      how: 'For each worker: what it adds in a year, divided by the people who work there.',
      note: 'Inside a group we often had to share out its value by the number of workers. So “For each worker” stands only where the value was measured.',
      away: 'The value of each kind of business was shared out by its number of workers here, so a value for each worker would only repeat our assumption.',
    },
  ],
  rows(country) {
    const line = (value: Cell | undefined, work: Cell | undefined, measured: boolean): Cells => {
      const adds = dollars(country, value);
      // An estimate made from the number of workers says nothing about the value of each.
      const each = measured
        ? derive([adds, people(country, work)], (made, workers) => made / workers)
        : null;
      return [adds, value, work, each];
    };
    const isMeasured = (id: string) =>
      read(country, 'sector_value_added', id)?.quality === 'measured';
    // Building is never split. Where it was measured, the country has accounts, and all groups in them are measured.
    const accounts = isMeasured('construction');
    return bySector(
      country,
      id =>
        line(
          read(country, 'sector_value_added', id),
          read(country, 'employment_by_sector', id),
          isMeasured(id),
        ),
      parts => line(sum(column(parts, 1)), sum(column(parts, 2)), accounts),
    );
  },
};

const WORK_MONEY = ['gdp_share_by_group', 'consumption_share_by_group'] as const;

const workMoney: Table = {
  id: 'work-money',
  section: 'Economy',
  name: 'Making and spending',
  title: ['What each kind of work in ', ' makes and spends'],
  head: 'Work',
  explain:
    'Our estimate for the eight kinds of work: their share of the people who work, of the GDP they make, of what their households spend and of what is invested.',
  members: ['kind of work', 'kinds of work'],
  first: 1,
  empty: place =>
    `We can’t yet estimate what each kind of work makes and spends in ${place}: it needs a count of the kinds of work people do.`,
  columns: [
    { name: 'Share of all work', unit: 'share', bar: true },
    {
      name: 'Share of GDP',
      unit: 'share',
      bar: true,
      how: 'What each kind of work makes: the value its people add where they work, shared out by kind of business and occupation.',
    },
    {
      name: 'Share of spending',
      unit: 'share',
      bar: true,
      how: 'What the households of each kind of work spend, of all household spending.',
      away: 'Where a kind of work would spend more than twice what it makes, by over 10% of the whole, one of our two estimates is wrong, so spending is left out here.',
    },
    // No column for investment: nobody has measured it by kind of work, and our share only repeated GDP (task 259, B10).
  ],
  rows(country) {
    const { iso3 } = country;
    const [made, spent] = WORK_MONEY.map(of => GROUP_IDS.map(id => read(country, of, id)));
    // The same rule as on the Country screen: two estimates that contradict each other don't stand side by side.
    const torn = GROUP_IDS.some((_, k) => {
      const [a, b] = [made![k], spent![k]];
      return a && b ? contradicts(a.value, b.value) : false;
    });
    return GROUP_IDS.map((id, k) => ({
      id,
      name: GROUP_NAMES[id],
      iso3,
      cells: [read(country, 'employment_by_group', id), made![k], torn ? null : spent![k]],
      members: [],
    }));
  },
};

const plain = (
  country: Country,
  id: FactKey,
  name: string,
  cells: Row['cells'],
  members: readonly Row[] = [],
  part = false,
): Row => ({ id, name, iso3: country.iso3, cells, members, ...(part && { part }) });

const spending: Table = {
  id: 'spending',
  section: 'Economy',
  name: 'Spending and saving',
  title: ['How ', ' uses what it makes'],
  head: 'Use',
  explain:
    'The four uses add up to the GDP, once what is bought abroad is taken off. Small gaps come from the sources.',
  members: ['row', 'rows'],
  columns: [
    {
      name: 'In a year',
      unit: 'usd_per_year',
      how: 'Dollars are the GDP times the share.',
    },
    { name: 'Share of GDP', unit: 'share', bar: true },
    { name: 'Saved out of income', unit: 'share', say: savedWords },
  ],
  rows(country) {
    const consumption = read(country, 'household_consumption');
    const purpose = (id: IndicatorId, name: string, sign = 1) => {
      const share = derive([read(country, id)], value => sign * value);
      return plain(country, id, name, [dollars(country, share), share, null]);
    };
    const saved = (band: string) => read(country, 'saving_rate_by_band', band);
    const tenths = FIFTHS.flatMap(fifth => fifth.tenths);
    const households = FIFTHS.map(({ name, tenths: own }) => {
      const share = times(
        consumption,
        sum(own.map(band => read(country, 'consumption_share_by_band', band))),
      );
      return plain(country, own[0], name, [
        dollars(country, share),
        share,
        average(
          own.map(band => ({
            cell: saved(band),
            weight: read(country, 'income_share_by_band', band),
          })),
        ),
      ]);
    });
    return [
      plain(
        country,
        'household_consumption',
        'Households spend',
        [
          dollars(country, consumption),
          consumption,
          average(
            tenths.map(band => ({
              cell: saved(band),
              weight: read(country, 'income_share_by_band', band),
            })),
          ),
        ],
        households,
      ),
      purpose('investment', 'Invested in buildings, machines, knowledge'),
      purpose('government_consumption', 'The state runs its services'),
      purpose('exports', 'Sold abroad'),
      purpose('imports', 'Bought abroad, taken off', -1),
    ];
  },
};

const state: Table = {
  id: 'state',
  section: 'Economy',
  name: 'The state',
  title: ['What the state in ', ' takes in and spends'],
  head: 'Money',
  explain:
    'Everything that belongs to the state, from the government to the towns. Under its spending stand only the parts that the simulation moves.',
  members: ['kind of tax or spending', 'kinds of tax and spending'],
  columns: [
    {
      name: 'Amount',
      unit: 'usd',
      how: 'Dollars are the GDP times the share.',
    },
    { name: 'Share of GDP', unit: 'share', bar: true },
    {
      name: 'For each person',
      unit: 'usd',
      how: 'For each person: the amount, divided by everyone who lives there.',
    },
  ],
  rows(country) {
    const line = (
      share: Cell | undefined,
      id: string,
      name: string,
      members: readonly Row[] = [],
      part = false,
    ) => {
      const amount = dollars(country, share);
      const each = derive([amount, read(country, 'population')], (all, heads) => all / heads);
      return plain(country, id, name, [amount, share, each], members, part);
    };
    const own = (id: IndicatorId, name: string, members?: readonly Row[], part?: boolean) =>
      line(read(country, id), id, name, members, part);
    const balance = read(country, 'government_balance');
    return [
      own(
        'tax_revenue',
        'Taxes and contributions',
        TAX_IDS.map(id => line(read(country, 'tax_by_type', id), `tax ${id}`, TAX_NAMES[id])),
      ),
      own('government_spending', 'Everything it spends', [
        own('welfare_spending', 'Pensions and support'),
        own('unemployment_spending', 'For people without work', [], true),
        own('health_spending', 'Health'),
        own('police_spending', 'Police'),
        own('prison_spending', 'Prisons'),
      ]),
      own('government_balance', (balance?.value ?? 0) < 0 ? 'Missing, so it borrows' : 'Left over'),
      { ...own('public_debt', 'Its debt, built up over the years'), bare: true },
    ];
  },
};

const COUNTRY_COLUMNS: readonly Column[] = [
  { name: 'People', unit: 'people', region: 'the sum' },
  { name: 'Economy', unit: 'usd_per_year', region: 'the sum' },
  {
    name: 'Economy per person',
    unit: 'usd_per_year',
    bar: true,
    how: 'The economy, divided by everyone who lives there.',
    region: 'the economy of the region, divided by its people',
  },
  {
    name: 'Working',
    unit: 'people',
    how: 'Working: the workforce without those who are out of work.',
    region: 'the sum',
  },
  {
    name: 'Out of work',
    unit: 'share',
    bar: true,
    region: 'the average, in which a country counts by the size of its workforce',
  },
];

export const COUNTRIES_TABLE: Omit<Table, 'rows'> = {
  id: 'countries',
  section: 'World',
  name: 'Countries',
  title: ['Every country', ''],
  head: 'Country',
  explain:
    'Regions show the sum or the average of the countries that have a number. Click a name to go there.',
  members: ['country', 'countries'],
  first: 1,
  columns: COUNTRY_COLUMNS,
};

/** Every country in its region. A region has no records of its own, only its countries have. */
export function countryRows(countries: readonly Country[]): Row[] {
  const regions = [...new Set(countries.map(({ region }) => region))];
  return regions.map(region => {
    const members = countries
      .filter(country => country.region === region)
      .map(country => {
        const count = read(country, 'population');
        const gdp = read(country, 'gdp');
        const jobless = read(country, 'unemployment_rate');
        return {
          id: country.iso3,
          name: country.name,
          iso3: country.iso3,
          cells: [
            count,
            gdp,
            derive([gdp, count], (all, heads) => all / heads),
            derive([read(country, 'workforce'), jobless], (all, share) => all * (1 - share)),
            jobless,
          ],
          members: [],
        };
      });
    const all = members.map(({ cells }) => cells);
    const total = (index: number) => sum(column(all, index).filter(Boolean));
    const both = all.filter(cells => cells[0] && cells[1]);
    const working = all.filter(cells => cells[3] && cells[4]);
    return {
      id: region,
      name: region || 'Elsewhere',
      cells: [
        total(0),
        total(1),
        derive([sum(column(both, 1)), sum(column(both, 0))], (gdp, heads) => gdp / heads),
        total(3),
        average(
          working.map(cells => ({
            cell: cells[4],
            weight: derive([cells[3], cells[4]], (at, share) => at / (1 - share)),
          })),
        ),
      ],
      members,
    };
  });
}

export const TABLES: readonly Table[] = [
  occupations,
  bands,
  sources,
  religion,
  businesses,
  production,
  workMoney,
  spending,
  state,
];
