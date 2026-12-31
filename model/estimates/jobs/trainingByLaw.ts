/** Years of training for this work that the law asks for, at least. 0: closed by a certificate or an exam, and no length is known. No number: not known to be closed. */
import { estimated, joined, years } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const trainingByLaw = {
  USA: joined(
    estimated(
      years({ doctors: 5 }),
      method.trainingStandIn,
      from.euDirective200536.at(
        'Article 24',
        2026,
        'The common law of Europe stands in. In life it takes longer: college first, then the school of medicine',
      ),
    ),
    estimated(
      years({ nurses: 2 }),
      method.trainingStandIn,
      from.usaCaliforniaNurses.at(
        '16 CCR 1426 (c): at least 58 semester units',
        2026,
        'California stands in for all states. 58 units are 1.9 years at 30 units a year and 2.4 at 24, the least of a full-time year (34 CFR 668.3)',
      ),
    ),
  ),
} satisfies ByCountry;
