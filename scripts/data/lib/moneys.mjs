// Which money each country belongs to, what its bank asks and how much its countries trade: one weight for each money.
import { readdirSync } from 'node:fs';
import { readTable } from './csv.mjs';

const value = {};
const regime = new Map();
const anchor = new Map();
for (const f of readdirSync('data/facts').filter((x) => x !== 'economy_policy_rate_abroad.csv')) {
  for (const r of readTable('data/facts/' + f)) {
    if (['exports', 'imports', 'gdp', 'policy_rate', 'workforce'].includes(r.indicator) && !r.category) {
      (value[r.indicator] ??= new Map()).set(r.iso3, Number(r.value));
    } else if (r.indicator === 'monetary_regime') {
      regime.set(r.iso3, r.category.split('|'));
    } else if (r.indicator === 'anchor_currency') {
      anchor.set(r.iso3, r.category);
    }
  }
}
// Whose bank sets the rate of a money that others hold on to. Hong Kong's dollar is itself held to the US dollar.
const HOME = { USD: 'USA', EUR: 'EUR', ZAR: 'ZAF', INR: 'IND', SGD: 'SGP', AUD: 'AUS', CHF: 'CHE', HKD: 'USA' };
// Territories that the IMF does not list, by the money they pay with
const USES = { USA: 'USA PRI GUM VIR ASM MNP TCA VGB', EUR: 'GUF GLP MTQ REU MYT BLM MAF SPM AND MCO SMR VAT NCL PYF WLF GRL FRO', GBR: 'GBR GGY JEY IMN GIB SHN FLK', AUS: 'AUS NFK', NZL: 'NZL COK NIU TKL' };
const territory = new Map(Object.entries(USES).flatMap(([m, list]) => list.split(' ').map((c) => [c, m])));
const moneyOf = (iso3) => {
  const [, held, union] = regime.get(iso3) ?? [];
  const held2 = held === 'other' ? anchor.get(iso3) : held;
  if (union === 'EMU') {
    return 'EUR';
  }
  if (held2 && HOME[held2]) {
    return HOME[held2];
  }
  return territory.get(iso3) ?? iso3;
};
const rateOf = (money) => value.policy_rate.get(money === 'EUR' ? 'DEU' : money);
const trade = new Map();
const members = new Map();
const unknown = [];
let everybody = 0;
for (const [iso3, gdp] of value.gdp) {
  const t = ((value.exports.get(iso3) ?? NaN) + (value.imports.get(iso3) ?? NaN)) * gdp;
  if (iso3 === 'WLD' || !Number.isFinite(t)) {
    continue;
  }
  const m = moneyOf(iso3);
  everybody += t;
  if (rateOf(m) === undefined) {
    unknown.push([iso3, t]);
    continue;
  }
  trade.set(m, (trade.get(m) ?? 0) + t);
  members.set(m, (members.get(m) ?? 0) + 1);
}
/** Rates by country (Germany's for the euro), all trade in dollars by money, and the countries on each. */
export { value, regime, territory, moneyOf, rateOf, trade, members, unknown, everybody };
