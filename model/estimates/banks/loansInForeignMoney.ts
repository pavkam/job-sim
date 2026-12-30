/** Loans of banks in foreign money, as a share of all loans to the same borrowers. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.imfFsiLoans,
  'IMF FSIC, FSI131_AFSI_PT (foreign-currency loans to total loans), {year}',
  {
    error: noneKnown,
    note: note.loansInForeignCurrencyByBorrower3,
    method: method.loansForeignMoneyFilled,
  },
);

export const loansInForeignMoney = {
  ALB: list.of({ companies: 0.4243 }, 2025),
  ARM: list.of({ companies: 0.2768 }, 2024),
  BGD: list.of({ companies: 0.03472 }, 2025),
  BIH: list.of({ companies: 0.3007 }, 2025),
  BRA: list.of({ companies: 0.1203 }, 2025),
  CHL: list.of({ companies: 0.1913 }, 2025),
  CRI: list.of({ companies: 0.3142 }, 2025),
  GEO: list.of({ companies: 0.3987 }, 2025),
  GTM: list.of({ companies: 0.2787 }, 2025),
  HND: list.of({ companies: 0.254 }, 2025),
  IND: list.of({ companies: 0.0741 }, 2025),
  ISL: list.of({ companies: 0.1588 }, 2025),
  JOR: list.of({ companies: 0.4075 }, 2025),
  KEN: list.of({ companies: 0.2618 }, 2024),
  KHM: list.of({ companies: 0.873 }, 2024),
  KOR: list.of({ companies: 0.1237 }, 2025),
  MAR: list.of({ companies: 0.1139 }, 2025),
  MDA: list.of({ companies: 0.219 }, 2025),
  MEX: list.of({ companies: 0.271 }, 2025),
  MKD: list.of({ companies: 0.343 }, 2025),
  NIC: list.of({ companies: 0.956 }, 2025),
  PAK: list.of({ companies: 0.1231 }, 2025),
  PER: list.of({ companies: 0.24 }, 2024),
  PHL: list.of({ companies: 0.07786 }, 2025),
  PRY: list.of({ companies: 0.4429 }, 2025),
  RWA: list.of({ companies: 0.3316 }, 2025),
  TUR: list.of({ companies: 0.3552 }, 2025),
  TZA: list.of({ companies: 0.2762 }, 2025),
  UGA: list.of({ companies: 0.2727 }, 2024),
  URY: list.of({ companies: 0.4885 }, 2025),
  ZMB: list.of({ companies: 0.427 }, 2025),
} satisfies ByCountry;
