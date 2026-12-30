/** Part of that which the company pays, as a share of the pay for an hour. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const shortTimeCompanyPays = {
  FRA: estimated(
    share(0.24),
    method.shortTime,
    from.missoc.at(
      '"36% of the gross hourly wage"',
      2026,
      'The company pays 60% and gets 36% back',
    ),
  ),
  JPN: estimated(
    share(0.25),
    method.shortTime,
    from.lawJpn.at(
      '"2/3 中小企業 1/2 大企業"',
      2026,
      'The state gives back two thirds to small companies and half to large ones. We take the middle',
    ),
  ),
  KOR: estimated(
    share(0.25),
    method.shortTime,
    from.lawKor.at(
      '"- 대규모기업 1/2"',
      2026,
      'The state gives back two thirds to small companies and half to large ones. We take the middle',
    ),
  ),
  NOR: estimated(
    share(0.1034),
    method.shortTime,
    from.lawNor.at(
      '"betale lønn til den permitterte i 15 arbeidsdager"',
      2026,
      'The company pays the first 15 working days, spread over the whole time',
    ),
  ),
  PRT: estimated(
    share(0.2),
    method.shortTime,
    from.missoc.at(
      '"30% is borne by the employer and 70% of social security"',
      2026,
      '30% of two thirds of the pay',
    ),
  ),
  SWE: estimated(
    share(0.17),
    method.shortTime,
    from.lawSwe.at(
      '"motsvarar 43 procent av underlaget"',
      2026,
      'What people get, less the 43% of the lost pay that the state gives',
    ),
  ),
} satisfies ByCountry;
