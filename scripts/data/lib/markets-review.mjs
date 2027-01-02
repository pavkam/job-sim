import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { wordsOf, codeOfPlace } from './agreements.mjs';
import { readTable } from './csv.mjs';

export const markets = ['in_trade_agreement', 'customs_rate_paid'];
const uk = {
  albania: ['Albania', 'ALB'],
  australia: ['Australia', 'AUS'],
  cameroon: ['Cameroon', 'CMR'],
  canada: ['Canada', 'CAN'],
  cariforum_states: ['CARIFORUM', 'ATG BHS BRB BLZ DMA DOM GRD GUY JAM KNA LCA SUR TTO VCT'],
  central_america: ['Central America', 'CRI GTM HND NIC PAN SLV'],
  chile: ['Chile', 'CHL'],
  colombia_ecuador_and_peru: ['Andean Countries', 'COL ECU PER'],
  cote_d_ivoire: ["Côte d'Ivoire", 'CIV'],
  eastern_and_southern_africa_states: ['Eastern and Southern African States', 'MDG MUS SYC ZWE'],
  egypt: ['Egypt', 'EGY'],
  faroe_islands: ['Faroe Islands', 'FRO'],
  georgia: ['Georgia', 'GEO'],
  ghana: ['Ghana', 'GHA'],
  iceland_liechtenstein_and_norway: ['Iceland-Norway', 'ISL NOR'],
  india: ['India', 'IND'],
  israel: ['Israel', 'ISR'],
  japan: ['Japan', 'JPN'],
  jordan: ['Jordan', 'JOR'],
  kenya: ['Kenya', 'KEN'],
  korea: ['Korea', 'KOR'],
  kosovo: ['Kosovo', 'XKX'],
  lebanon: ['Lebanon', 'LBN'],
  mexico: ['Mexico', 'MEX'],
  moldova: ['Moldova', 'MDA'],
  morocco: ['Morocco', 'MAR'],
  new_zealand: ['New Zealand', 'NZL'],
  north_macedonia: ['North Macedonia', 'MKD'],
  pacific_states: ['Pacific States', 'FJI PNG SLB WSM'],
  palestine: ['Palestinian Authority', 'PSE'],
  sacu_and_mozambique: ['Southern African Customs Union and Mozambique', 'BWA LSO MOZ NAM SWZ ZAF'],
  serbia: ['Serbia', 'SRB'],
  singapore: ['Singapore', 'SGP'],
  switzerland_liechtenstein: ['Switzerland', 'CHE LIE'],
  tunisia: ['Tunisia', 'TUN'],
  turkey: ['Turkey', 'TUR'],
  ukraine: ['Ukraine', 'UKR'],
  vietnam: ['Viet Nam', 'VNM'],
};
const later = {
  Albania: [2, 2021],
  Australia: [8, 2023],
  Ghana: [43, 2021],
  India: [49, 2026],
  Jordan: [56, 2021],
  'New Zealand': [77, 2023],
  Serbia: [87, 2021],
};
function ukCoverage() {
  const path = 'data/raw/trade_agreements_uk/';
  const get = file => readFileSync(path + file, 'utf8');
  const starting = wordsOf(get('law_2020-12-31.html')),
    latest = wordsOf(get('law_now.html'));
  const list = wordsOf(JSON.parse(get('list.json')).details.body);
  const partners = new Map();
  for (const line of list.split('\n')) {
    const [country, name, entry] = line.split(' | ').map(s => s.trim());
    if (!entry || name === 'Agreement' || name.includes('Comprehensive and Progressive')) {
      continue;
    }
    if (country === 'Liechtenstein' && name.includes('Norway')) {
      continue;
    }
    const code = codeOfPlace(country);
    assert(!partners.has(code) && entry.length > 0, code);
    partners.set(code, name);
  }
  assert(partners.get('LIE').includes('Switzerland'));
  assert(!partners.has('COM') && !partners.has('ZMB'));
  assert(
    latest.includes('Madagascar on 4th November 2021') &&
      /F31 Words in Sch\. 1 substituted \(1\.8\.2024\)/.test(latest),
  );
  const covered = new Map();
  for (const [suffix, [tariff, codes]] of Object.entries(uk)) {
    const partnersOf = codes.split(' ');
    const names = partnersOf.map(code => partners.get(code));
    if (suffix === 'switzerland_liechtenstein') {
      assert(names.every(n => n?.includes('Switzerland')) && names[1].includes('Liechtenstein'));
    } else {
      assert(names.every(Boolean) && new Set(names).size === 1, suffix + ' ' + names.join(', '));
    }
    for (const code of partnersOf) {
      partners.delete(code);
    }
    const term = 'The ' + tariff + ' Preferential Tariff';
    let from = 2021;
    let source = 'present in the 31 December 2020 text for 2021';
    if (!starting.includes(term)) {
      const [reference, year] = later[tariff] ?? [];
      const line = latest.split('\n').find(l => l.includes(term));
      assert(line?.includes('F' + reference + ' '), tariff + ' schedule');
      const change = latest.split('\n').find(l => l.trim().startsWith('F' + reference + ' Words'));
      assert(
        change?.includes('inserted') && change.includes('.' + year + ')'),
        tariff + ' commencement',
      );
      from = year;
      source = 'amendment F' + reference + ' for ' + year;
    }
    for (const code of ['GBR', ...partnersOf]) {
      const key = 'uk_' + suffix + '/' + code;
      const locator =
        code === 'MDG'
          ? 'Madagascar entered under F31 on 1 August 2024'
          : tariff + ' tariff, ' + source;
      const detail = code === 'LIE' ? ' Liechtenstein uses the Swiss goods agreement.' : '';
      covered.set(key, [
        code === 'MDG' ? 2024 : from,
        'UK government list in effect and preferential tariff regulations, schedule 1. ' +
          locator +
          '.' +
          detail,
      ]);
    }
  }
  assert.equal(partners.size, 0, [...partners.keys()].join(' '));
  assert.equal(covered.size, 109);
  return covered;
}

// Membership and effective years from government release notices. Validate each against the text of the archived page.
const beginnings = {
  usa_australia: [2005, 'USA AUS'],
  usa_bahrain: [2006, 'USA BHR'],
  usa_chile: [2004, 'USA CHL'],
  usa_colombia: [2012, 'USA COL'],
  usa_israel: [1985, 'USA ISR'],
  usa_jordan: [2001, 'USA JOR'],
  usa_morocco: [2006, 'USA MAR'],
  usa_oman: [2009, 'USA OMN'],
  usa_panama: [2012, 'USA PAN'],
  usa_peru: [2009, 'USA PER'],
  usa_singapore: [2004, 'USA SGP'],
  korea_usa: [2012, 'USA KOR'],
  usmca: [2020, 'USA CAN MEX'],
  australia_new_zealand: [1983, 'NZL AUS'],
  china_new_zealand: [2008, 'NZL CHN'],
  hong_kong_new_zealand: [2011, 'NZL HKG'],
  india_new_zealand: [2026, 'NZL IND'],
  new_zealand_malaysia: [2010, 'NZL MYS'],
  new_zealand_emirates: [2025, 'NZL ARE'],
  korea_new_zealand: [2015, 'NZL KOR'],
  new_zealand_singapore: [2001, 'NZL SGP'],
  thailand_new_zealand: [2005, 'NZL THA'],
  trans_pacific_p4: [2006, 'NZL BRN CHL SGP'],
};
function readNotice(f) {
  const [url, quote] = f.locator.split(', "');
  const path = url.split('/').slice(-2).join('_');
  assert(/^[a-zA-Z0-9._-]+$/.test(path));
  const body = wordsOf(
    readFileSync('data/raw/trade_agreements_usa_nz/' + path + '.html', 'utf8'),
  ).replace(/\s+/g, ' ');
  assert(body.includes(quote.slice(0, -1)), path);
  return body;
}
function agreements({ facts, add }) {
  const seen = ukCoverage();
  const official = facts.filter(
    f =>
      f.indicator === 'in_trade_agreement' &&
      [
        'uk_preferential_tariffs',
        'nz_trade_agreements',
        'usa_trade_agreements',
        'usa_customs_agreements',
      ].includes(f.source_id),
  );
  for (const [treaty, [year, codes]] of Object.entries(beginnings)) {
    const f = official.find(r => r.category === treaty);
    const page = readNotice(f);
    const dates = [
      ...page.matchAll(
        /(?:came into|comes in to|entered into|went into|in) (?:force|effect)(?: (?:since|for all countries|in|on))? [^.;]{0,22}?((?:19|20)\d{2})/gi,
      ),
    ].map(m => Number(m[1]));
    assert(dates.includes(year), treaty + ' effective dates ' + dates);
    for (const code of codes.split(' ')) {
      seen.set(treaty + '/' + code, [
        year,
        'Checked parties and commencement against the government agreement notice, ' +
          year +
          '. The recorded value is the effective year. The source was consulted in 2026.',
      ]);
    }
  }
  const central = readNotice(official.find(r => r.category === 'cafta_dr'));
  const cafta = {
    CRI: 'Costa Rica',
    DOM: 'Dominican Republic',
    GTM: 'Guatemala',
    HND: 'Honduras and Nicaragua',
    NIC: 'Honduras and Nicaragua',
    SLV: 'El Salvador and the United States',
    USA: 'El Salvador and the United States',
  };
  for (const [code, phrase] of Object.entries(cafta)) {
    const start = central.match(new RegExp(phrase + ' on (\\w+ \\d+, (\\d{4}))'));
    assert(start, code);
    seen.set('cafta_dr/' + code, [
      Number(start[2]),
      'US International Trade Administration, CAFTA-DR schedule. ' +
        phrase +
        ' on ' +
        start[1] +
        '.',
    ]);
  }
  const pacific = readNotice(official.find(r => r.category === 'cptpp'));
  const schedule = pacific
    .split('The agreement is in force for all Members')[1]
    .split('Services exporter tool')[0];
  for (const match of schedule.matchAll(/([A-Z][A-Za-z ]+?) \(from (\d+ \w+ (\d{4}))\)/g)) {
    const name = match[1].trim();
    const code = codeOfPlace(
      { 'Viet Nam': 'Vietnam', 'Brunei Darussalam': 'Brunei' }[name] ?? name,
    );
    seen.set('cptpp/' + code, [
      Number(match[3]),
      'New Zealand MFAT, CPTPP exporter guidance. Applied with ' + name + ' from ' + match[2] + '.',
    ]);
  }
  assert(pacific.includes('30 December 2018'));
  seen.set('cptpp/NZL', [
    2018,
    'New Zealand MFAT, CPTPP exporter guidance. The original parties began applying it on 30 December 2018.',
  ]);
  assert.equal(seen.size, 177);
  for (const f of official) {
    const key = f.category + '/' + f.iso3;
    const [year, note] = seen.get(key) ?? [];
    assert.equal(f.year, '2026', key);
    assert.equal(Number(f.value), year, key);
    add(f, year, note, { check: 'source_reread', year: '2026' });
    seen.delete(key);
  }
  assert.equal(seen.size, 0);
}
function rates({ facts, add, history }) {
  const table = readFileSync('data/raw/trade_customs/usafacts.html', 'utf8').replaceAll('\\"', '"');
  assert(table.includes('(August 2026 and 2025)'));
  const aliases = {
    Eswatini: 'SWZ',
    Brunei: 'BRN',
    Micronesia: 'FSM',
    Czechia: 'CZE',
    'Cabo Verde': 'CPV',
    Russia: 'RUS',
    'The Bahamas': 'BHS',
    Burma: 'MMR',
    'South Korea': 'KOR',
    Laos: 'LAO',
    "Cote d'Ivoire": 'CIV',
    'Holy See': 'VAT',
    'Sao Tome and Principe': 'STP',
  };
  const codes = new Map([
    ...readTable('data/taxonomy/countries.csv').map(r => [r.name, r.iso3]),
    ...Object.entries(aliases),
  ]);
  const values = new Map();
  for (const detail of table.matchAll(
    /\{"2025":"([^"]*)","Country":"([^"]+)","Recent month":"([^"]+)"\}/g,
  )) {
    const partner = codes.get(detail[2]);
    assert(partner && !values.has(partner), detail[2]);
    values.set(partner, [Number(detail[3]), Number(detail[1])]);
  }
  assert.equal(values.size, 195);
  let entered = 0;
  for (const f of facts.filter(f => f.indicator === 'customs_rate_paid')) {
    const [august, last] = values.get(f.category);
    assert(f.iso3 === 'USA' && f.year === '2026' && f.locator.includes('August 2026'));
    assert(f.note.includes((last * 100).toFixed(1) + '%'));
    values.delete(f.category);
    if (history(f).some(c => c.cells.own === 'yes' && c.cells.checked_by === 'lead')) {
      assert.equal(
        +f.value,
        august > 0 && august < 0.00001 ? +august.toPrecision(5) : +august.toFixed(5),
      );
      entered++;
      continue;
    }
    add(
      f,
      august,
      'USAFacts partner table, Census series. August 2026 rate as a share of all goods imports from this origin, compared at five decimal places. Read 2025 separately. A rate on dutiable imports alone needs a separate denominator.',
      { check: 'source_reread', rounded: +august.toFixed(5) },
    );
  }
  assert.equal(entered, 27);
  assert.equal(values.size, 0);
}
export function marketReview(review) {
  agreements(review);
  rates(review);
}
