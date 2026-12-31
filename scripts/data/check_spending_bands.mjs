// The second look at who buys what (spending_ratio_by_band and spending_share_by_band), by somebody who did not enter them.
// Works every European number out again from a fresh download, and every filled one from the measured ones. It shares no code with the scripts that made them,
// only the lists of which spending goes to which kind of business, which are a judgement. Writes checks, no facts.
// Run: node scripts/data/check_spending_bands.mjs (RESUME=1 reuses the downloads in data/raw/check_spending_bands)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { readTable } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/check_spending_bands/';
mkdirSync(RAW, { recursive: true });

/** A table of Eurostat as nested maps: place|year|fifth -> group -> value. */
function eurostat(id, unit) {
  const path = RAW + id + '.json';
  if (!(process.env.RESUME === '1' && existsSync(path))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', path, 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/' + id + '?format=JSON&lang=EN']);
  }
  const table = JSON.parse(readFileSync(path, 'utf8'));
  const names = table.id.map((dimension) => Object.entries(table.dimension[dimension].category.index).sort((a, b) => a[1] - b[1]).map(([code]) => code));
  const out = new Map();
  for (const [place, value] of Object.entries(table.value)) {
    let rest = Number(place);
    const cell = {};
    for (let i = table.id.length - 1; i >= 0; i -= 1) {
      cell[table.id[i]] = names[i][rest % table.size[i]];
      rest = Math.floor(rest / table.size[i]);
    }
    if (cell.unit === unit) {
      const key = [cell.geo, cell.time, cell.quant_inc ?? 'all'].join('|');
      const row = out.get(key) ?? new Map();
      row.set(cell.coicop ?? 'spending', value);
      out.set(key, row);
    }
  }
  return out;
}
const fifths = eurostat('hbs_str_t223', 'PM');
const everybody = eurostat('hbs_str_t211', 'PM');
const spending = eurostat('hbs_exp_t133', 'PPS_HH');
const sum = (list) => list.reduce((a, b) => a + b, 0);
const middle = (list) => {
  const s = [...list].sort((a, b) => a - b);
  return (s[Math.floor((s.length - 1) / 2)] + s[Math.ceil((s.length - 1) / 2)]) / 2;
};

// Who sells what, copied from the method. Goods: 30% to shops, 10% to wholesale, 60% to whoever made them.
const MADE_BY = {
  CP011: { agri: 0.4, mfg_food: 0.6 }, CP012: { mfg_food: 1 }, CP021: { mfg_food: 1 }, CP022: { mfg_food: 1 }, CP031: { mfg_light: 1 }, CP032: { mfg_light: 1 },
  CP051: { mfg_light: 1 }, CP052: { mfg_light: 1 }, CP053: { mfg_elec_veh: 1 }, CP054: { mfg_process: 1 }, CP055: { mfg_metal: 1 }, CP061: { mfg_process: 1 },
  CP071: { mfg_elec_veh: 1 }, CP082: { mfg_elec_veh: 1 }, CP091: { mfg_elec_veh: 1 }, CP092: { mfg_elec_veh: 1 }, CP093: { mfg_light: 1 }, CP095: { info_comms: 1 }, CP123: { mfg_light: 1 },
};
const DONE_BY = {
  CP041: { real_estate: 1 }, CP042: { real_estate: 1 }, CP043: { construction: 1 }, CP044: { utilities: 1 }, CP045: { utilities: 1 }, CP062: { health: 1 }, CP063: { health: 1 },
  CP073: { transport: 1 }, CP081: { logistics: 1 }, CP083: { info_comms: 1 }, CP094: { arts_sport: 0.7, info_comms: 0.3 }, CP096: { hotels: 0.4, transport: 0.3, admin_support: 0.3 },
  CP101: { education: 1 }, CP102: { education: 1 }, CP103: { education: 1 }, CP104: { education: 1 }, CP105: { education: 1 }, CP111: { food_service: 1 }, CP112: { hotels: 1 },
  CP124: { social_care: 1 }, CP125: { insurance: 1 }, CP126: { banking: 1 }, CP127: { legal_account: 0.5, personal_household: 0.5 },
};
// Half a service and half goods.
const HALF = { CP056: ['personal_household', 'mfg_process'], CP072: ['retail', 'mfg_process'], CP121: ['personal_household', 'mfg_process'] };
function byKind(groups) {
  const out = new Map();
  const add = (kind, amount) => out.set(kind, (out.get(kind) ?? 0) + amount);
  const sell = (amount, makers) => {
    add('retail', 0.3 * amount);
    add('wholesale', 0.1 * amount);
    Object.entries(makers).forEach(([kind, part]) => add(kind, 0.6 * part * amount));
  };
  for (const [group, amount] of groups) {
    if (MADE_BY[group]) {
      sell(amount, MADE_BY[group]);
    } else if (DONE_BY[group]) {
      Object.entries(DONE_BY[group]).forEach(([kind, part]) => add(kind, part * amount));
    } else if (HALF[group]) {
      add(HALF[group][0], amount / 2);
      sell(amount / 2, { [HALF[group][1]]: 1 });
    }
  }
  const all = sum([...out.values()]);
  return new Map([...out].map(([kind, amount]) => [kind, amount / all]));
}
const BASKET = {
  food_home: ['CP011', 'CP012'], eat_out: ['CP111'], travel: ['CP096', 'CP112', 'CP073'], leisure: ['CP094'], care: ['CP124'], rent: ['CP041', 'CP042'], energy: ['CP045'], home_repair: ['CP043'],
  goods_everyday: ['CP02', 'CP03', 'CP054', 'CP055', 'CP061', 'CP093', 'CP095'], goods_durable: ['CP051', 'CP052', 'CP053', 'CP071', 'CP082', 'CP091', 'CP092', 'CP123'],
};
const GEO = { AUT: 'AT', BEL: 'BE', BGR: 'BG', HRV: 'HR', CYP: 'CY', CZE: 'CZ', DNK: 'DK', EST: 'EE', FIN: 'FI', FRA: 'FR', DEU: 'DE', GRC: 'EL', HUN: 'HU', IRL: 'IE', LVA: 'LV', LTU: 'LT', LUX: 'LU', MLT: 'MT', MNE: 'ME', NLD: 'NL', MKD: 'MK', NOR: 'NO', POL: 'PL', PRT: 'PT', ROU: 'RO', SRB: 'RS', SVK: 'SK', SVN: 'SI', ESP: 'ES', SWE: 'SE', TUR: 'TR', GBR: 'UK', XKX: 'XK' };

const [RATIO, SHARE] = ['spending_ratio_by_band', 'spending_share_by_band'];
const facts = (await records('facts')).filter((f) => f.indicator === RATIO || f.indicator === SHARE);
const level = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, c.income_level]));
const checks = [];
const wrong = [];
const seen = (fact, row) => checks.push({ iso3: fact.iso3, indicator: fact.indicator, category: fact.category, second_source_id: '', second_value: '', difference_pct: '', second_year: '', compared_value: '', checked_by: WHO, checked_on: READ, ...row });
const same = (fact, again, slack) => {
  const fits = Math.abs(Number(fact.value) - again) <= slack;
  if (!fits) {
    wrong.push([fact.iso3, fact.indicator, fact.category, fact.value, again].join(' '));
  }
  return fits;
};
const measured = facts.filter((f) => f.quality === 'measured' && f.source_id === 'eurostat_hbs');
const NO_RENT = new Map([['CZE', 'none'], ['MLT', 'none'], ['GBR', 'none'], ['MKD', 'none'], ['XKX', 'part']]);
const noisy = [];
for (const fact of measured) {
  const [band, kind] = fact.category.split('|');
  const fifth = 'QU' + Math.ceil(Number(band.slice(1)) / 2);
  const own = fifths.get([GEO[fact.iso3], fact.year, fifth].join('|'));
  const all = everybody.get([GEO[fact.iso3], fact.year, 'all'].join('|'));
  let again;
  if (fact.indicator === RATIO) {
    const usual = byKind(all).get(kind) ?? 0;
    again = usual > 0 ? (byKind(own).get(kind) ?? 0) / usual : 1;
    if (usual > 0 && usual < 0.005) {
      noisy.push(fact);
    }
  } else {
    const share = (groups) => sum(groups.map((g) => own.get(g))) / 1000;
    again = kind === 'other' ? 1 - sum(Object.values(BASKET).map(share)) : share(BASKET[kind]);
  }
  if (same(fact, again, fact.indicator === RATIO ? Math.max(0.0006 * again, 0.0001) : 0.00051)) {
    seen(fact, { check: 'recalculated', result: 'agrees', note: 'Worked out again from a fresh download of the survey, with a script of its own' });
  }
  if (NO_RENT.has(fact.iso3) && ['real_estate', 'rent'].includes(kind)) {
    const saved = own.get('CP042') ?? 0;
    if (NO_RENT.get(fact.iso3) === 'none' && saved > 0) {
      throw new Error(fact.iso3 + ' counts the rent that owners save by now');
    }
    seen(fact, { check: 'range', result: 'differs_open', note: NO_RENT.get(fact.iso3) === 'none' ? 'Read rightly, but the survey of this country has no rent that owners save, and most others have. So housing is too small here, most of all for the rich, who own' : 'Read rightly, but the parts of housing in the survey add up to much less than its total (all households: 86 of 296 per mille), so rent is too small here' });
  }
}
// The filled ones: the middle of the measured countries of the same income level. Poorer countries take the upper-middle one.
// The American ratios lend to nobody: their weights are still wrong, and their file can only be fetched by a person.
const kept = (indicator) => facts.filter((f) => f.indicator === indicator && f.quality === 'measured' && f.iso3 !== 'JPN' && !(indicator === RATIO && f.iso3 === 'USA'));
const from = { 'High income': 'High income', 'Upper-middle income': 'Upper-middle income', 'Lower-middle income': 'Upper-middle income', 'Low income': 'Upper-middle income' };
for (const indicator of [RATIO, SHARE]) {
  const known = kept(indicator);
  const cells = new Map();
  for (const f of known) {
    for (const group of [level.get(f.iso3), 'all']) {
      const key = group + ' ' + f.category;
      cells.set(key, [...(cells.get(key) ?? []), Number(f.value)]);
    }
  }
  const middles = new Map([...cells].map(([key, values]) => [key, middle(values)]));
  const kinds = [...new Set(known.map((f) => f.category.split('|')[1]))];
  for (const fact of facts.filter((f) => f.indicator === indicator && /_fill$/.test(f.method_id))) {
    const group = from[level.get(fact.iso3)] ?? 'all';
    const [band] = fact.category.split('|');
    const own = middles.get(group + ' ' + fact.category);
    const again = indicator === RATIO ? own : own / sum(kinds.map((kind) => middles.get(group + ' ' + band + '|' + kind)));
    if (same(fact, again, indicator === RATIO ? Math.max(0.0011 * again, 0.0002) : 0.0011)) {
      seen(fact, { check: 'recalculated', result: 'agrees', note: 'Worked out again as the middle of the measured countries, with a script of its own' });
    }
  }
}
// A test that the makers did not do: the fifths, weighed by what each spends, have to give all households back.
const against = [];
for (const [iso3, geo] of Object.entries(GEO)) {
  const { year } = measured.find((f) => f.iso3 === iso3 && f.indicator === RATIO);
  const usual = byKind(everybody.get([geo, year, 'all'].join('|')));
  const weights = [1, 2, 3, 4, 5].map((i) => spending.get([geo, year, 'QU' + i].join('|'))?.get('spending'));
  if (weights.includes(undefined)) {
    throw new Error(iso3 + ': no spending by fifth');
  }
  const parts = [1, 2, 3, 4, 5].map((i) => byKind(fifths.get([geo, year, 'QU' + i].join('|'))));
  for (const [kind, share] of usual) {
    if (share >= 0.01) {
      against.push(sum(parts.map((p, i) => weights[i] * (p.get(kind) ?? 0))) / sum(weights) / share);
    }
  }
}
const count = (list, by) => list.reduce((all, x) => ({ ...all, [by(x)]: (all[by(x)] ?? 0) + 1 }), {});
console.log(facts.length, 'numbers;', JSON.stringify(count(checks, (c) => c.indicator + ' ' + c.check + ' ' + c.result)));
console.log('not the same:', wrong.length, wrong.slice(0, 10).join('; '));
console.log('fifths together against all households:', against.length, 'middle', middle(against).toFixed(4), 'within 3%', (against.filter((x) => Math.abs(x - 1) < 0.03).length / against.length).toFixed(3), 'worst', Math.min(...against).toFixed(2), Math.max(...against).toFixed(2));
console.log('ratios where all households spend under 5 per mille:', noisy.length, 'of', measured.filter((f) => f.indicator === RATIO).length, JSON.stringify(count(noisy, (f) => f.category.split('|')[1])));
const done = new Set(checks.map((c) => c.iso3 + c.indicator + c.category));
const left = facts.filter((f) => !done.has(f.iso3 + f.indicator + f.category));
console.log('not looked at:', left.length, JSON.stringify(count(left, (f) => f.iso3 + ' ' + f.indicator)));
if (process.env.DRY !== '1') {
  // A table with a number that doesn't fit gets no checks: first it has to be put right by whoever keeps it.
  const broken = new Set(wrong.map((words) => words.split(' ')[1]));
  await keep({ by: WHO, mine: () => false, checks: checks.filter((c) => !broken.has(c.indicator)) });
  console.log('held back:', [...broken].join(', ') || 'nothing');
}
