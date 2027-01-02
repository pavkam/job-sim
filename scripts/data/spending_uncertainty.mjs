/**
 * How sure the middle spending responses are (spending_cut_* in model/effects/labourBuys.ts): all 33 countries drawn again 50,000 times.
 * Writes model/spendingUncertainty.json. It changes no effect. See docs/model/spending-uncertainty.md.
 * Save these first with scripts/data/lib/download.mjs: in data/raw/buys/, hbs_str.json and hbs_exp.json (Eurostat's hbs_str_t223 and
 * hbs_exp_t133, JSON, all of each), and ons25.xlsx and ons24.xlsx (ONS Family Spending, workbook 1, years ending 2025 and 2024).
 * Run: node scripts/data/spending_uncertainty.mjs
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { records } from '../world/records.mjs';
import { countrySteps, drawCountries, factorBetween, KINDS, uncertainty, withinEatingOut } from './lib/spendingDraws.mjs';

const RAW = 'data/raw/buys/';
const json = name => JSON.parse(readFileSync(RAW + name, 'utf8'));
const digits = value => Number(value.toPrecision(8));
const stored = new Map((await records('effects')).map(one => [one.effect_id, one]));
const effect = id => {
  const own = stored.get('spending_cut_' + id);
  return { id: own.effect_id, default: Number(own.default), low: Number(own.low), high: Number(own.high) };
};

/** Eating out by fifth, £ a week: items 11.1.1 (full service) and 11.1.3 to 11.1.5 (cheap places) of table 3.1E5. */
function eatingOut(name) {
  const read = part => execFileSync('unzip', ['-p', RAW + name, part], { encoding: 'utf8', maxBuffer: 1e9 });
  const strings = [...read('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)].map(([, one]) =>
    [...one.matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map(([, t]) => t).join(''),
  );
  const id = /<sheet [^>]*name="3\.1E5"[^>]*r:id="([^"]+)"/.exec(read('xl/workbook.xml'))[1];
  const link = read('xl/_rels/workbook.xml.rels')
    .match(/<Relationship [^>]*>/g)
    .find(one => one.includes('Id="' + id + '"'));
  const sheet = 'xl/' + /Target="([^"]+)"/.exec(link)[1].replace(/^\/?xl\//, '');
  const items = {};
  for (const [, row] of read(sheet).matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells = {};
    for (const [, column, kind, inside] of row.matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const value = /<v>([^<]*)<\/v>/.exec(inside ?? '')?.[1];
      if (value !== undefined) {
        cells[column] = kind.includes('t="s"') ? strings[Number(value)] : value;
      }
    }
    items[String(cells.B ?? '').trim()] = ['E', 'F', 'G', 'H', 'I'].map(c => Number(String(cells[c]).replaceAll(/[^\d.]/g, '')));
  }
  const sum = codes => [0, 1, 2, 3, 4].map(k => codes.reduce((all, code) => all + items[code][k], 0));
  const found = { cheap: sum(['11.1.3', '11.1.4', '11.1.5']), full: sum(['11.1.1']) };
  if (![...found.cheap, ...found.full].every(x => x > 0)) {
    throw new Error(name + ': an item of eating out is missing');
  }
  return found;
}

const countries = countrySteps(json('hbs_str.json'), json('hbs_exp.json'));
if (countries.length !== 33) {
  throw new Error('33 countries expected, ' + countries.length + ' found');
}
const samples = drawCountries(countries.length, 50_000);
const [last, before] = [eatingOut('ons25.xlsx'), eatingOut('ons24.xlsx')];
const mean = part => last[part].map((x, k) => (x + before[part][k]) / 2);
const british = withinEatingOut(mean('cheap'), mean('full'));

const rows = [];
for (const kind of KINDS) {
  for (const half of ['lower', 'upper']) {
    const found = uncertainty(countries.map(({ steps }) => steps[kind + '_' + half]), samples);
    const row = Object.fromEntries(Object.entries(found).map(([name, value]) => [name, digits(value)]));
    if (kind !== 'eat_out') {
      rows.push({ id: 'spending_cut_' + kind + '_' + half, ...row });
      continue;
    }
    // The US half of the factor needs an original that we don't have. The stored numbers still say between which two it lies.
    for (const part of ['cheap', 'full']) {
      const own = effect(kind + '_' + part + '_' + half);
      const factor = factorBetween(found, own);
      const between = value => [digits(value * factor.low), digits(value * factor.high)];
      rows.push({
        id: own.id,
        ofEatingOut: row,
        factor: { between: [digits(factor.low), digits(factor.high)], british: digits(british[part + '_' + half]) },
        error: between(found.error),
        low: between(found.low),
        high: between(found.high),
      });
    }
  }
}
writeFileSync(
  'model/spendingUncertainty.json',
  JSON.stringify({ from: [
        { source: 'eurostat_hbs', table: 'hbs_str_t223', read: '2027-01-02' },
        { source: 'eurostat_hbs_levels', table: 'hbs_exp_t133', read: '2027-01-02' },
        { source: 'ons_family_spending', table: 'workbook 1, table 3.1E5, years ending 2024 and 2025', read: '2027-01-02' },
      ],
      countries: countries.map(({ geo, time }) => geo + ' ' + time), draws: samples.length, seed: 20270101, rows }, undefined, 2) + '\n',
);
console.log(rows.length + ' responses, ' + samples.length + ' draws of ' + countries.length + ' countries');
