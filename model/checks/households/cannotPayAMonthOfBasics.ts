import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const cannotPayAMonthOfBasics: readonly Check[] = [
  check('range', 'no_second_source', 'researcher-1', '2026-12-30', 'No second source asks the same')
    .own()
    .of({
      'ALB AUT BEL BGR CHE CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN IRL ITA LTU LUX LVA MKD MLT MNE NLD NOR POL PRT ROU SRB SVK SVN SWE TUR':
        'whole',
    }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Read anew at Eurostat',
    from.eurostatSilcBill,
  ).with(['value', 'off', 'saw'], {
    ALB: [0.362, 0, 0.362],
    AUT: [0.209, 0, 0.209],
    BEL: [0.221, 0, 0.221],
    BGR: [0.424, 0, 0.424],
    CHE: [0.2, 0, 0.2],
    CYP: [0.32, 0, 0.32],
    CZE: [0.187, 0, 0.187],
    DEU: [0.319, 0, 0.319],
    DNK: [0.201, 0, 0.201],
    ESP: [0.364, 0, 0.364],
    EST: [0.36, 0, 0.36],
    FIN: [0.28, 0, 0.28],
    FRA: [0.288, 0, 0.288],
    GRC: [0.505, 0, 0.505],
    HRV: [0.312, 0, 0.312],
    HUN: [0.305, 0, 0.305],
    IRL: [0.306, 0, 0.306],
    ITA: [0.256, 0, 0.256],
    LTU: [0.411, 0, 0.411],
    LUX: [0.218, 0, 0.218],
    LVA: [0.437, 0, 0.437],
    MKD: [0.458, 0, 0.458],
    MLT: [0.187, 0, 0.187],
    MNE: [0.48, 0, 0.48],
    NLD: [0.153, 0, 0.153],
    NOR: [0.227, 0, 0.227],
    POL: [0.225, 0, 0.225],
    PRT: [0.292, 0, 0.292],
    ROU: [0.378, 0, 0.378],
    SRB: [0.361, 0, 0.361],
    SVK: [0.26, 0, 0.26],
    SVN: [0.239, 0, 0.239],
    SWE: [0.23, 0, 0.23],
    TUR: [0.251, 0, 0.251],
  }),
];
