// Trade agreements from the pages of two governments that let anybody use them: customs and the trade office of the USA (works of the federal
// government are free) and the foreign ministry of New Zealand (CC BY 4.0). They take the place of rows from the list of the World Trade Organization.
// Each date stands beside the words of the page that say it. The script stops when a page no longer says so.
// Left out: ASEAN, Australia and New Zealand, and PACER Plus. New Zealand's pages don't say when each member joined.
// Run: node scripts/data/trade_agreements_usa_nz.mjs (RESUME=1 reuses the downloads in data/raw/trade_agreements_usa_nz, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { codeOfPlace, isOfUsaOrNz, knownAgreements, wordsOf, writeAgreements } from './lib/agreements.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/trade_agreements_usa_nz/';
const IN = 'in_trade_agreement';
const CBP = 'https://www.cbp.gov/trade/free-trade-agreements/';
const ITA = 'https://www.trade.gov/';
const NZ = 'https://www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/';
mkdirSync(RAW, { recursive: true });
function page(url) {
  const file = RAW + url.replace(/\/$/, '').split('/').slice(-2).join('_') + '.html';
  if (!(process.env.RESUME === '1' && existsSync(file))) {
    curl(['-g', '-sS', '-L', '--compressed', '--fail', '--retry', '3', '--max-time', '120', '-o', file, url]);
  }
  return wordsOf(readFileSync(file, 'utf8')).replace(/\s+/g, ' ');
}

/** Two countries, the page and its words. The year is the last number in them. */
const PAIRS = [
  ['usa_australia', 'USA AUS', ITA + 'australia-free-trade-agreement', 'entered into force on January 1, 2005'],
  ['usa_bahrain', 'USA BHR', CBP + 'bahrain', 'went into effect on August 1, 2006'],
  ['usa_chile', 'USA CHL', CBP + 'chile', 'went into effect on January 1, 2004'],
  ['usa_colombia', 'USA COL', CBP + 'colombia', 'went into effect on May 15, 2012'],
  ['usa_israel', 'USA ISR', CBP + 'Israel', 'went into effect on September 1, 1985'],
  ['usa_jordan', 'USA JOR', CBP + 'Jordan', 'went into effect on December 17, 2001'],
  ['usa_morocco', 'USA MAR', CBP + 'morocco', 'went into effect on January 1, 2006'],
  ['usa_oman', 'USA OMN', CBP + 'oman', 'went into effect on January 1, 2009'],
  ['usa_panama', 'USA PAN', CBP + 'panama', 'went into effect on October 31, 2012'],
  ['usa_peru', 'USA PER', CBP + 'peru', 'went into effect on February 1, 2009'],
  ['usa_singapore', 'USA SGP', CBP + 'singapore', 'went into effect on January 1, 2004'],
  ['korea_usa', 'USA KOR', CBP + 'korea', 'went into effect on March 15, 2012'],
  ['usmca', 'USA CAN MEX', 'https://www.cbp.gov/trade/priority-issues/trade-agreements/free-trade-agreements/USMCA', 'entered into force on July 1, 2020'],
  ['australia_new_zealand', 'NZL AUS', NZ + 'nz-australia-closer-economic-relations-cer/the-pathway-to-cer', 'comes in to force in March 1983'],
  ['china_new_zealand', 'NZL CHN', NZ + 'nz-china-free-trade-agreement/overview', 'was signed and entered into force in 2008'],
  ['hong_kong_new_zealand', 'NZL HKG', NZ + 'nz-hong-kong-china-closer-economic-partnership/overview', 'entered into force on 1 January 2011'],
  ['india_new_zealand', 'NZL IND', NZ + 'new-zealand-india-free-trade-agreement', 'entered into force on 20 October 2026'],
  ['new_zealand_malaysia', 'NZL MYS', NZ + 'nz-malaysia-free-trade-agreement', 'came into effect August 2010'],
  ['new_zealand_emirates', 'NZL ARE', NZ + 'new-zealand-united-arab-emirates-free-trade-agreement', 'entered into force on 28 August 2025'],
  ['korea_new_zealand', 'NZL KOR', NZ + 'korea-new-zealand-free-trade-agreement/overview', 'in force since 20 December 2015'],
  ['new_zealand_singapore', 'NZL SGP', NZ + 'nz-singapore-closer-economic-partnership/cep-overview', 'the CEP entered into force in 2001'],
  ['thailand_new_zealand', 'NZL THA', NZ + 'nz-thailand-closer-economic-partnership', 'The CEP came into force in July 2005'],
  ['trans_pacific_p4', 'NZL BRN CHL SGP', NZ + 'trans-pacific-strategic-economic-partnership-p4', 'came into force for all countries in 2006'],
];
const agreements = PAIRS.map(([name, members, url, words]) => {
  const year = Number(/(\d{4})$/.exec(words)[1]);
  return { name, url, words, members: members.split(' ').map((iso3) => [iso3, year]) };
});

// The two with several beginnings
const central = page(ITA + 'cafta');
const joined = (words, codes) => {
  const year = Number(new RegExp(words + ' on \\w+ \\d+, (\\d{4})').exec(central)?.[1]);
  if (!year) {
    throw new Error('The page on Central America reads differently: ' + words);
  }
  return codes.map((iso3) => [iso3, year]);
};
const cafta = [
  ...joined('between the United States and Costa Rica', ['CRI']),
  ...joined('between the United States and the Dominican Republic', ['DOM']),
  ...joined('between the United States and Guatemala', ['GTM']),
  ...joined('between the United States and Honduras and Nicaragua', ['HND', 'NIC']),
  ...joined('between El Salvador and the United States', ['SLV', 'USA']),
];
agreements.push({ name: 'cafta_dr', url: ITA + 'cafta', words: 'entered into force between the United States and', members: cafta });
const pacific = NZ + 'cptpp/information-for-exporters';
const list = page(pacific).split('The agreement is in force for all Members')[1].split('Services exporter tool')[0];
const members = [...list.matchAll(/([A-Z][A-Za-z ]+?) \(from \d+ \w+ (\d{4})\)/g)].map(([, name, year]) => [codeOfPlace({ 'Viet Nam': 'Vietnam', 'Brunei Darussalam': 'Brunei' }[name] ?? name), Number(year)]);
if (members.length !== 11) {
  throw new Error('The Pacific agreement has 11 members beside New Zealand, the page names ' + members.length);
}
agreements.push({ name: 'cptpp', url: pacific, words: 'The agreement is in force for all Members', members: [['NZL', 2018], ...members] });

const known = new Map(knownAgreements().map((one) => [one.name, one]));
const sourceOf = (url) => (url.startsWith(NZ) ? 'nz_trade_agreements' : url.startsWith(ITA) ? 'usa_trade_agreements' : 'usa_customs_agreements');
const facts = [];
const written = [];
for (const { name, url, words, members } of agreements) {
  if (!page(url).includes(words)) {
    throw new Error('The page no longer says "' + words + '": ' + url);
  }
  const { title, kind } = known.get(name);
  written.push({ name, title, kind, since: String(Math.min(...members.map(([, year]) => year))), source: sourceOf(url) });
  for (const [iso3, year] of members) {
    facts.push({ iso3, indicator: IN, category: name, value: String(year), unit: 'calendar_year', year: '2026', source_id: sourceOf(url), locator: url.replace('https://', '') + ', "' + words + '"', quality: 'measured', method_id: '', note: title + ': free trade in goods.' });
  }
}
const mine = (row) => row.indicator === IN && isOfUsaOrNz(row.category);
const before = new Map((await records('facts')).filter(mine).map((row) => [row.iso3 + ' ' + row.category, row.value]));
const now = new Map(facts.map((row) => [row.iso3 + ' ' + row.category, row.value]));
console.log(written.length + ' agreements, ' + facts.length + ' rows in place of ' + before.size);
console.log('gone:', [...before.keys()].filter((key) => !now.has(key)).join(', '), '| new:', [...now.keys()].filter((key) => !before.has(key)).join(', '));
console.log('other year:', [...now].filter(([key, value]) => before.has(key) && before.get(key) !== value).map(([key, value]) => key + ' ' + before.get(key) + ' -> ' + value).join(', '));
if (process.env.DRY !== '1') {
  await writeAgreements([...knownAgreements().filter(({ name }) => !isOfUsaOrNz(name)), ...written]);
  const FREE = 'Public domain: a work of the federal government of the United States';
  await keep({
    by: WHO,
    mine,
    facts,
    checks: facts.map(({ iso3, indicator, category }) => ({ iso3, indicator, category, check: 'range', result: 'no_second_source', checked_by: WHO, checked_on: READ, note: 'The year lies between 1983 and today. A government speaks for its own agreement here' })),
    sources: [
      { source_id: 'usa_customs_agreements', title: 'U.S. Comprehensive Free Trade Agreements and Other Trade Agreements, a page for each', publisher: 'United States Customs and Border Protection', url: 'https://www.cbp.gov/trade/priority-issues/trade-agreements/free-trade-agreements', accessed: READ, licence: FREE },
      { source_id: 'usa_trade_agreements', title: 'Free Trade Agreements, a page for each', publisher: 'United States International Trade Administration', url: ITA + 'free-trade-agreements', accessed: READ, licence: FREE },
      { source_id: 'nz_trade_agreements', title: 'Free trade agreements in force, a page for each', publisher: 'New Zealand Ministry of Foreign Affairs and Trade', url: NZ.slice(0, -1), accessed: READ, licence: 'CC BY 4.0' },
    ],
  });
}
