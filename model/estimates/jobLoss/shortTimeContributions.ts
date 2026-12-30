/** Contributions that the company owes for an hour without work, as a share of the pay for it. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listMissoc = guesses(
  'share',
  from.missoc,
  '"(from the 4th calendar month of short-time working)"',
  {
    error: noneKnown,
    note: 'In the first three of six months the company pays all contributions on the pay that nobody gets, then the state does',
    method: method.shortTime,
  },
);
const listEcShortTime = guesses(
  'share',
  from.ecShortTime,
  '"in {country} the employer and the state pay pensions and sickness insurance contributions also for inactive periods of work"',
  {
    error: noneKnown,
    note: 'All contributions of the company. The state pays a part that the source doesn’t name, so this is at most',
    method: method.shortTime,
  },
);

export const shortTimeContributions = {
  AUT: listMissoc.of(0.1025, 2026),
  CHE: listMissoc.of(0.064, 2026, {
    at: 'Liechtenstein: "The employer is obliged to pay the full statutory and occupational social security contributions in accordance with the normal working hours."',
    note: 'Contributions on all of the pay, as in Liechtenstein, whose rules are close',
  }),
  DEU: estimated(
    share(0.3176),
    method.shortTime,
    from.lawDeuBase.at(
      '"80 vom Hundert des Unterschiedsbetrages"',
      2026,
      'Contributions for health (14.6% and 2.9%), care (3.6%) and pensions (18.6%), all paid by the company, on 80% of the pay that is lost',
    ),
  ),
  ESP: listEcShortTime.of(0.3057, 2026),
  ITA: listEcShortTime.of(0.03468, 2026, {
    at: '"8% of wage compensation paid to employees"',
    note: '8% of what people get. The rate is that of 2010',
  }),
  JPN: estimated(
    share(0.09396),
    method.shortTime,
    from.lawJpnRules.at(
      '"平均賃金の６割以上であること"',
      2026,
      'Contributions on what people get for idle hours',
    ),
  ),
  KOR: estimated(
    share(0.06636),
    method.shortTime,
    from.lawKor.at(
      '"근로자에게 지급한 금품의 2/3 지원"',
      2026,
      'Contributions on what people get for idle hours',
    ),
  ),
  NOR: estimated(
    share(0.01345),
    method.shortTime,
    from.lawNor.at(
      '"betale lønn til den permitterte i 15 arbeidsdager"',
      2026,
      'Contributions on the pay of the first 15 working days, spread over the whole time',
    ),
  ),
  PRT: listEcShortTime.of(0.2375, 2026, {
    at: '"social security contributions are the same as if employees were on full time"',
    note: 'Contributions on all of the pay, by the rules of 2010',
  }),
  SWE: estimated(
    share(0.1885),
    method.shortTime,
    from.lawSwe.at(
      '"16 procent av ordinarie lön, om arbetstidsminskningen är 40 procent"',
      2026,
      'Contributions on what people get for idle hours',
    ),
  ),
  LIE: listMissoc.of(0.064, 2026, {
    at: '"The employer is obliged to pay the full statutory and occupational social security contributions in accordance with the normal working hours."',
    note: 'At the rate of Switzerland',
  }),
} satisfies ByCountry;
