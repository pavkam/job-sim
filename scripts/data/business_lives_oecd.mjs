// How many businesses open and close in a normal year, and how many new ones are still there later, for countries outside Europe that report to the OECD.
// Run: node scripts/data/business_lives_oecd.mjs (RESUME=1 reuses the downloads in data/raw/business_lives_oecd). The same twelve numbers as business_lives.mjs.
import { existsSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { keep, records } from '../world/records.mjs';
import { readTable } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const scopeOnly=process.argv.includes('--scope');
const READ = '2026-12-31';
const RAW = 'data/raw/business_lives_oecd/';
const SOURCE = 'oecd_business_demography';
mkdirSync(RAW, { recursive: true });
const round = (x, n = 4) => Number(x.toPrecision(n));
const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;
// Up to a quarter apart is the usual change between years, up to half we put down to the years, more stays open.
const judge = (gap) => (Math.abs(gap) <= 25 ? 'agrees' : Math.abs(gap) <= 50 ? 'differs_explained' : 'differs_open');

// Years without a slump. The pandemic is left out.
const NORMAL = [2017, 2018, 2019, 2022, 2023, 2024];
const EARLIER = [2012, 2013, 2014, 2015, 2016];
// What we take from each country: those with employees, and in Korea every business too.
//  Left out: Costa Rica (ten times more still there than had opened), Colombia (breaks between 2017 and 2018),
//  Mexico (filled in between two censuses) and Japan (one number for all businesses together).
const COUNTRIES = {
  BRA: { who: ['ENT_EMP'] },
  CAN: { who: ['ENT_EMP'] },
  ISR: { who: ['ENT_EMP'] },
  KOR: { who: ['ENT_EMP', 'ENT_ALL'] },
  NZL: { who: ['ENT_EMP'] },
};
// The parts that make a kind. Each part may be reported whole or in pieces.
const LIGHT = [['C13_14', 'C13+C14'], ['C15'], ['C16'], ['C17_18', 'C17+C18'], ['C31_32', 'C31+C32']];
const KINDS = {
  agri: [['A']],
  mining: [['B']],
  mfg_food: [['C10T12', 'C10+C11+C12']],
  mfg_light: LIGHT,
  mfg_process: [['C19'], ['C20'], ['C21'], ['C22'], ['C23']],
  mfg_metal: [['C24_25', 'C24+C25'], ['C28'], ['C33']],
  mfg_elec_veh: [['C26'], ['C27'], ['C29_30', 'C29+C30']],
  utilities: [['D+E', 'D35+E', 'D_E']],
  construction: [['F']],
  wholesale: [['G46']],
  retail: [['G45'], ['G47']],
  transport: [['H49'], ['H50'], ['H51']],
  logistics: [['H52'], ['H53']],
  hotels: [['I55']],
  food_service: [['I56']],
  info_comms: [['J']],
  banking: [['K64'], ['K66']],
  insurance: [['K65']],
  real_estate: [['L', 'L68']],
  legal_account: [['M69']],
  prof_other: [['M70'], ['M71'], ['M72'], ['M73'], ['M74'], ['M75']],
  admin_support: [['N']],
  education: [['P', 'P85']],
  health: [['Q86']],
  social_care: [['Q87_88', 'Q87+Q88']],
  arts_sport: [['R']],
  personal_household: [['S95'], ['S96']],
};
const SMALL = 100;
const WHOSE = {
  ENT_ALL: ['businesses', 'All businesses, people who work alone too', 'D'],
  ENT_EMP: ['employers', 'Only those with employees: opening is the first employee, closing is the end of the last one, with or without the end of the business', 'D_EMPL'],
};
const facts = [];
const checks = [];
const published = { compared: 0, off: [] };

for (const [iso3, { who }] of Object.entries(COUNTRIES)) {
  if (scopeOnly && iso3 !== 'KOR') {continue;}
  const name = RAW + iso3 + '.csv';
  if (!scopeOnly && !(process.env.RESUME === '1' && existsSync(name))) {
    curl(['-sS', '-L', '--fail', '--max-time', '500', '-A', 'Mozilla/5.0 (data research)', '-o', name, 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.TPS,DSD_SDBSBD_ISIC4@DF_BD_API,/A.' + iso3 + '.ENT.._T....?startPeriod=2008&dimensionAtObservation=AllDimensions&format=csvfile']);
  }
  const cells = new Map();
  for (const r of readTable(name).filter((row) => row.OBS_VALUE !== '' && row.SIZE_CLASS === '_T')) {
    cells.set([r.ENT_TYPE, r.VAR.split(' ')[0], r.ACTIVITY, r.TIME_PERIOD].join('|'), Number(r.OBS_VALUE));
  }
  for (const type of who) {
    const [name2, whose, died] = WHOSE[type];
    const one = (what, code, year) => cells.get([type, what, code, year].join('|'));
    /** Several numbers of one kind in the same parts, each part whole or in pieces. Nothing where a part is missing. */
    const read = (kind, wants) => {
      const parts = KINDS[kind].map((ways) => ways.map((way) => wants.map(([what, year]) => way.split('+').reduce((a, code) => a + (one(what, code, year) ?? NaN), 0))).find((v) => v.every(Number.isFinite)));
      return parts.every(Boolean) ? parts.reduce((a, v) => a.map((x, i) => x + v[i])) : null;
    };
    const codes = (kind) => KINDS[kind].map((ways) => ways[0]).join('+');
    // The rates that the OECD prints itself, against our division.
    const compare = (kind, what, year, ours) => {
      const code = KINDS[kind].length === 1 ? KINDS[kind][0].find((c) => one(what, c, year) !== undefined) : undefined;
      if (code) {
        published.compared++;
        if (Math.abs(one(what, code, year) - 100 * ours) > 1) {
          published.off.push([iso3, type, kind, what, year, one(what, code, year), round(100 * ours, 3)].join(' '));
        }
      }
    };
    const add = (indicator, category, value, years, rest, second) => {
      facts.push({ iso3, indicator: name2 + '_' + indicator, category, value: round(value), unit: 'share', year: years.at(-1), source_id: SOURCE, quality: 'measured', ...rest });
      const gap = second ? (100 * (value - second.value)) / second.value : 0;
      checks.push({
        iso3,
        indicator: name2 + '_' + indicator,
        category,
        check: 'range',
        checked_by: 'researcher-2',
        checked_on: READ,
        ...(second
          ? { second_source_id: SOURCE, second_value: round(second.value), difference_pct: round(gap, 3), result: judge(gap), second_year: second.year, note: second.note }
          : { second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', note: 'Each country has one office that counts this' }),
      });
    };
    for (const kind of Object.keys(KINDS)) {
      const turnover = (years) => years.map((y) => [y, read(kind, [['ENTR', y], ['B', y], [died, y]])]).filter(([, v]) => v && v[0] >= SMALL).map(([y, [n, b, d]]) => ({ y, opening: b / n, closing: d / n }));
      const last = turnover(NORMAL);
      const first = turnover(EARLIER);
      const [used, other] = last.length >= 2 ? [last, first] : [first, []];
      if (used.length >= 2) {
        const years = used.map((u) => u.y);
        for (const [what, rate] of [['closing', 'D_R'], ['opening', 'B_R']]) {
          const value = mean(used.map((u) => u[what]));
          used.forEach((u) => compare(kind, rate, u.y, u[what]));
          add(
            what,
            kind,
            value,
            years,
            { locator: iso3 + ', ' + codes(kind) + ', ' + (what === 'closing' ? died : 'B') + ' over ENTR, ' + years.join(', '), method_id: 'm_business_turnover', note: whose + '. Mean of ' + years.join(', ') + ', years without a slump' },
            other.length >= 2 && mean(other.map((u) => u[what])) > 0 ? { value: mean(other.map((u) => u[what])), year: other.at(-1).y, note: 'The same office, mean of ' + other.map((u) => u.y).join(', ') + '. Not an independent source' } : undefined,
          );
        }
      }
      for (const age of [1, 3, 5]) {
        // Those counted in the last year before the pandemic, or the last year there is. A second group from five years earlier tests it.
        const alive = (year) => {
          const v = read(kind, [['B', year - age], ['YS' + age, year]]);
          if (!v && type === 'ENT_ALL') {
            const code = KINDS[kind].length === 1 ? KINDS[kind][0].find((c) => one('YS' + age + '_R', c, year) !== undefined) : undefined;
            const born = read(kind, [['B', year - age]]);
            if (!code || !born || born[0]<SMALL) {return undefined;}
            const value=one('YS'+age+'_R',code,year)/100;
            return value>=0 && value<=1 ? {year,value,code}:undefined;
          }
          return v && v[0] >= SMALL && v[1] <= v[0] ? { year, value: v[1] / v[0] } : undefined;
        };
        const found = [2019, 2018, 2017, 2016, 2015].map(alive).find(Boolean);
        if (!found) {
          continue;
        }
        if (type === 'ENT_EMP') {
          compare(kind, 'YS' + age + '_R', found.year, found.value);
        }
        const [again, when] = [alive(2023) ?? alive(2024) ?? alive(2014), 'counted in '];
        add(
          'alive_after_' + age,
          kind,
          found.value,
          [found.year],
          found.code ? {
            locator: iso3+', '+found.code+', YS'+age+'_R of '+found.year+' for entrants of '+(found.year-age),
            method_id:'m_reported_survival',
            note:whose+'. The OECD publishes the survival rate for those that opened in '+(found.year-age)+'. The number still trading in '+found.year+' is unavailable.'
          } : { locator: iso3 + ', ' + codes(kind) + ', YS' + age + ' of ' + found.year + ' over B of ' + (found.year - age), method_id: 'm_business_survival', note: whose + '. Those that opened in ' + (found.year - age) + ', counted in ' + found.year },
          again && again.year !== found.year ? { value: again.value, year: again.year, note: 'The same office for those that opened in ' + (again.year - age) + ', ' + when + again.year + '. Not an independent source' } : undefined,
        );
      }
    }
  }
}
const sources = [{ source_id: SOURCE, title: 'Business demography indicators by kind of business', publisher: 'OECD', url: 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_SDBSBD_ISIC4%40DF_BD_API&df[ag]=OECD.SDD.TPS', accessed: READ, licence: 'OECD terms: free to use with attribution' }];
const mine = (row) => row.iso3 in COUNTRIES && /^(employers|businesses)_(opening|closing|alive_after_\d)$/.test(row.indicator ?? '');
const table = {};
for (const f of facts) {
  ((table[f.indicator] ??= {})[f.iso3] ??= []).push(f.category + ' ' + round(f.value, 2));
}
if (process.env.SHOW) {
  console.log(JSON.stringify(table, null, 1));
}
console.log(Object.entries(table).map(([k, v]) => k + ': ' + Object.entries(v).map(([c, l]) => c + ' ' + l.length).join(', ')).join('\n'));
console.log('checks', JSON.stringify(checks.reduce((a, c) => ((a[c.result] = (a[c.result] ?? 0) + 1), a), {})), 'open:', checks.filter((c) => c.result === 'differs_open').map((c) => [c.iso3, c.indicator, c.category, c.difference_pct].join(' ')).join('; '));
console.log('against printed rates', published.compared, 'off by more than a point:', published.off.length, published.off.slice(0, 15).join('; '));
const methods=[{method_id:'m_reported_survival',title:'Survival rate reported by the OECD',
 explanation:'The OECD reports the percentage of the original cohort still trading one, three or five years later. It publishes only a rate for these observations. We use the opening count to screen out cohorts below 100 businesses. The cohort can differ between durations.',
 formula:'reported survival percentage / 100',inputs:''}];
const formulas=[{method_id:'m_reported_survival',formula_tex:'s_k = R_k / 100',where:'s_k: share still trading after k years [businesses_alive_after_1] | R_k: published percentage for the opening cohort after k years'}];
if(scopeOnly) {
 const selected=facts.filter(f=>f.method_id==='m_reported_survival');
 const key=f=>[f.iso3,f.indicator,f.category].join('/');
 const held=new Map((await records('facts')).filter(f=>f.iso3==='KOR'&&f.indicator.startsWith('businesses_alive_after_')).map(f=>[key(f),f]));
 const updates=selected.map(f=>{
   const old=held.get(key(f));
   assert(old,key(f));
   assert.deepEqual([Number(old.value),Number(old.year),old.source_id],[f.value,Number(f.year),f.source_id],key(f));
   return {...old,method_id:f.method_id,note:f.note,locator:f.locator};
 });
 assert.equal(new Set(updates.map(key)).size,held.size);
 if(process.argv.includes('--verify')){
   for(const f of updates){assert.deepEqual(held.get(key(f)),f);}
 } else {
   await keep({by:'lead',mine:f=>held.has(key(f)),facts:updates,methods,formulas});
 }
 console.log('Published rates without survivor counts',updates.length);
} else if (process.env.DRY !== '1') {
  await keep({ by: 'researcher-2', mine, facts, checks, sources, methods, formulas });
}
