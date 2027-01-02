/** What companies pay a year on new bank loans. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listWbLendingRate = guesses(
  'share',
  from.wbLendingRate,
  'FR.INR.LEND 2021, 6.3%, less the central bank’s rate that year, 2.0% (its note no. 67, PDF page 14), plus its rate now, 3.0%',
  { error: noneKnown, note: note.lendingRateCompanies3, method: method.loanRateOwnGap },
);
const listPolicyRates = guesses(
  'share',
  from.policyRates,
  'Policy rate 3.875% plus a median gap of 3.86 percentage points from 33 economies in the same income group.',
  { error: noneKnown, note: note.lendingRateCompanies, method: method.loanRateUsualGap },
);
const listFinancialAfrikBeac = guesses(
  'share',
  from.financialAfrikBeac,
  'Policy rate 4.5% plus a median gap of 4.9525 percentage points from 18 economies in the same income group.',
  { error: noneKnown, note: note.lendingRateCompanies, method: method.loanRateUsualGap },
);
const listWbLendingRateBanksFill = guesses(
  'share',
  from.wbLendingRate,
  'median of the 56 measured countries of high income in this file',
  { error: noneKnown, note: note.lendingRateCompanies2, method: method.banksFill },
);
const listImfMfsIrMonthly = guesses(
  'share',
  from.imfMfsIrMonthly,
  'Policy rate 14% plus a median gap of 4.9525 percentage points from 18 economies in the same income group.',
  { error: noneKnown, note: note.lendingRateCompanies, method: method.loanRateUsualGap },
);

const shared = listWbLendingRate
  .of(0.0725, 2026)
  .between(
    { low: 0.0504, high: 0.0946 },
    '30% off either way: eight in ten of the countries that we tried this on are closer',
  );
const shared2 = listFinancialAfrikBeac
  .of(0.0945, 2026)
  .between(
    { low: 0.0644, high: 0.1247 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  );
const shared3 = listWbLendingRateBanksFill.of(0.0899, 2025, {
  at: 'median of the 47 measured countries of upper-middle income in this file',
});
const shared4 = listPolicyRates
  .of(0.0883, 2026, {
    at: 'Policy rate 3.875% plus a median gap of 4.9525 percentage points from 18 economies in the same income group.',
  })
  .between(
    { low: 0.0601, high: 0.1164 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  );
const shared5 = listPolicyRates
  .of(0.0773, 2026)
  .between(
    { low: 0.0527, high: 0.102 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  );
const shared6 = listWbLendingRateBanksFill.of(0.1543, 2025, {
  at: 'median of the 16 measured countries of low income in this file',
});

export const loanRate = {
  ARE: estimated(
    share(0.0581),
    method.loanRateUsualGap,
    from.cbuaeRate2026.at(
      'Policy rate 4.15% plus a median gap of 1.66 percentage points from 41 economies in the same income group.',
      2026,
      note.lendingRateCompanies,
    ),
  ).between(
    { low: 0.0396, high: 0.0766 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  ),
  AUS: listWbLendingRate
    .of(0.0878, 2026, {
      at: 'FR.INR.LEND 2019, 5.1%, less the central bank’s rate that year, 1.2% (BIS, mean of the months), plus its rate now, 4.9%',
      note: 'The last published rate is 5.1%, of 2019',
    })
    .between(
      { low: 0.0611, high: 0.1146 },
      '30% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  BEN: shared,
  BFA: shared,
  BHR: estimated(
    share(0.0666),
    method.loanRateUsualGap,
    from.cbbRate2026.at(
      'One-week facility dated 9 December 2026. Policy rate 5% plus a median gap of 1.66 percentage points from 41 economies in the same income group.',
      2026,
      'The last published rate is 5.2%, of 2015',
    ),
  ).between(
    { low: 0.0454, high: 0.0878 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  ),
  BRB: listPolicyRates
    .of(0.0554, 2026, {
      at: 'Policy rate 3.875% plus a median gap of 1.66 percentage points from 41 economies in the same income group.',
      note: 'The last published rate is 8.1%, of 2022',
    })
    .between(
      { low: 0.0377, high: 0.073 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  CAN: listWbLendingRate
    .of(0.0449, 2026, {
      at: 'FR.INR.LEND 2017, 2.7%, less the central bank’s rate that year, 0.7% (BIS, mean of the months), plus its rate now, 2.5%',
      note: 'The last published rate is 2.7%, of 2017',
    })
    .between(
      { low: 0.0312, high: 0.0586 },
      '30% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  CHL: listWbLendingRate
    .of(0.0612, 2026, {
      at: 'FR.INR.LEND 2018, 4.2%, less the central bank’s rate that year, 2.6% (BIS, mean of the months), plus its rate now, 4.5%',
      note: 'The last published rate is 4.2%, of 2018',
    })
    .between(
      { low: 0.0425, high: 0.0798 },
      '30% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  CIV: shared,
  CMR: shared2,
  COG: shared2,
  COM: listPolicyRates
    .of(0.0745, 2026, {
      at: 'Policy rate 2.5% plus a median gap of 4.9525 percentage points from 18 economies in the same income group.',
      note: 'The last published rate is 8.0%, of 2022',
    })
    .between(
      { low: 0.0508, high: 0.0983 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  CUB: shared3,
  DJI: shared4,
  DNK: listPolicyRates
    .of(0.0376, 2026, {
      at: 'Policy rate 2.1% plus a median gap of 1.66 percentage points from 41 economies in the same income group.',
    })
    .between(
      { low: 0.0256, high: 0.0496 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  ECU: shared5,
  ETH: estimated(
    share(0.24),
    method.loanRateUsualGap,
    from.cbRateEth.at(
      'Policy rate 16% plus a median gap of 8 percentage points from 7 economies in the same income group.',
      2026,
      note.lendingRateCompanies,
    ),
  ).between(
    { low: 0.1635, high: 0.3165 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  ),
  GAB: listFinancialAfrikBeac
    .of(0.0836, 2026, {
      at: 'Policy rate 4.5% plus a median gap of 3.86 percentage points from 33 economies in the same income group.',
    })
    .between(
      { low: 0.0569, high: 0.1103 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  GBR: listPolicyRates
    .of(0.0566, 2026, {
      at: 'Policy rate 4% plus a median gap of 1.66 percentage points from 41 economies in the same income group.',
    })
    .between(
      { low: 0.0385, high: 0.0747 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  GHA: listImfMfsIrMonthly
    .of(0.1895, 2026)
    .between(
      { low: 0.1291, high: 0.25 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  GIN: estimated(
    share(0.1445),
    method.loanRateUsualGap,
    from.cbRateGin.at(
      'Policy rate 9.5% plus a median gap of 4.9525 percentage points from 18 economies in the same income group.',
      2026,
      note.lendingRateCompanies,
    ),
  ).between(
    { low: 0.0984, high: 0.1906 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  ),
  GNB: shared,
  GUM: listWbLendingRateBanksFill.of(0.0475, 2025),
  IND: listWbLendingRate
    .of(0.0885, 2026, {
      at: 'FR.INR.LEND 2022, 8.6%, less the central bank’s rate that year, 5.0% (BIS, mean of the months), plus its rate now, 5.3%',
      note: 'The last published rate is 8.6%, of 2022',
    })
    .between(
      { low: 0.0616, high: 0.1155 },
      '30% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  IRQ: listPolicyRates
    .of(0.0773, 2026, { note: 'The last published rate is 12.3%, of 2015' })
    .between(
      { low: 0.0527, high: 0.102 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  ISR: listWbLendingRate
    .of(0.0482, 2026, {
      at: 'FR.INR.LEND 2022, 3.0%, less the central bank’s rate that year, 1.4% (BIS, mean of the months), plus its rate now, 3.3%',
      note: 'The last published rate is 3.0%, of 2022',
    })
    .between(
      { low: 0.0335, high: 0.0629 },
      '30% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  JPN: listWbLendingRate
    .of(0.0234, 2026, {
      at: 'FR.INR.LEND 2017, 1.0%, less the central bank’s rate that year, -0.1% (BIS, mean of the months), plus its rate now, 1.3%',
      note: 'The last published rate is 1.0%, of 2017',
    })
    .between(
      { low: 0.0163, high: 0.0306 },
      '30% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  KAZ: estimated(
    share(0.1961),
    method.loanRateUsualGap,
    from.cbNbkKazakhstan.at(
      'Policy rate 15.75% plus a median gap of 3.86 percentage points from 33 economies in the same income group.',
      2026,
      note.lendingRateCompanies,
    ),
  ).between(
    { low: 0.1336, high: 0.2586 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  ),
  KHM: shared4,
  LAO: estimated(
    share(0.1095),
    method.loanRateUsualGap,
    from.cbRateLao.at(
      'Policy rate 6% plus a median gap of 4.9525 percentage points from 18 economies in the same income group.',
      2026,
      note.lendingRateCompanies,
    ),
  ).between(
    { low: 0.0746, high: 0.1445 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  ),
  LBY: shared3,
  LKA: estimated(
    share(0.1286),
    method.loanRateUsualGap,
    from.cbCbslSrilanka.at(
      'Policy rate 9% plus a median gap of 3.86 percentage points from 33 economies in the same income group.',
      2026,
      'The last published rate is 11.2%, of 2019',
    ),
  ).between(
    { low: 0.0876, high: 0.1696 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  ),
  MAR: listPolicyRates
    .of(0.072, 2026, {
      at: 'Policy rate 2.25% plus a median gap of 4.9525 percentage points from 18 economies in the same income group.',
    })
    .between(
      { low: 0.0491, high: 0.095 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  MLI: shared,
  MMR: estimated(
    share(0.1395),
    method.loanRateUsualGap,
    from.cbRateMmr.at(
      'Last confirmed 15 October 2026. Policy rate 9% plus a median gap of 4.9525 percentage points from 18 economies in the same income group.',
      2026,
      'The last published rate is 14.8%, of 2020',
    ),
  ).between(
    { low: 0.095, high: 0.184 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  ),
  MNG: listImfMfsIrMonthly
    .of(0.1637, 2026, {
      at: 'Policy rate 12.51% plus a median gap of 3.86 percentage points from 33 economies in the same income group.',
      note: 'The last published rate is 16.0%, of 2021',
    })
    .between(
      { low: 0.1115, high: 0.2159 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  NCL: listWbLendingRateBanksFill.of(0.0475, 2025),
  NER: shared,
  NPL: listImfMfsIrMonthly
    .of(0.107, 2026, {
      at: 'Policy rate 5.75% plus a median gap of 4.9525 percentage points from 18 economies in the same income group.',
    })
    .between(
      { low: 0.0729, high: 0.1412 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  NZL: listWbLendingRate
    .of(0.0576, 2026, {
      at: 'FR.INR.LEND 2017, 4.8%, less the central bank’s rate that year, 1.8% (BIS, mean of the months), plus its rate now, 2.8%',
      note: 'The last published rate is 4.8%, of 2017',
    })
    .between(
      { low: 0.04, high: 0.0752 },
      '30% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  OMN: listPolicyRates
    .of(0.0554, 2026, {
      at: 'Policy rate 3.875% plus a median gap of 1.66 percentage points from 41 economies in the same income group.',
      note: 'The last published rate is 5.5%, of 2021',
    })
    .between(
      { low: 0.0377, high: 0.073 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  PAK: estimated(
    share(0.1695),
    method.loanRateUsualGap,
    from.cbRatePak.at(
      'Decision of 14 December 2026. Policy rate 12% plus a median gap of 4.9525 percentage points from 18 economies in the same income group.',
      2026,
      'The last published rate is 8.7%, of 2021',
    ),
  ).between(
    { low: 0.1155, high: 0.2236 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  ),
  PAN: listPolicyRates
    .of(0.0554, 2026, {
      at: 'Policy rate 3.875% plus a median gap of 1.66 percentage points from 41 economies in the same income group.',
      note: 'The last published rate is 6.9%, of 2022',
    })
    .between(
      { low: 0.0377, high: 0.073 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  PER: listWbLendingRate
    .of(0.1156, 2026, {
      at: 'FR.INR.LEND 2022, 12.6%, less the central bank’s rate that year, 5.5% (BIS, mean of the months), plus its rate now, 4.5%',
      note: 'The last published rate is 12.6%, of 2022',
    })
    .between(
      { low: 0.0803, high: 0.1508 },
      '30% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  PHL: listWbLendingRate
    .of(0.082, 2026, {
      at: 'FR.INR.LEND 2019, 7.1%, less the central bank’s rate that year, 4.4% (BIS, mean of the months), plus its rate now, 5.5%',
      note: 'The last published rate is 7.1%, of 2019',
    })
    .between(
      { low: 0.057, high: 0.107 },
      '30% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  POL: listPolicyRates
    .of(0.0541, 2026, {
      at: 'Policy rate 3.75% plus a median gap of 1.66 percentage points from 41 economies in the same income group.',
    })
    .between(
      { low: 0.0368, high: 0.0714 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  PRI: listWbLendingRateBanksFill.of(0.0475, 2025),
  PYF: listWbLendingRateBanksFill.of(0.0475, 2025),
  SAU: listPolicyRates
    .of(0.0616, 2026, {
      at: 'Policy rate 4.5% plus a median gap of 1.66 percentage points from 41 economies in the same income group.',
    })
    .between(
      { low: 0.042, high: 0.0812 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  SDN: shared6,
  SEN: shared,
  SLB: estimated(
    share(0.0645),
    method.loanRateUsualGap,
    from.cbRateSlb.at(
      'Policy rate 1.5% plus a median gap of 4.9525 percentage points from 18 economies in the same income group.',
      2026,
      'The last published rate is 5.2%, of 2021',
    ),
  ).between(
    { low: 0.0439, high: 0.0851 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  ),
  SLV: shared5,
  SOM: shared6,
  SRB: listPolicyRates
    .of(0.0986, 2026, {
      at: 'Policy rate 6% plus a median gap of 3.86 percentage points from 33 economies in the same income group.',
    })
    .between(
      { low: 0.0672, high: 0.13 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  SWE: listPolicyRates
    .of(0.0366, 2026, {
      at: 'Policy rate 2% plus a median gap of 1.66 percentage points from 41 economies in the same income group.',
    })
    .between(
      { low: 0.0249, high: 0.0483 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  TCD: listFinancialAfrikBeac
    .of(0.125, 2026, {
      at: 'Policy rate 4.5% plus a median gap of 8 percentage points from 7 economies in the same income group.',
    })
    .between(
      { low: 0.0851, high: 0.1649 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  TGO: shared,
  TJK: estimated(
    share(0.1195),
    method.loanRateUsualGap,
    from.cbRateTjk.at(
      'Policy rate 7% plus a median gap of 4.9525 percentage points from 18 economies in the same income group.',
      2026,
      'The last published rate is 23.5%, of 2019',
    ),
  ).between(
    { low: 0.0814, high: 0.1576 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  ),
  TKM: shared5,
  TUN: estimated(
    share(0.1195),
    method.loanRateUsualGap,
    from.cbRateTun.at(
      'Reported 31 December 2026. Policy rate 7% plus a median gap of 4.9525 percentage points from 18 economies in the same income group.',
      2026,
      note.lendingRateCompanies,
    ),
  ).between(
    { low: 0.0814, high: 0.1576 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  ),
  TUR: listPolicyRates
    .of(0.3986, 2026, {
      at: 'Policy rate 36% plus a median gap of 3.86 percentage points from 33 economies in the same income group.',
    })
    .between(
      { low: 0.2715, high: 0.5257 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  TWN: estimated(
    share(0.0379),
    method.loanRateUsualGap,
    from.cbcTwRates.at(
      'Policy rate 2.125% plus a median gap of 1.66 percentage points from 41 economies in the same income group.',
      2026,
      note.lendingRateCompanies,
    ),
  ).between(
    { low: 0.0258, high: 0.0499 },
    '32% off either way. Eight in ten of the countries we tried this on are closer.',
  ),
  USA: listWbLendingRate
    .of(0.07, 2026, {
      at: 'FR.INR.LEND 2021, 3.3%, less the central bank’s rate that year, 0.1% (BIS, mean of the months), plus its rate now, 3.9%',
      note: 'The last published rate is 3.3%, of 2021',
    })
    .between(
      { low: 0.0487, high: 0.0913 },
      '30% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  YEM: shared6,
  ABW: listPolicyRates
    .of(0.0554, 2026, {
      at: 'Policy rate 3.875% plus a median gap of 1.66 percentage points from 41 economies in the same income group.',
      note: 'The last published rate is 5.8%, of 2023',
    })
    .between(
      { low: 0.0377, high: 0.073 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  FSM: listPolicyRates
    .of(0.0773, 2026, { note: 'The last published rate is 12.6%, of 2021' })
    .between(
      { low: 0.0527, high: 0.102 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
  XKX: listPolicyRates
    .of(0.0636, 2026, {
      at: 'Policy rate 2.5% plus a median gap of 3.86 percentage points from 33 economies in the same income group.',
      note: 'The last published rate is 6.7%, of 2018',
    })
    .between(
      { low: 0.0433, high: 0.0839 },
      '32% off either way. Eight in ten of the countries we tried this on are closer.',
    ),
} satisfies ByCountry;
