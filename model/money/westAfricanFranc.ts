import { estimated, measured, share } from '../kit/number';
import { unionGdpWeight } from '../methods';
import { monetaryRegime as preliminary } from '../notes';
import { bceaoRate2026, imfAr2026, worldBank } from '../sources';
import { sharedPeggedCurrency } from './currency';
import { euro } from './euro';

export const westAfricanFranc = sharedPeggedCurrency({
  name: 'West African CFA franc',
  union: 'WAEMU',
  to: euro,
  seen: imfAr2026.at(
    {
      CIV: 'Appendix II.9, pp. 19-23: Côte d’Ivoire, row "Conventional peg", column "Exchange rate anchor, euro", WAEMU',
      rest: 'Appendix II.9, pp. 19-23: {country}, row "Conventional peg", column "Exchange rate anchor, euro", WAEMU',
    },
    2026,
    preliminary,
  ),
  bank: {
    rate: measured(
      share(0.03),
      bceaoRate2026.at(
        'Press release of 2 December 2026, point 1',
        2026,
        'One central bank sets it for the eight countries of the union: "le principal taux auquel la Banque Centrale prête ses ressources aux banques demeure fixé à 3,00%".',
      ),
    ),
  },
  members: estimated(
    share({
      BEN: 0.10987,
      BFA: 0.10435,
      CIV: 0.376852,
      GNB: 0.00953875,
      MLI: 0.113819,
      NER: 0.0801859,
      SEN: 0.160474,
      TGO: 0.0449093,
    }),
    unionGdpWeight,
    worldBank.at(
      'NY.GDP.MKTP.CD of the 8 members of WAEMU with a GDP: BEN BFA CIV GNB MLI NER SEN TGO',
      2025,
    ),
  ),
});
