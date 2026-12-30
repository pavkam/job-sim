import { monetaryRegime as preliminary } from '../notes';
import { imfAr2026 } from '../sources';
import { basketCurrency } from './currency';

export const singaporeDollar = basketCurrency({
  name: 'Singapore dollar',
  code: 'SGD',

  seen: imfAr2026.at(
    'Appendix II.9, pp. 19-23: Singapore, row "Crawl-like arrangement", column "Exchange rate anchor, composite"',
    2026,
    preliminary,
  ),
  bank: {},
});
