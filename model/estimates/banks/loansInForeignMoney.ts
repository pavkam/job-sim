/** Loans of banks in foreign money, as a share of all loans to the same borrowers. */
import { estimated, noneKnown, share } from '../../kit/number';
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
  BRA: estimated(
    share({ companies: 0.0814 }),
    method.loansForeignMoneyTrade,
    from.bcbScrData.at(
      'scrdata_202610.csv, cliente PJ, modalidade Financiamentos à exportação and à importação, all but indexador Flutuantes, over all, carteira_ativa',
      2026,
      'The register doesn’t name the currency. We count loans for exports and imports that aren’t tied to a rate of Brazil',
    ),
  ),
  CHL: list.of({ companies: 0.1913 }, 2025),
  CRI: list.of({ companies: 0.3142 }, 2025),
  EGY: estimated(
    share({ companies: 0.178 }),
    method.loansForeignMoneyParts,
    from.bankyCbe202605.at(
      'Monthly bulletin of the central bank as reported by Banky, end of May 2026: loans outside the state 5.33 trillion pounds, 700.7 billion of them in foreign money; households 1.56 trillion and 28.98 billion',
      2026,
      'Two reports on the same bulletin, from rounded sums. Companies of the state are in it',
    ),
  ),
  GEO: list.of({ companies: 0.3987 }, 2025),
  GTM: list.of({ companies: 0.2787 }, 2025),
  HND: list.of({ companies: 0.254 }, 2025),
  IND: list.of({ companies: 0.0741 }, 2025),
  ISL: list.of({ companies: 0.1588 }, 2025),
  JOR: list.of({ companies: 0.4075 }, 2025),
  KAZ: estimated(
    share({ companies: 0.325 }),
    method.loansForeignMoneyParts,
    from.nbkBankLoans.at(
      'Loans to economy from second-tier banks, end of November 2026: foreign currency 5,924 billion tenge, business 18,209 billion',
      2026,
      'The file doesn’t say who owes the loans in foreign money. We count all as loans of companies, so the true part can’t be higher. People without income in foreign money can’t get a home loan in it',
    ),
  ),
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
  TUR: estimated(
    share({ households: 0 }),
    method.loansForeignMoneyBan,
    from.turDecree32.at(
      'Decree 32, article 17/A(6): people who live in Turkey may not use a loan in foreign money from inside the country; article 17(6): nor from abroad',
      2026,
      'By law. Old loans from before the ban may still run and aren’t counted',
    ),
  ),
  TZA: list.of({ companies: 0.2762 }, 2025),
  UGA: list.of({ companies: 0.2727 }, 2024),
  URY: list.of({ companies: 0.4885 }, 2025),
  ZMB: list.of({ companies: 0.427 }, 2025),
} satisfies ByCountry;
