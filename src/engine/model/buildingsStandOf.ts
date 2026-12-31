/**
 * What property and real estate makes without anybody at work there: homes, offices and shops stand and are lived in, whoever manages them.
 * From the country's own accounts, and only read under the new rules. Equations: docs/model/equations.md, "Buildings stand".
 */
import { factKey, factOf, type Country } from '../../contract';

/** The kind of business that lets buildings, and the one that works as its people do: at desks, for others. */
const LETS = 'real_estate';
const DESKS = 'legal_account';

/** Of what a kind of business adds, the part that everybody earns who works in it. Who works alone is taken to earn what employees do. */
function earnedIn(country: Country, sector: string): number | undefined {
  const pay = factOf(country, 'sector_pay_share', sector)?.value;
  const alone = factOf(country, 'sector_self_employed_share', sector)?.value;
  if (pay === undefined || alone === undefined || !(pay > 0)) {
    return undefined;
  }
  return alone < 1 ? Math.min(1, pay / (1 - alone)) : 1;
}

export const buildingsLack = (country: Country): string[] =>
  [LETS, DESKS]
    .filter(sector => earnedIn(country, sector) === undefined)
    .map(sector => factKey('sector_pay_share', sector));

/**
 * By kind of business, the part of what it makes that needs its people. The rest of property is rent of buildings that are there. Its
 * agents and managers earn on each dollar of pay what other offices do. Empty where a fact is missing: then all of it goes with the jobs.
 */
export function madeByPeople(country: Country): ReadonlyMap<string, number> {
  const [lets, desks] = [earnedIn(country, LETS), earnedIn(country, DESKS)];
  return lets === undefined || desks === undefined
    ? new Map()
    : new Map([[LETS, Math.min(1, lets / desks)]]);
}
