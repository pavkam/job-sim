// Which kinds of business each kind of household spending goes to: data/taxonomy/spending_kinds.csv, which the engine reads.
// The groups of the European household budget survey, handed to businesses by lib/buying.mjs, and weighted by what the fifths of
// the measured countries spend on each. A country counts in the newest year that has every kind for every fifth, as in labour_buys.mjs.
// Reads data/raw/spending/hbs_str_t223.json and hbs_exp_t133.json, which it fetches from Eurostat unless RESUME=1.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { COICOP, KIND_CODES } from './lib/buying.mjs';
import { curl } from './lib/download.mjs';

const RAW = 'data/raw/spending';
const API = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const FIFTHS = ['QU1', 'QU2', 'QU3', 'QU4', 'QU5'];
const YEARS = ['2020', '2015', '2010'];
const round = value => Math.round(value * 1000) / 1000;

function table(code) {
  const path = `${RAW}/${code}.json`;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '-m', '300', '-o', path, `${API}${code}?format=JSON&lang=EN`]);
  }
  const { id, size, dimension, value } = JSON.parse(readFileSync(path, 'utf8'));
  const at = codes => {
    let place = 0;
    for (const [k, name] of id.entries()) {
      const one = codes[name] === undefined ? 0 : dimension[name].category.index[codes[name]];
      if (one === undefined) {
        return undefined;
      }
      place = place * size[k] + one;
    }
    return value[place];
  };
  return { at, places: Object.keys(dimension.geo.category.index).filter(geo => !/^(EU|EA)/.test(geo)) };
}
const structure = table('hbs_str_t223');
const level = table('hbs_exp_t133');

// The survey also shows drink, tobacco and clothes as a whole, which labour_buys.mjs asks for. Businesses need their parts.
const WHOLES = { CP02: ['CP021', 'CP022'], CP03: ['CP031', 'CP032'] };
const listed = Object.values(KIND_CODES).flat();
const measured = structure.places.flatMap(geo => {
  const time = YEARS.find(year =>
    FIFTHS.every(
      quant_inc =>
        listed.every(coicop => typeof structure.at({ quant_inc, coicop, geo, time: year }) === 'number') &&
        level.at({ quant_inc, unit: 'PPS_AE', geo, time: year }) > 0,
    ),
  );
  return time ? [{ geo, time }] : [];
});
if (measured.length < 30) {
  throw new Error(`Eurostat has only ${measured.length} countries with every kind`);
}
const spentOn = coicop =>
  measured
    .flatMap(where => FIFTHS.map(quant_inc => structure.at({ quant_inc, coicop, ...where }) ?? 0))
    .reduce((sum, perMille) => sum + perMille / 1000, 0);

const kinds = Object.entries(KIND_CODES).map(([kind, codes]) => [kind, codes.flatMap(code => WHOLES[code] ?? [code])]);
const taken = new Set(kinds.flatMap(([, codes]) => codes));
kinds.push(['other', Object.keys(COICOP).filter(code => !taken.has(code))]);

const lines = kinds.flatMap(([kind, codes]) => {
  const parts = {};
  let total = 0;
  for (const code of codes) {
    const spent = spentOn(code);
    total += spent;
    for (const [business, part] of Object.entries(COICOP[code])) {
      parts[business] = (parts[business] ?? 0) + spent * part;
    }
  }
  // Eating out is one kind in the survey and two in the engine, see eating_out_cheap_share_by_band.
  return (kind === 'eat_out' ? ['eat_out_cheap', 'eat_out_full'] : [kind]).flatMap(name =>
    Object.entries(parts)
      .sort(([, a], [, b]) => b - a)
      .map(([business, spent]) => `${name},${business},${round(spent / total)},"${codes.join(' ')}"`),
  );
});
writeFileSync('data/taxonomy/spending_kinds.csv', ['kind,sector,share,coicop', ...lines].join('\n') + '\n');
console.log(`${measured.length} countries, ${lines.length} parts`);
