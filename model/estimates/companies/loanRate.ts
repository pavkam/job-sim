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
  'The central bank’s rate, 3.9%, plus 3.9 points, the middle gap of 33 countries with the same income level',
  { error: noneKnown, note: note.lendingRateCompanies, method: method.loanRateUsualGap },
);
const listFinancialAfrikBeac = guesses(
  'share',
  from.financialAfrikBeac,
  'The central bank’s rate, 4.5%, plus 5.0 points, the middle gap of 18 countries with the same income level',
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
  'The central bank’s rate, 14.0%, plus 5.0 points, the middle gap of 18 countries with the same income level',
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
    { low: 0.0645, high: 0.1246 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
  );
const shared3 = listWbLendingRateBanksFill.of(0.0899, 2025, {
  at: 'median of the 47 measured countries of upper-middle income in this file',
});
const shared4 = listPolicyRates
  .of(0.0883, 2026, {
    at: 'The central bank’s rate, 3.9%, plus 5.0 points, the middle gap of 18 countries with the same income level',
  })
  .between(
    { low: 0.0602, high: 0.1163 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
  );
const shared5 = listPolicyRates
  .of(0.0773, 2026)
  .between(
    { low: 0.0528, high: 0.1019 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
  );
const shared6 = listWbLendingRateBanksFill.of(0.1543, 2025, {
  at: 'median of the 16 measured countries of low income in this file',
});

export const loanRate = {
  ARE: estimated(
    share(0.0575),
    method.loanRateUsualGap,
    from.cbuaeRate2026.at(
      'The central bank’s rate, 4.2%, plus 1.6 points, the middle gap of 40 countries with the same income level',
      2026,
      note.lendingRateCompanies,
    ),
  ).between(
    { low: 0.0392, high: 0.0757 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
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
    share(0.0634),
    method.loanRateUsualGap,
    from.cbbRate2026.at(
      'The central bank’s rate, 4.8%, plus 1.6 points, the middle gap of 40 countries with the same income level',
      2026,
      'The last published rate is 5.2%, of 2015',
    ),
  ).between(
    { low: 0.0433, high: 0.0836 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
  ),
  BRB: listPolicyRates
    .of(0.0547, 2026, {
      at: 'The central bank’s rate, 3.9%, plus 1.6 points, the middle gap of 40 countries with the same income level',
      note: 'The last published rate is 8.1%, of 2022',
    })
    .between(
      { low: 0.0373, high: 0.0721 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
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
      at: 'The central bank’s rate, 2.5%, plus 5.0 points, the middle gap of 18 countries with the same income level',
      note: 'The last published rate is 8.0%, of 2022',
    })
    .between(
      { low: 0.0508, high: 0.0982 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  CUB: shared3,
  DJI: shared4,
  DNK: listPolicyRates
    .of(0.0369, 2026, {
      at: 'The central bank’s rate, 2.1%, plus 1.6 points, the middle gap of 40 countries with the same income level',
    })
    .between(
      { low: 0.0252, high: 0.0487 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  ECU: shared5,
  ETH: estimated(
    share(0.24),
    method.loanRateUsualGap,
    from.cbRateEth.at(
      'The central bank’s rate, 16.0%, plus 8.0 points, the middle gap of 7 countries with the same income level',
      2026,
      note.lendingRateCompanies,
    ),
  ).between(
    { low: 0.1637, high: 0.3163 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
  ),
  GAB: listFinancialAfrikBeac
    .of(0.0836, 2026, {
      at: 'The central bank’s rate, 4.5%, plus 3.9 points, the middle gap of 33 countries with the same income level',
    })
    .between(
      { low: 0.057, high: 0.1102 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  GBR: listPolicyRates
    .of(0.0559, 2026, {
      at: 'The central bank’s rate, 4.0%, plus 1.6 points, the middle gap of 40 countries with the same income level',
    })
    .between(
      { low: 0.0382, high: 0.0737 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  GHA: listImfMfsIrMonthly
    .of(0.1895, 2026)
    .between(
      { low: 0.1293, high: 0.2498 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  GIN: estimated(
    share(0.1445),
    method.loanRateUsualGap,
    from.cbRateGin.at(
      'The central bank’s rate, 9.5%, plus 5.0 points, the middle gap of 18 countries with the same income level',
      2026,
      note.lendingRateCompanies,
    ),
  ).between(
    { low: 0.0986, high: 0.1905 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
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
      { low: 0.0528, high: 0.1019 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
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
      'The central bank’s rate, 15.8%, plus 3.9 points, the middle gap of 33 countries with the same income level',
      2026,
      note.lendingRateCompanies,
    ),
  ).between(
    { low: 0.1338, high: 0.2584 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
  ),
  KHM: shared4,
  LAO: estimated(
    share(0.1095),
    method.loanRateUsualGap,
    from.cbRateLao.at(
      'The central bank’s rate, 6.0%, plus 5.0 points, the middle gap of 18 countries with the same income level',
      2026,
      note.lendingRateCompanies,
    ),
  ).between(
    { low: 0.0747, high: 0.1443 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
  ),
  LBY: shared3,
  LKA: estimated(
    share(0.1286),
    method.loanRateUsualGap,
    from.cbCbslSrilanka.at(
      'The central bank’s rate, 9.0%, plus 3.9 points, the middle gap of 33 countries with the same income level',
      2026,
      'The last published rate is 11.2%, of 2019',
    ),
  ).between(
    { low: 0.0877, high: 0.1695 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
  ),
  MAR: listPolicyRates
    .of(0.072, 2026, {
      at: 'The central bank’s rate, 2.3%, plus 5.0 points, the middle gap of 18 countries with the same income level',
    })
    .between(
      { low: 0.0491, high: 0.0949 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  MLI: shared,
  MMR: estimated(
    share(0.1395),
    method.loanRateUsualGap,
    from.cbRateMmr.at(
      'The central bank’s rate, 9.0%, plus 5.0 points, the middle gap of 18 countries with the same income level',
      2026,
      'The last published rate is 14.8%, of 2020',
    ),
  ).between(
    { low: 0.0952, high: 0.1839 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
  ),
  MNG: listImfMfsIrMonthly
    .of(0.1637, 2026, {
      at: 'The central bank’s rate, 12.5%, plus 3.9 points, the middle gap of 33 countries with the same income level',
      note: 'The last published rate is 16.0%, of 2021',
    })
    .between(
      { low: 0.1117, high: 0.2157 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  NCL: listWbLendingRateBanksFill.of(0.0475, 2025),
  NER: shared,
  NPL: listImfMfsIrMonthly
    .of(0.107, 2026, {
      at: 'The central bank’s rate, 5.8%, plus 5.0 points, the middle gap of 18 countries with the same income level',
    })
    .between(
      { low: 0.073, high: 0.141 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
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
    .of(0.0547, 2026, {
      at: 'The central bank’s rate, 3.9%, plus 1.6 points, the middle gap of 40 countries with the same income level',
      note: 'The last published rate is 5.5%, of 2021',
    })
    .between(
      { low: 0.0373, high: 0.0721 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  PAK: estimated(
    share(0.1695),
    method.loanRateUsualGap,
    from.cbRatePak.at(
      'The central bank’s rate, 12.0%, plus 5.0 points, the middle gap of 18 countries with the same income level',
      2026,
      'The last published rate is 8.7%, of 2021',
    ),
  ).between(
    { low: 0.1156, high: 0.2234 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
  ),
  PAN: listPolicyRates
    .of(0.0547, 2026, {
      at: 'The central bank’s rate, 3.9%, plus 1.6 points, the middle gap of 40 countries with the same income level',
      note: 'The last published rate is 6.9%, of 2022',
    })
    .between(
      { low: 0.0373, high: 0.0721 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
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
    .of(0.0534, 2026, {
      at: 'The central bank’s rate, 3.8%, plus 1.6 points, the middle gap of 40 countries with the same income level',
    })
    .between(
      { low: 0.0365, high: 0.0704 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  PRI: listWbLendingRateBanksFill.of(0.0475, 2025),
  PYF: listWbLendingRateBanksFill.of(0.0475, 2025),
  SAU: listPolicyRates
    .of(0.0609, 2026, {
      at: 'The central bank’s rate, 4.5%, plus 1.6 points, the middle gap of 40 countries with the same income level',
    })
    .between(
      { low: 0.0416, high: 0.0803 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  SDN: shared6,
  SEN: shared,
  SLB: estimated(
    share(0.0645),
    method.loanRateUsualGap,
    from.cbRateSlb.at(
      'The central bank’s rate, 1.5%, plus 5.0 points, the middle gap of 18 countries with the same income level',
      2026,
      'The last published rate is 5.2%, of 2021',
    ),
  ).between(
    { low: 0.044, high: 0.085 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
  ),
  SLV: shared5,
  SOM: shared6,
  SRB: listPolicyRates
    .of(0.0986, 2026, {
      at: 'The central bank’s rate, 6.0%, plus 3.9 points, the middle gap of 33 countries with the same income level',
    })
    .between(
      { low: 0.0673, high: 0.1299 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  SWE: listPolicyRates
    .of(0.0359, 2026, {
      at: 'The central bank’s rate, 2.0%, plus 1.6 points, the middle gap of 40 countries with the same income level',
    })
    .between(
      { low: 0.0245, high: 0.0474 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  TCD: listFinancialAfrikBeac
    .of(0.125, 2026, {
      at: 'The central bank’s rate, 4.5%, plus 8.0 points, the middle gap of 7 countries with the same income level',
    })
    .between(
      { low: 0.0853, high: 0.1647 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  TGO: shared,
  TJK: estimated(
    share(0.1195),
    method.loanRateUsualGap,
    from.cbRateTjk.at(
      'The central bank’s rate, 7.0%, plus 5.0 points, the middle gap of 18 countries with the same income level',
      2026,
      'The last published rate is 23.5%, of 2019',
    ),
  ).between(
    { low: 0.0815, high: 0.1575 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
  ),
  TKM: shared5,
  TUN: estimated(
    share(0.1195),
    method.loanRateUsualGap,
    from.cbRateTun.at(
      'The central bank’s rate, 7.0%, plus 5.0 points, the middle gap of 18 countries with the same income level',
      2026,
      note.lendingRateCompanies,
    ),
  ).between(
    { low: 0.0815, high: 0.1575 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
  ),
  TUR: listPolicyRates
    .of(0.3986, 2026, {
      at: 'The central bank’s rate, 36.0%, plus 3.9 points, the middle gap of 33 countries with the same income level',
    })
    .between(
      { low: 0.2719, high: 0.5253 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  TWN: estimated(
    share(0.0372),
    method.loanRateUsualGap,
    from.cbcTwRates.at(
      'The central bank’s rate, 2.1%, plus 1.6 points, the middle gap of 40 countries with the same income level',
      2026,
      note.lendingRateCompanies,
    ),
  ).between(
    { low: 0.0254, high: 0.049 },
    '32% off either way: eight in ten of the countries that we tried this on are closer',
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
    .of(0.0547, 2026, {
      at: 'The central bank’s rate, 3.9%, plus 1.6 points, the middle gap of 40 countries with the same income level',
      note: 'The last published rate is 5.8%, of 2023',
    })
    .between(
      { low: 0.0373, high: 0.0721 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  FSM: listPolicyRates
    .of(0.0773, 2026, { note: 'The last published rate is 12.6%, of 2021' })
    .between(
      { low: 0.0528, high: 0.1019 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
  XKX: listPolicyRates
    .of(0.0636, 2026, {
      at: 'The central bank’s rate, 2.5%, plus 3.9 points, the middle gap of 33 countries with the same income level',
      note: 'The last published rate is 6.7%, of 2018',
    })
    .between(
      { low: 0.0434, high: 0.0838 },
      '32% off either way: eight in ten of the countries that we tried this on are closer',
    ),
} satisfies ByCountry;
