/**
 * What farms that use only the family's own hands could produce, out of all farms above the survey's threshold: Eurostat's farm labour table
 * for 2020 and 2023, beside the total of its table by legal form. Writes model/familyFarmOutput.json. See docs/model/family-farms.md.
 * Save these first with scripts/data/lib/download.mjs in data/raw/farm/, where API is
 * https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data:
 * lf.json   API/ef_lf_fam?lang=en&leg_form=TOTAL&age=TOTAL&sex=T&farmtype=TOTAL&geoLevel=country
 * leg.json  API/ef_m_farmleg?lang=en&unit=EUR&farmtype=TOTAL&so_eur=TOTAL&uaarea=TOTAL&leg_form=TOTAL&geoLevel=country
 * Run: node scripts/data/family_farm_output.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';

const ISO2 = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', IS: 'ISL', NO: 'NOR', RS: 'SRB' };
const CLASSES = { none: 'PC0', underHalf: 'PC_GT0-49', overHalf: 'PC50-99', all: 'PC100' };
/** A value with its flag. A cell that is hidden has a flag and no value. */
function table(name) {
  const own = JSON.parse(readFileSync('data/raw/farm/' + name + '.json', 'utf8'));
  return codes => {
    const at = own.id.reduce((sum, d, i) => {
      const { index } = own.dimension[d].category;
      const code = codes[d] ?? (own.size[i] === 1 ? Object.keys(index)[0] : undefined);
      if (code === undefined || !(code in index)) {
        throw new Error(name + ': no ' + d + ' ' + code);
      }
      return sum * own.size[i] + index[code];
    }, 0);
    const [value, flag] = [own.value[at], own.status?.[at]?.replace('|', '')];
    return { value: value ?? null, ...(flag && { flag }) };
  };
}
const [labour, legal] = [table('lf'), table('leg')];
const rows = Object.entries(ISO2).flatMap(([geo, iso3]) =>
  ['2020', '2023'].flatMap(time => {
    const at = { geo, time, statinfo: 'ABVTH', unit: 'EUR' };
    const all = labour({ ...at, fam_farm: 'TOTAL' });
    const byLabour = Object.fromEntries(Object.entries(CLASSES).map(([name, fam_farm]) => [name, labour({ ...at, fam_farm })]));
    const byForm = legal(at);
    const isEmpty = [all, byForm, ...Object.values(byLabour)].every(({ value, flag }) => value === null && !flag);
    return isEmpty ? [] : [{ iso3, year: Number(time), all, byLabour, byForm }];
  }),
);
writeFileSync(
  'model/familyFarmOutput.json',
  JSON.stringify(
    {
      from: { sources: ['eurostat_farm_labour', 'eurostat_farm_form'], tables: ['ef_lf_fam', 'ef_m_farmleg'], read: '2027-01-02' },
      unit: 'euros of standard output',
      frame: 'Farms above the threshold of the survey (ABVTH), all types, ages and legal forms',
      prices: { 2020: '2015 to 2019', 2023: '2018 to 2022' },
      rows,
    },
    undefined,
    2,
  ) + '\n',
);
console.log(rows.length + ' country-years');
