/** Share of the workers without citizenship whose right to stay depends on their job. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.eurostatPermits,
  '17807 valid permits for work on 31 December {year} (Eurostat migr_resvalid, EMP) / 953789 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, {year})',
  { error: noneKnown, note: note.jobTiedStayShare3, method: method.jobTiedStay },
);

export const tiedToTheirJob = {
  AUT: list.of(0.0187, 2025),
  BEL: list.of(0.0801, 2025, {
    at: '50512 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 630742 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  BGR: list.of(1, 2025, {
    at: '29359 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 3026 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2020)',
    note: note.jobTiedStayShare2,
  }),
  BHR: estimated(
    share(1),
    method.jobTiedStay,
    from.bhrPortal.at(
      'A worker from abroad needs a permit with an employer, or has to leave',
      2026,
      note.jobTiedStayShare,
    ),
  ),
  CHE: list.of(0.0241, 2025, {
    at: '33524 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 1391561 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  CYP: list.of(0.5747, 2025, {
    at: '79927 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 139068 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  CZE: list.of(0.4, 2025, {
    at: '110918 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 277293 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  DEU: list.of(0.0976, 2025, {
    at: '615957 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 6310384 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  DNK: list.of(0.1602, 2025, {
    at: '38297 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 239069 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  ESP: list.of(0.1681, 2025, {
    at: '586563 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 3488742 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  EST: list.of(0.0647, 2025, {
    at: '7917 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 122459 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  FIN: list.of(0.4105, 2025, {
    at: '75050 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 182822 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  FRA: list.of(0.2205, 2025, {
    at: '482556 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 2188736 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  GRC: list.of(1, 2025, {
    at: '164066 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 123639 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
    note: note.jobTiedStayShare2,
  }),
  HRV: list.of(1, 2025, {
    at: '106749 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 13374 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
    note: note.jobTiedStayShare2,
  }),
  HUN: list.of(1, 2025, {
    at: '92660 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 44963 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
    note: note.jobTiedStayShare2,
  }),
  IRL: list.of(0.1621, 2025, {
    at: '96023 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 592534 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  ISL: list.of(0.0411, 2025, {
    at: '1463 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 35603 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  ITA: list.of(0.2553, 2025, {
    at: '660402 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 2586661 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  KWT: estimated(
    share(1),
    method.jobTiedStay,
    from.arabTimesKuwait.at(
      'Decree-Law 114/2024, Article 15: permits for employees are given at the request of the employer',
      2026,
      note.jobTiedStayShare,
    ),
  ),
  LTU: list.of(1, 2025, {
    at: '107733 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 49842 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
    note: note.jobTiedStayShare2,
  }),
  LUX: list.of(0.0839, 2025, {
    at: '14850 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 176897 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  LVA: list.of(0.1187, 2025, {
    at: '12117 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 102059 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  MLT: list.of(0.6613, 2025, {
    at: '86134 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 130240 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  NLD: list.of(0.2457, 2025, {
    at: '155532 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 632909 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  NOR: list.of(0.0568, 2025, {
    at: '18143 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 319637 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  OMN: estimated(
    share(1),
    method.jobTiedStay,
    from.omnLabourLaw.at(
      'Labour Law, Article 14: the employer sends the worker home when the contract ends',
      2026,
      note.jobTiedStayShare,
    ),
  ),
  POL: list.of(1, 2025, {
    at: '601428 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 493753 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
    note: note.jobTiedStayShare2,
  }),
  PRT: list.of(1, 2025, {
    at: '483213 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 380429 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
    note: note.jobTiedStayShare2,
  }),
  QAT: estimated(
    share(1),
    method.jobTiedStay,
    from.gulfTimesQatar.at('Who has no permit any more has to leave', 2026, note.jobTiedStayShare),
  ),
  ROU: list.of(1, 2025, {
    at: '146568 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 23212 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2024)',
    note: note.jobTiedStayShare2,
  }),
  SAU: estimated(
    share(1),
    method.jobTiedStay,
    from.ajelQiwa.at(
      'After the contract: another employer, a new contract, or leaving',
      2026,
      note.jobTiedStayShare,
    ),
  ),
  SGP: estimated(
    share(1),
    method.jobTiedStay,
    from.momSgpPasses.at(
      'The share without citizenship counts only people who hold a pass for work; permanent residents are not in it',
      2026,
      note.jobTiedStayShare,
    ),
  ),
  SVK: list.of(1, 2025, {
    at: '95444 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 14425 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2024)',
    note: note.jobTiedStayShare2,
  }),
  SVN: list.of(0.4909, 2025, {
    at: '54876 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 111779 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  SWE: list.of(0.1697, 2025, {
    at: '68373 valid permits for work on 31 December 2025 (Eurostat migr_resvalid, EMP) / 402958 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
  }),
  USA: estimated(
    share(0.0946),
    method.jobTiedStay,
    from.ohssNonimmigrants.at(
      '1,700,000 temporary workers and their families in 2024, less the 14% under 18 (Tables 1 and 4a) / 15448901 workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025)',
      2024,
      'Rather too high: husbands and wives without a job are still in it. People without papers are not in it: they have no right to stay, with or without a job',
    ),
  ),
} satisfies ByCountry;
