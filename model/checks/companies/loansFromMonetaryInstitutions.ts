import { check, type Check } from '../../kit/check';

export const loansFromMonetaryInstitutions: readonly Check[] = [
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Checked the two instruments against the same year in nasa_10_f_bs and the bond residual against S2. All lenders together hold the two liabilities.',
  )
    .own()
    .with(['value', 'off'], {
      AUT: [0.4907510484871342, 0],
      BEL: [0.19965328431407925, 0],
      BGR: [0.4569261231612163, 0],
      CYP: [0.20919463228732113, 0],
      DEU: [0.2807461535575247, 0],
      DNK: [0.37852019778865664, 0],
      ESP: [0.3293834445320844, 0],
      EST: [0.3125561461575883, 0],
      FIN: [0.21508243512224434, 0],
      FRA: [0.2998260684691112, 0],
      GRC: [0.5386508784672924, 0],
      HRV: [0.3154883358036803, 0],
      HUN: [0.2032301795976731, 0],
      ITA: [0.46272915444934554, 0],
      LTU: [0.3684797482623714, 0],
      LUX: [0.0649442792014651, 0],
      LVA: [0.2851031098866847, 0],
      MLT: [0.13070770422406422, 0],
      NLD: [0.14650731589342578, 0],
      POL: [0.31470110002118584, 0],
      PRT: [0.32223896634283145, 0],
      ROU: [0.411780953477795, 0],
      SVK: [0.37997433453953294, 0],
      SVN: [0.3995501178262836, 0],
      SWE: [0.2652940457353344, 0],
    }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Matched FL103168005.Q in F4.2.s line 3 and reconciled securities and loans with the seven components of S11.1.s.',
  )
    .own()
    .with(['value', 'off'], { USA: [0.09257338682928302, 0] }),
];
