/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const debtAbroad: readonly Effect[] = [
  effect({
    id: 'debt_abroad_premium',
    cause: 'net_debt_abroad',
    outcome: 'bond_rate_new_long',
    form: 'linear',
    default: 1,
    low: 0.25,
    high: 1.9,
    unit: 'points of the yearly rate on 10-year state bonds for net debt abroad of 100% of GDP',
    lagMonths: 12,
    appliesTo: 'WLD',
    locator:
      'Brzoza-Brzezina and Kotlowski 2016, Table 2 (PDF p. 27), net foreign assets to GDP: -1.029 (s.e. 0.511), -1.033 (0.509) and with more controls -1.200 (0.491); Table 4 (PDF p. 29): -1.916 (0.722) where a country owes more than 74% of GDP, -0.066 where it owes less. Davis and Derr 2026, Table 1 col. 2 (PDF p. 13): 0.167 for expected net foreign assets, -0.003 for them times public debt, 0.486 for the rate a year before',
    confidence: 'low',
    note: "What investors ask for more when a country owes more abroad than it owns there. Default: 41 rich and emerging countries, 1991 to 2014, 10-year rate less that of the USA, at equal inflation, swings of the currency, public debt and deficit. High: the same study beyond 74% of GDP; below that it finds next to nothing, so a straight line asks too much of a country that owes little. Low: our calculation from another study of 19 rich countries, 1988 to 2024, (0.167 - 0.003 x public debt) / (1 - 0.486) = -0.26 at public debt of 100% of GDP, about -0.1 at 70% and -0.55 at 150%; its 0.003 is printed with one digit. The two studies differ sevenfold in size, and in the second the direction turns round where public debt is below about 56% of GDP (0.167 / 0.003), so for a state that owes little it finds nothing to support this. A third, of 18 rich countries (Groth and Zampolli 2010, Table 14), also finds a lower rate with more owned abroad, but doubts that one causes the other. The rate is that of the state and contains the risk of its currency; it isn't what companies pay.",
    sources: [from.brzozaKotlowski2016, from.davisDerr2026],
  }),
];
