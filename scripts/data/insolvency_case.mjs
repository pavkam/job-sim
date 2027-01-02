/**
 * The World Bank's case of a hotel that can't pay its bank, as it was in May 2019 (Doing Business 2020). Writes model/hotelCase.json.
 * It is history: the Bank ended the report in 2021. Nothing is filled. See docs/model/hotel-case.md.
 * Save these first with scripts/data/lib/download.mjs in data/raw/insolvency/: rcov.json, durs.json, cost.json and otcm.json, each
 * https://api.worldbank.org/v2/country/all/indicator/RESLV.ISV.<code>?format=json&per_page=20000&date=2004:2020&source=1
 * Run: node scripts/data/insolvency_case.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { hotelCases } from './lib/hotelCases.mjs';

const read = name => JSON.parse(readFileSync('data/raw/insolvency/' + name + '.json', 'utf8'))[1];
const places = hotelCases({ recovery: read('rcov'), years: read('durs'), cost: read('cost'), outcome: read('otcm') }, '2019');
writeFileSync(
  'model/hotelCase.json',
  JSON.stringify(
    {
      from: {
        source: 'world_bank_hotel_case',
        codes: ['RESLV.ISV.RCOV.RT', 'RESLV.ISV.DURS.YR', 'RESLV.ISV.COST.ZS', 'RESLV.ISV.OTCM'],
        read: '2027-01-02',
      },
      year: 2019,
      places,
    },
    undefined,
    2,
  ) + '\n',
);
console.log(Object.keys(places).length + ' places');
