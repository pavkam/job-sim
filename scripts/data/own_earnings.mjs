// What people earn who work for themselves or for somebody else in the US, 2020 to 2023, and how it moves for the same people. It tests what
// the rule of docs/model/own-business.md gives and is no input of it. Only sums leave data/raw. See docs/research/self_employed_income.md
// Run: node scripts/data/own_earnings.mjs DIR, where DIR has pu2021_csv.zip to pu2024_csv.zip of the Census Bureau. Its site refuses programs, so
// a person fetches them.
import { writeFileSync } from 'node:fs';
import { fellBy, pairsOf, spreadOf, yearOf } from './lib/pay/own_earnings.ts';
import { columnsOf, peopleIn } from './lib/pay/sipp.mjs';

const [, , dir] = process.argv;
const GROUPS = ['own', 'employee'];
const round = (value, digits = 4) => Number(value.toFixed(digits));
const years = {};
const left = {};
for (const release of [2021, 2022, 2023, 2024]) {
  const people = await peopleIn(columnsOf(release, dir + '/pu' + release + '_csv.zip'));
  const counted = [];
  const out = {};
  for (const one of people) {
    const year = yearOf(one);
    if (typeof year === 'string') {
      out[year] = (out[year] ?? 0) + 1;
    } else {
      counted.push(year);
    }
  }
  years[release - 1] = counted;
  left[release - 1] = out;
}
const spread = people => {
  const { mean, zero, loss, ...rest } = spreadOf(people);
  return { ...rest, mean: Math.round(mean), zero: round(zero), loss: round(loss) };
};
const inGroup = (list, group) => list.filter(one => one.group === group);
const tables = Object.fromEntries(
  Object.entries(years).map(([year, people]) => [
    year,
    Object.fromEntries(
      GROUPS.map(group => [
        group,
        {
          all: spread(inGroup(people, group)),
          full: spread(inGroup(people, group).filter(({ full }) => full)),
        },
      ]),
    ),
  ]),
);
// The weight for two years together stands in files that we don't have. So these go by the weight of December of the second year, and by heads.
const moves = [2021, 2022, 2023].map(year => {
  const pairs = pairsOf(years[year - 1], years[year], () => 1);
  return {
    from: year - 1,
    to: year,
    ...Object.fromEntries(
      GROUPS.map(group => {
        const own = pairs.filter(({ after }) => after.group === group);
        const part = list => ({
          people: fellBy(list).people,
          byHeads: round(fellBy(list).part),
          byDecember: round(fellBy(list, ({ after }) => after.weight).part),
        });
        return [
          group,
          {
            stayed: own.length,
            all: part(own),
            full: part(own.filter(({ before, after }) => before.full && after.full)),
            earnedInBoth: part(own.filter(({ after }) => after.earned > 0)),
          },
        ];
      }),
    ),
  };
});
const missing = [
  'lgtwgt2022yr2_csv.zip',
  'lgtwgt2023yr2_csv.zip',
  'lgtwgt2024yr2_csv.zip',
  'lgtrw2024yr2_csv.zip',
  'lgtwgt2024yr3_csv.zip',
];
writeFileSync(
  'scripts/data/lib/pay/own_earnings.json',
  JSON.stringify(
    {
      source:
        'U.S. Census Bureau, Survey of Income and Program Participation, releases of 2021 to 2024, dollars of each year, ages 20 to 62',
      calculated: '2027-01-02',
      tables,
      leftOut: left,
      moves,
      missing,
    },
    null,
    1,
  ) + '\n',
);
for (const [year, groups] of Object.entries(tables)) {
  console.log(
    year,
    GROUPS.map(group => group + ' ' + JSON.stringify(groups[group])).join('\n     '),
  );
}
console.log(JSON.stringify(moves, null, 1));
