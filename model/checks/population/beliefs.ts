import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const beliefs: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: muslim, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], {
      ABW: [0.999, -0.1, 99.9],
      AGO: [1.001, 0.1, 100.1],
      AIA: [1, 0, '100.0'],
      ARG: [1, 0, '100.0'],
      ATG: [1.001, 0.1, 100.1],
      BHS: [1, 0, '100.0'],
      BLZ: [0.999, -0.1, 99.9],
      BOL: [1, 0, '100.0'],
      BRA: [1.0156, 1.56, 101.6],
      BRB: [0.999, -0.1, 99.9],
      BWA: [1.001, 0.1, 100.1],
      COK: [1, 0, '100.0'],
      COL: { christian: [0.99, -1, '99.0'] },
      CRI: [1, 0, '100.0'],
      CUW: [0.999, -0.1, 99.9],
      CZE: [1, 0, '100.0'],
      DMA: [0.999, -0.1, 99.9],
      DOM: [1, 0, '100.0'],
      ECU: [0.991, -0.9, 99.1],
      ESP: { christian: [1.001, 0.1, 100.1] },
      EST: [1, 0, '100.0'],
      FIN: [1, 0, '100.0'],
      FLK: [1.001, 0.1, 100.1],
      FRO: [1.005, 0.5, 100.5],
      FSM: [1, 0, '100.0'],
      GRD: [1.001, 0.1, 100.1],
      GTM: [1, 0, '100.0'],
      HND: [1, 0, '100.0'],
      HTI: [1.007, 0.7, 100.7],
      HUN: [0.999, -0.1, 99.9],
      JAM: [1.001, 0.1, 100.1],
      LCA: [1, 0, '100.0'],
      LSO: [0.999, -0.1, 99.9],
      LTU: [1, 0, '100.0'],
      MHL: [1, 0, '100.0'],
      NAM: [1, 0, '100.0'],
      NFK: [0.999, -0.1, 99.9],
      NIC: [1.001, 0.1, 100.1],
      NIU: { unaffiliated: [0.999, -0.1, 99.9] },
      NRU: [1.001, 0.1, 100.1],
      PAN: [1, 0, '100.0'],
      PER: [1, 0, '100.0'],
      POL: [0.985, -1.5, 98.5],
      PRI: [0.99, -1, '99.0'],
      PYF: [1, 0, '100.0'],
      SHN: [0.999, -0.1, 99.9],
      SLV: [1, 0, '100.0'],
      STP: { unaffiliated: [1, 0, '100.0'] },
      SVK: [1, 0, '100.0'],
      SWE: [1, 0, '100.0'],
      TON: [1.001, 0.1, 100.1],
      TUV: [1, 0, '100.0'],
      URY: [1, 0, '100.0'],
      VCT: [1.001, 0.1, 100.1],
      VEN: [1.001, 0.1, 100.1],
      VIR: [1, 0, '100.0'],
      WSM: { unaffiliated: [1.001, 0.1, 100.1] },
      ZMB: [1, 0, '100.0'],
      ZWE: [1.001, 0.1, 100.1],
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-29',
    'No second source that may be shown here.',
  )
    .own()
    .of({
      'ABW AFG AGO AIA ALB AND ARE ARG ARM ASM ATG AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BMU BOL BRA BRB BRN BTN BWA CAF CAN CHE CHL CHN CIV CMR COD COG COK COL COM CPV CRI CUB CUW CYM CYP CZE DEU DJI DMA DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FLK FRA FRO FSM GAB GBR GEO GHA GIN GMB GNB GNQ GRC GRD GTM GUM GUY HKG HND HRV HTI HUN IDN IMN IND IRL IRN IRQ ISL ISR ITA JAM JEY JOR JPN KAZ KEN KGZ KHM KIR KOR KWT LAO LBN LBR LBY LCA LIE LKA LSO LTU LUX LVA MAC MAR MCO MDA MDG MEX MHL MKD MLI MLT MMR MNE MNG MOZ MRT MSR MUS MWI MYS NAM NCL NER NFK NGA NIC NIU NLD NOR NPL NRU NZL OMN PAK PAN PCN PER PHL PLW PNG POL PRI PRT PRY PSE PYF QAT ROU RUS RWA SAU SEN SGP SHN SLB SLE SLV SOM SPM SRB SSD STP SUR SVK SVN SWE SWZ SXM SYC SYR TCA TCD TGO THA TJK TKM TLS TON TTO TUN TUR TUV TWN TZA UGA URY USA UZB VCT VEN VGB VIR VNM VUT WLF WSM XKX YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Read again from the same copy of the Factbook with a reader of its own. The list of words that sorts a name into a group is much like the first one, so a name that both put in the wrong group would not show',
    from.ciaFactbook2026,
  ).with(['value', 'off', 'year'], {
    ABW: { other: [0.125, 0, 2010], christian: [0.819, 0, 2010], unaffiliated: [0.055, 0, 2010] },
    AFG: { other: [0.0015, 0, 2009], muslim: [0.997, 0, 2009] },
    AGO: { other: [0.086, 0, 2014], christian: [0.792, 0, 2014], unaffiliated: [0.123, 0, 2014] },
    AIA: { other: [0.035, 0, 2011], christian: [0.92, 0, 2011], unaffiliated: [0.045, 0, 2011] },
    ALB: {
      other: [0.24, 0, 2011],
      christian: [0.168, 0, 2011],
      muslim: [0.567, 0, 2011],
      unaffiliated: [0.025, 0, 2011],
    },
    AND: { other: [0.088, 0, 2020], unaffiliated: [0.017, 0, 2020] },
    ARE: {
      other: [0.019, 0, 2020],
      buddhist: [0.032, 0, 2020],
      christian: [0.129, 0, 2020],
      hindu: [0.062, 0, 2020],
      muslim: [0.745, 0, 2020],
      unaffiliated: [0.013, 0, 2020],
    },
    ARG: { other: [0.015, 0, 2019], christian: [0.796, 0, 2019], unaffiliated: [0.189, 0, 2019] },
    ASM: { other: [0.005, 0, 2020], christian: [0.983, 0, 2020], unaffiliated: [0.005, 0, 2020] },
    ATG: { other: [0.177, 0, 2011], christian: [0.765, 0, 2011], unaffiliated: [0.059, 0, 2011] },
    AUS: {
      other: [0.094, 0, 2021],
      buddhist: [0.024, 0, 2021],
      christian: [0.439, 0, 2021],
      hindu: [0.027, 0, 2021],
      muslim: [0.032, 0, 2021],
      unaffiliated: [0.384, 0, 2021],
    },
    AUT: {
      other: [0.054, 0, 2021],
      christian: [0.639, 0, 2021],
      jewish: [0.001, 0, 2021],
      muslim: [0.083, 0, 2021],
      unaffiliated: [0.224, 0, 2021],
    },
    AZE: { christian: [0.026, 0, 2020], muslim: [0.973, 0, 2020] },
    BDI: {
      other: [0.013, 0, 2017],
      christian: [0.939, 0, 2017],
      muslim: [0.034, 0, 2017],
      unaffiliated: [0.013, 0, 2017],
    },
    BEN: {
      other: [0.168, 0, 2013],
      christian: [0.485, 0, 2013],
      muslim: [0.277, 0, 2013],
      unaffiliated: [0.058, 0, 2013],
    },
    BFA: {
      other: [0.092, 0, 2019],
      christian: [0.263, 0, 2019],
      muslim: [0.638, 0, 2019],
      unaffiliated: [0.007, 0, 2019],
    },
    BGD: { other: [0.01, 0, 2022], hindu: [0.08, 0, 2022], muslim: [0.91, 0, 2022] },
    BGR: {
      other: [0.208, 0, 2021],
      christian: [0.647, 0, 2021],
      muslim: [0.098, 0, 2021],
      unaffiliated: [0.047, 0, 2021],
    },
    BHR: { other: [0.259, 0, 2020], muslim: [0.742, 0, 2020] },
    BHS: { other: [0.032, 0, 2010], christian: [0.949, 0, 2010], unaffiliated: [0.019, 0, 2010] },
    BIH: {
      other: [0.023, 0, 2013],
      christian: [0.459, 0, 2013],
      muslim: [0.507, 0, 2013],
      unaffiliated: [0.011, 0, 2013],
    },
    BLZ: { other: [0.111, 0, 2010], christian: [0.733, 0, 2010], unaffiliated: [0.155, 0, 2010] },
    BMU: {
      other: [0.101, 0, 2010],
      christian: [0.711, 0, 2010],
      muslim: [0.01, 0, 2010],
      unaffiliated: [0.178, 0, 2010],
    },
    BOL: { other: [0.07, 0, 2023], christian: [0.846, 0, 2023], unaffiliated: [0.084, 0, 2023] },
    BRA: { other: [0.0856, 0, 2022], christian: [0.837, 0, 2022], unaffiliated: [0.093, 0, 2022] },
    BRB: { other: [0.037, 0, 2010], christian: [0.756, 0, 2010], unaffiliated: [0.206, 0, 2010] },
    BRN: {
      other: [0.049, 0, 2021],
      buddhist: [0.063, 0, 2021],
      christian: [0.067, 0, 2021],
      muslim: [0.821, 0, 2021],
    },
    BTN: { other: [0.026, 0, 2005], buddhist: [0.753, 0, 2005], hindu: [0.221, 0, 2005] },
    BWA: { other: [0.058, 0, 2011], christian: [0.791, 0, 2011], unaffiliated: [0.152, 0, 2011] },
    CAF: {
      other: [0.122, 0, 2020],
      christian: [0.732, 0, 2020],
      muslim: [0.138, 0, 2020],
      unaffiliated: [0.007, 0, 2020],
    },
    CAN: {
      other: [0.029, 0, 2021],
      buddhist: [0.01, 0, 2021],
      christian: [0.533, 0, 2021],
      hindu: [0.023, 0, 2021],
      jewish: [0.009, 0, 2021],
      muslim: [0.049, 0, 2021],
      unaffiliated: [0.346, 0, 2021],
    },
    CHE: {
      other: [0.026, 0, 2020],
      christian: [0.626, 0, 2020],
      muslim: [0.054, 0, 2020],
      unaffiliated: [0.294, 0, 2020],
    },
    CHL: { christian: [0.745, 0, 2024], unaffiliated: [0.257, 0, 2024] },
    CHN: {
      other: [0.226, 0, 2021],
      buddhist: [0.182, 0, 2021],
      christian: [0.051, 0, 2021],
      hindu: [0.0005, 0, 2021],
      jewish: [0.0005, 0, 2021],
      muslim: [0.018, 0, 2021],
      unaffiliated: [0.521, 0, 2021],
    },
    CIV: {
      other: [0.041, 0, 2014],
      christian: [0.339, 0, 2014],
      muslim: [0.429, 0, 2014],
      unaffiliated: [0.191, 0, 2014],
    },
    CMR: {
      other: [0.02, 0, 2022],
      christian: [0.602, 0, 2022],
      muslim: [0.306, 0, 2022],
      unaffiliated: [0.012, 0, 2022],
    },
    COD: { other: [0.014, 0, 2014], muslim: [0.013, 0, 2014], unaffiliated: [0.013, 0, 2014] },
    COK: { other: [0.045, 0, 2021], christian: [0.799, 0, 2021], unaffiliated: [0.156, 0, 2021] },
    COM: { other: [0.014, 0, 2020], christian: [0.006, 0, 2020], muslim: [0.981, 0, 2020] },
    CPV: {
      other: [0.016, 0, 2021],
      christian: [0.817, 0, 2021],
      muslim: [0.013, 0, 2021],
      unaffiliated: [0.156, 0, 2021],
    },
    CRI: { other: [0.031, 0, 2021], christian: [0.699, 0, 2021], unaffiliated: [0.27, 0, 2021] },
    CUB: {
      other: [0.181, 0, 2020],
      buddhist: [0.005, 0, 2020],
      christian: [0.589, 0, 2020],
      hindu: [0.005, 0, 2020],
      jewish: [0.005, 0, 2020],
      muslim: [0.005, 0, 2020],
      unaffiliated: [0.232, 0, 2020],
    },
    CUW: { other: [0.044, 0, 2011], christian: [0.895, 0, 2011], unaffiliated: [0.06, 0, 2011] },
    CYM: {
      other: [0.062, 0, 2021],
      christian: [0.753, 0, 2021],
      hindu: [0.017, 0, 2021],
      unaffiliated: [0.167, 0, 2021],
    },
    CYP: {
      other: [0.025, 0, 2011],
      buddhist: [0.01, 0, 2011],
      christian: [0.94, 0, 2011],
      muslim: [0.018, 0, 2011],
      unaffiliated: [0.006, 0, 2011],
    },
    CZE: { other: [0.301, 0, 2021], christian: [0.13, 0, 2021], unaffiliated: [0.569, 0, 2021] },
    DEU: {
      other: [0.051, 0, 2022],
      christian: [0.474, 0, 2022],
      muslim: [0.037, 0, 2022],
      unaffiliated: [0.438, 0, 2022],
    },
    DJI: { other: [0.06, 0, 2026], muslim: [0.94, 0, 2026] },
    DMA: { other: [0.068, 0, 2011], christian: [0.837, 0, 2011], unaffiliated: [0.094, 0, 2011] },
    DNK: { other: [0.243, 0, 2024], christian: [0.714, 0, 2024], muslim: [0.043, 0, 2024] },
    DOM: { other: [0.012, 0, 2023], christian: [0.803, 0, 2023], unaffiliated: [0.185, 0, 2023] },
    DZA: { other: [0.005, 0, 2012], muslim: [0.99, 0, 2012] },
    ECU: { other: [0.023, 0, 2023], christian: [0.886, 0, 2023], unaffiliated: [0.082, 0, 2023] },
    EGY: { christian: [0.1, 0, 2026], muslim: [0.9, 0, 2026] },
    EST: { other: [0.159, 0, 2021], christian: [0.257, 0, 2021], unaffiliated: [0.584, 0, 2021] },
    ETH: { other: [0.014, 0, 2016], christian: [0.673, 0, 2016], muslim: [0.313, 0, 2016] },
    FIN: { other: [0.017, 0, 2022], christian: [0.677, 0, 2022], unaffiliated: [0.306, 0, 2022] },
    FJI: {
      other: [0.006, 0, 2007],
      christian: [0.645, 0, 2007],
      hindu: [0.279, 0, 2007],
      muslim: [0.063, 0, 2007],
      unaffiliated: [0.008, 0, 2007],
    },
    FLK: { other: [0.076, 0, 2016], christian: [0.571, 0, 2016], unaffiliated: [0.354, 0, 2016] },
    FRA: {
      other: [0.1, 0, 2021],
      buddhist: [0.02, 0, 2021],
      christian: [0.5, 0, 2021],
      jewish: [0.01, 0, 2021],
      muslim: [0.04, 0, 2021],
      unaffiliated: [0.33, 0, 2021],
    },
    FRO: { other: [0.098, 0, 2011], christian: [0.87, 0, 2011], unaffiliated: [0.037, 0, 2011] },
    FSM: { other: [0.02, 0, 2010], christian: [0.973, 0, 2010], unaffiliated: [0.007, 0, 2010] },
    GAB: {
      other: [0.02, 0, 2021],
      christian: [0.802, 0, 2021],
      muslim: [0.108, 0, 2021],
      unaffiliated: [0.07, 0, 2021],
    },
    GBR: {
      other: [0.092, 0, 2011],
      christian: [0.595, 0, 2011],
      hindu: [0.013, 0, 2011],
      muslim: [0.044, 0, 2011],
      unaffiliated: [0.257, 0, 2011],
    },
    GEO: {
      other: [0.024, 0, 2014],
      christian: [0.863, 0, 2014],
      muslim: [0.107, 0, 2014],
      unaffiliated: [0.005, 0, 2014],
    },
    GHA: {
      other: [0.077, 0, 2021],
      christian: [0.713, 0, 2021],
      muslim: [0.199, 0, 2021],
      unaffiliated: [0.011, 0, 2021],
    },
    GIN: {
      other: [0.002, 0, 2018],
      christian: [0.134, 0, 2018],
      muslim: [0.852, 0, 2018],
      unaffiliated: [0.012, 0, 2018],
    },
    GMB: { other: [0.001, 0, 2020], christian: [0.035, 0, 2020], muslim: [0.964, 0, 2020] },
    GNB: {
      other: [0.306, 0, 2020],
      christian: [0.189, 0, 2020],
      muslim: [0.461, 0, 2020],
      unaffiliated: [0.044, 0, 2020],
    },
    GNQ: { other: [0.05, 0, 2015], christian: [0.93, 0, 2015], muslim: [0.02, 0, 2015] },
    GRC: {
      other: [0.04, 0, 2015],
      christian: [0.855, 0, 2015],
      muslim: [0.02, 0, 2015],
      unaffiliated: [0.095, 0, 2015],
    },
    GRD: { other: [0.08, 0, 2011], christian: [0.864, 0, 2011], unaffiliated: [0.057, 0, 2011] },
    GTM: { other: [0.009, 0, 2023], christian: [0.881, 0, 2023], unaffiliated: [0.11, 0, 2023] },
    GUM: {
      other: [0.031, 0, 2020],
      buddhist: [0.011, 0, 2020],
      christian: [0.942, 0, 2020],
      unaffiliated: [0.017, 0, 2020],
    },
    GUY: {
      other: [0.014, 0, 2012],
      christian: [0.64, 0, 2012],
      hindu: [0.248, 0, 2012],
      muslim: [0.068, 0, 2012],
      unaffiliated: [0.031, 0, 2012],
    },
    HKG: {
      other: [0.545, 0, 2016],
      buddhist: [0.279, 0, 2016],
      christian: [0.12, 0, 2016],
      hindu: [0.014, 0, 2016],
      muslim: [0.042, 0, 2016],
    },
    HND: { other: [0.015, 0, 2023], christian: [0.884, 0, 2023], unaffiliated: [0.101, 0, 2023] },
    HRV: {
      other: [0.05, 0, 2021],
      christian: [0.874, 0, 2021],
      muslim: [0.013, 0, 2021],
      unaffiliated: [0.064, 0, 2021],
    },
    HTI: { other: [0.067, 0, 2018], christian: [0.84, 0, 2018], unaffiliated: [0.1, 0, 2018] },
    HUN: { other: [0.405, 0, 2022], christian: [0.433, 0, 2022], unaffiliated: [0.161, 0, 2022] },
    IDN: {
      other: [0.008, 0, 2022],
      christian: [0.106, 0, 2022],
      hindu: [0.017, 0, 2022],
      muslim: [0.874, 0, 2022],
    },
    IMN: {
      buddhist: [0.005, 0, 2021],
      christian: [0.547, 0, 2021],
      hindu: [0.004, 0, 2021],
      jewish: [0.002, 0, 2021],
      muslim: [0.005, 0, 2021],
      unaffiliated: [0.438, 0, 2021],
    },
    IND: {
      other: [0.037, 0, 2011],
      christian: [0.023, 0, 2011],
      hindu: [0.798, 0, 2011],
      muslim: [0.142, 0, 2011],
    },
    IRL: {
      other: [0.081, 0, 2022],
      christian: [0.758, 0, 2022],
      muslim: [0.016, 0, 2022],
      unaffiliated: [0.146, 0, 2022],
    },
    IRN: {
      other: [0.005, 0, 2020],
      christian: [0.007, 0, 2020],
      muslim: [0.985, 0, 2020],
      unaffiliated: [0.003, 0, 2020],
    },
    IRQ: { other: [0.025, 0, 2015], christian: [0.01, 0, 2015], muslim: [0.965, 0, 2015] },
    ISR: {
      other: [0.065, 0, 2022],
      christian: [0.019, 0, 2022],
      jewish: [0.735, 0, 2022],
      muslim: [0.181, 0, 2022],
    },
    ITA: {
      other: [0.009, 0, 2020],
      christian: [0.808, 0, 2020],
      muslim: [0.049, 0, 2020],
      unaffiliated: [0.134, 0, 2020],
    },
    JAM: { other: [0.099, 0, 2011], christian: [0.689, 0, 2011], unaffiliated: [0.213, 0, 2011] },
    JEY: {
      other: [0.003, 0, 2020],
      christian: [0.852, 0, 2020],
      hindu: [0.001, 0, 2020],
      jewish: [0.001, 0, 2020],
      muslim: [0.001, 0, 2020],
      unaffiliated: [0.142, 0, 2020],
    },
    JOR: {
      other: [0.001, 0, 2020],
      buddhist: [0.004, 0, 2020],
      christian: [0.021, 0, 2020],
      hindu: [0.001, 0, 2020],
      jewish: [0.0005, 0, 2020],
      muslim: [0.971, 0, 2020],
      unaffiliated: [0.0005, 0, 2020],
    },
    JPN: { other: [0.526, 0, 2021], buddhist: [0.464, 0, 2021], christian: [0.011, 0, 2021] },
    KEN: {
      other: [0.02, 0, 2019],
      christian: [0.855, 0, 2019],
      muslim: [0.109, 0, 2019],
      unaffiliated: [0.016, 0, 2019],
    },
    KGZ: { other: [0.03, 0, 2017], christian: [0.07, 0, 2017], muslim: [0.9, 0, 2017] },
    KHM: {
      other: [0.005, 0, 2019],
      buddhist: [0.971, 0, 2019],
      christian: [0.003, 0, 2019],
      muslim: [0.02, 0, 2019],
    },
    KIR: { other: [0.038, 0, 2020], christian: [0.962, 0, 2020] },
    KOR: { buddhist: [0.16, 0, 2021], christian: [0.23, 0, 2021], unaffiliated: [0.6, 0, 2021] },
    KWT: { other: [0.072, 0, 2013], christian: [0.182, 0, 2013], muslim: [0.746, 0, 2013] },
    LAO: {
      other: [0.021, 0, 2015],
      buddhist: [0.647, 0, 2015],
      christian: [0.017, 0, 2015],
      unaffiliated: [0.314, 0, 2015],
    },
    LBN: { other: [0.045, 0, 2020], christian: [0.324, 0, 2020], muslim: [0.678, 0, 2020] },
    LBR: {
      other: [0.006, 0, 2022],
      christian: [0.849, 0, 2022],
      muslim: [0.12, 0, 2022],
      unaffiliated: [0.026, 0, 2022],
    },
    LBY: {
      other: [0.01, 0, 2020],
      buddhist: [0.005, 0, 2020],
      christian: [0.027, 0, 2020],
      hindu: [0.005, 0, 2020],
      jewish: [0.005, 0, 2020],
      muslim: [0.966, 0, 2020],
      unaffiliated: [0.005, 0, 2020],
    },
    LCA: { other: [0.037, 0, 2010], christian: [0.904, 0, 2010], unaffiliated: [0.059, 0, 2010] },
    LIE: {
      other: [0.041, 0, 2015],
      christian: [0.832, 0, 2015],
      muslim: [0.059, 0, 2015],
      unaffiliated: [0.07, 0, 2015],
    },
    LKA: {
      other: [0.0005, 0, 2012],
      buddhist: [0.702, 0, 2012],
      christian: [0.074, 0, 2012],
      hindu: [0.126, 0, 2012],
      muslim: [0.097, 0, 2012],
    },
    LSO: { other: [0.014, 0, 2014], christian: [0.962, 0, 2014], unaffiliated: [0.023, 0, 2014] },
    LTU: { other: [0.152, 0, 2021], christian: [0.787, 0, 2021], unaffiliated: [0.061, 0, 2021] },
    LUX: {
      other: [0.004, 0, 2020],
      christian: [0.706, 0, 2020],
      muslim: [0.023, 0, 2020],
      unaffiliated: [0.267, 0, 2020],
    },
    LVA: { other: [0.236, 0, 2017], christian: [0.764, 0, 2017] },
    MAC: {
      other: [0.601, 0, 2020],
      buddhist: [0.173, 0, 2020],
      christian: [0.072, 0, 2020],
      unaffiliated: [0.154, 0, 2020],
    },
    MCO: { other: [0.1, 0, 2026], christian: [0.9, 0, 2026] },
    MDA: { other: [0.07, 0, 2014], christian: [0.927, 0, 2014], unaffiliated: [0.0025, 0, 2014] },
    MDG: {
      other: [0.023, 0, 2021],
      christian: [0.744, 0, 2021],
      muslim: [0.014, 0, 2021],
      unaffiliated: [0.219, 0, 2021],
    },
    MEX: { christian: [0.864, 0, 2020], unaffiliated: [0.106, 0, 2020] },
    MHL: { other: [0.033, 0, 2021], christian: [0.956, 0, 2021], unaffiliated: [0.011, 0, 2021] },
    MKD: { christian: [0.593, 0, 2021], muslim: [0.322, 0, 2021] },
    MLI: {
      other: [0.007, 0, 2018],
      christian: [0.028, 0, 2018],
      muslim: [0.939, 0, 2018],
      unaffiliated: [0.025, 0, 2018],
    },
    MLT: { christian: [0.9, 0, 2006] },
    MMR: {
      other: [0.01, 0, 2014],
      buddhist: [0.879, 0, 2014],
      christian: [0.062, 0, 2014],
      hindu: [0.005, 0, 2014],
      muslim: [0.043, 0, 2014],
      unaffiliated: [0.001, 0, 2014],
    },
    MNE: {
      other: [0.041, 0, 2011],
      christian: [0.755, 0, 2011],
      muslim: [0.191, 0, 2011],
      unaffiliated: [0.012, 0, 2011],
    },
    MNG: {
      other: [0.031, 0, 2020],
      buddhist: [0.518, 0, 2020],
      christian: [0.013, 0, 2020],
      muslim: [0.032, 0, 2020],
      unaffiliated: [0.406, 0, 2020],
    },
    MRT: { muslim: [1, 0, 2026] },
    MSR: {
      other: [0.065, 0, 2018],
      christian: [0.838, 0, 2018],
      hindu: [0.012, 0, 2018],
      muslim: [0.004, 0, 2018],
      unaffiliated: [0.079, 0, 2018],
    },
    MUS: {
      other: [0.007, 0, 2011],
      christian: [0.327, 0, 2011],
      hindu: [0.485, 0, 2011],
      muslim: [0.173, 0, 2011],
      unaffiliated: [0.007, 0, 2011],
    },
    MWI: {
      other: [0.067, 0, 2018],
      christian: [0.773, 0, 2018],
      muslim: [0.138, 0, 2018],
      unaffiliated: [0.021, 0, 2018],
    },
    MYS: {
      other: [0.009, 0, 2020],
      buddhist: [0.187, 0, 2020],
      christian: [0.091, 0, 2020],
      hindu: [0.061, 0, 2020],
      muslim: [0.635, 0, 2020],
      unaffiliated: [0.018, 0, 2020],
    },
    NAM: { other: [0.006, 0, 2020], christian: [0.975, 0, 2020], unaffiliated: [0.019, 0, 2020] },
    NCL: {
      other: [0.016, 0, 2020],
      christian: [0.852, 0, 2020],
      muslim: [0.028, 0, 2020],
      unaffiliated: [0.104, 0, 2020],
    },
    NER: {
      other: [0.041, 0, 2020],
      christian: [0.003, 0, 2020],
      muslim: [0.955, 0, 2020],
      unaffiliated: [0.001, 0, 2020],
    },
    NFK: { other: [0.109, 0, 2016], christian: [0.623, 0, 2016], unaffiliated: [0.267, 0, 2016] },
    NGA: { other: [0.006, 0, 2018], christian: [0.459, 0, 2018], muslim: [0.535, 0, 2018] },
    NIC: { other: [0.014, 0, 2020], christian: [0.846, 0, 2020], unaffiliated: [0.141, 0, 2020] },
    NLD: {
      other: [0.059, 0, 2019],
      christian: [0.349, 0, 2019],
      muslim: [0.05, 0, 2019],
      unaffiliated: [0.541, 0, 2019],
    },
    NOR: { other: [0.225, 0, 2021], christian: [0.744, 0, 2021], muslim: [0.031, 0, 2021] },
    NPL: {
      buddhist: [0.082, 0, 2021],
      christian: [0.018, 0, 2021],
      hindu: [0.812, 0, 2021],
      muslim: [0.051, 0, 2021],
    },
    NRU: { other: [0.045, 0, 2021], christian: [0.943, 0, 2021], unaffiliated: [0.013, 0, 2021] },
    OMN: {
      christian: [0.064, 0, 2020],
      hindu: [0.057, 0, 2020],
      muslim: [0.859, 0, 2020],
      unaffiliated: [0.02, 0, 2020],
    },
    PAK: { christian: [0.014, 0, 2020], hindu: [0.016, 0, 2020], muslim: [0.964, 0, 2020] },
    PAN: { other: [0.015, 0, 2023], christian: [0.884, 0, 2023], unaffiliated: [0.101, 0, 2023] },
    PCN: { christian: [1, 0, 2026] },
    PER: { other: [0.032, 0, 2017], christian: [0.917, 0, 2017], unaffiliated: [0.051, 0, 2017] },
    PLW: { other: [0.174, 0, 2020], christian: [0.778, 0, 2020], muslim: [0.049, 0, 2020] },
    PNG: { other: [0.045, 0, 2011], christian: [0.956, 0, 2011] },
    POL: { other: [0.209, 0, 2021], christian: [0.707, 0, 2021], unaffiliated: [0.069, 0, 2021] },
    PRI: { other: [0.02, 0, 2014], christian: [0.89, 0, 2014], unaffiliated: [0.08, 0, 2014] },
    PRT: { unaffiliated: [0.12, 0, 2021] },
    PRY: { other: [0.125, 0, 2023], christian: [0.874, 0, 2023], unaffiliated: [0.0025, 0, 2023] },
    PSE: {
      other: [0.005, 0, 2012],
      christian: [0.0175, 0, 2012],
      jewish: [0.13, 0, 2012],
      muslim: [0.825, 0, 2012],
    },
    PYF: { other: [0.1, 0, 2026], christian: [0.84, 0, 2026], unaffiliated: [0.06, 0, 2026] },
    QAT: {
      other: [0.0055, 0, 2020],
      buddhist: [0.038, 0, 2020],
      christian: [0.137, 0, 2020],
      hindu: [0.159, 0, 2020],
      jewish: [0.0005, 0, 2020],
      muslim: [0.652, 0, 2020],
      unaffiliated: [0.005, 0, 2020],
    },
    ROU: { other: [0.047, 0, 2021], christian: [0.953, 0, 2021] },
    RUS: { christian: [0.195, 0, 2006], muslim: [0.125, 0, 2006] },
    RWA: { muslim: [0.02, 0, 2022], unaffiliated: [0.03, 0, 2022] },
    SEN: { christian: [0.027, 0, 2019], muslim: [0.972, 0, 2019] },
    SGP: {
      other: [0.094, 0, 2020],
      buddhist: [0.311, 0, 2020],
      christian: [0.189, 0, 2020],
      hindu: [0.05, 0, 2020],
      muslim: [0.156, 0, 2020],
      unaffiliated: [0.2, 0, 2020],
    },
    SHN: { other: [0.125, 0, 2021], christian: [0.784, 0, 2021], unaffiliated: [0.09, 0, 2021] },
    SLB: { other: [0.041, 0, 2009], christian: [0.959, 0, 2009] },
    SLE: { christian: [0.229, 0, 2019], muslim: [0.771, 0, 2019] },
    SLV: { other: [0.002, 0, 2023], christian: [0.835, 0, 2023], unaffiliated: [0.163, 0, 2023] },
    SOM: { other: [0.001, 0, 2020], muslim: [0.999, 0, 2020] },
    SPM: { other: [0.01, 0, 2026], christian: [0.99, 0, 2026] },
    SRB: { muslim: [0.042, 0, 2022], unaffiliated: [0.011, 0, 2022] },
    SSD: {
      other: [0.334, 0, 2020],
      christian: [0.605, 0, 2020],
      muslim: [0.062, 0, 2020],
      unaffiliated: [0.005, 0, 2020],
    },
    SUR: {
      other: [0.067, 0, 2012],
      christian: [0.496, 0, 2012],
      hindu: [0.223, 0, 2012],
      muslim: [0.138, 0, 2012],
      unaffiliated: [0.075, 0, 2012],
    },
    SVK: { other: [0.095, 0, 2021], christian: [0.667, 0, 2021], unaffiliated: [0.238, 0, 2021] },
    SVN: {
      other: [0.05, 0, 2019],
      christian: [0.74, 0, 2019],
      muslim: [0.03, 0, 2019],
      unaffiliated: [0.18, 0, 2019],
    },
    SWE: { other: [0.089, 0, 2021], christian: [0.539, 0, 2021], unaffiliated: [0.372, 0, 2021] },
    SWZ: { other: [0.08, 0, 2015], christian: [0.9, 0, 2015], muslim: [0.02, 0, 2015] },
    SXM: {
      other: [0.037, 0, 2011],
      christian: [0.822, 0, 2011],
      hindu: [0.052, 0, 2011],
      muslim: [0.011, 0, 2011],
      unaffiliated: [0.079, 0, 2011],
    },
    SYC: {
      other: [0.059, 0, 2010],
      christian: [0.891, 0, 2010],
      hindu: [0.024, 0, 2010],
      muslim: [0.016, 0, 2010],
      unaffiliated: [0.009, 0, 2010],
    },
    SYR: { other: [0.03, 0, 2026], christian: [0.1, 0, 2026], muslim: [0.87, 0, 2026] },
    TCA: { other: [0.14, 0, 2006], christian: [0.86, 0, 2006] },
    TCD: {
      other: [0.01, 0, 2015],
      christian: [0.441, 0, 2015],
      muslim: [0.521, 0, 2015],
      unaffiliated: [0.028, 0, 2015],
    },
    TGO: {
      other: [0.374, 0, 2020],
      buddhist: [0.005, 0, 2020],
      christian: [0.423, 0, 2020],
      hindu: [0.005, 0, 2020],
      jewish: [0.005, 0, 2020],
      muslim: [0.14, 0, 2020],
      unaffiliated: [0.062, 0, 2020],
    },
    THA: {
      other: [0.009, 0, 2021],
      buddhist: [0.925, 0, 2021],
      christian: [0.012, 0, 2021],
      muslim: [0.054, 0, 2021],
    },
    TJK: { muslim: [0.98, 0, 2014] },
    TKM: {
      other: [0.015, 0, 2020],
      buddhist: [0.005, 0, 2020],
      christian: [0.064, 0, 2020],
      jewish: [0.005, 0, 2020],
      muslim: [0.93, 0, 2020],
    },
    TLS: { christian: [0.926, 0, 2022] },
    TON: { other: [0.022, 0, 2021], christian: [0.973, 0, 2021], unaffiliated: [0.006, 0, 2021] },
    TTO: {
      other: [0.195, 0, 2011],
      christian: [0.552, 0, 2011],
      hindu: [0.182, 0, 2011],
      muslim: [0.05, 0, 2011],
      unaffiliated: [0.022, 0, 2011],
    },
    TUN: { other: [0.005, 0, 2026], muslim: [0.99, 0, 2026] },
    TUR: { other: [0.002, 0, 2026], muslim: [0.998, 0, 2026] },
    TUV: { other: [0.054, 0, 2017], christian: [0.942, 0, 2017], unaffiliated: [0.004, 0, 2017] },
    TWN: {
      other: [0.432, 0, 2005],
      buddhist: [0.353, 0, 2005],
      christian: [0.039, 0, 2005],
      unaffiliated: [0.182, 0, 2005],
    },
    TZA: {
      other: [0.032, 0, 2020],
      buddhist: [0.005, 0, 2020],
      christian: [0.631, 0, 2020],
      hindu: [0.005, 0, 2020],
      jewish: [0.005, 0, 2020],
      muslim: [0.341, 0, 2020],
    },
    UGA: {
      other: [0.016, 0, 2014],
      christian: [0.844, 0, 2014],
      muslim: [0.137, 0, 2014],
      unaffiliated: [0.002, 0, 2014],
    },
    USA: {
      other: [0.024, 0, 2014],
      buddhist: [0.007, 0, 2014],
      christian: [0.706, 0, 2014],
      hindu: [0.007, 0, 2014],
      jewish: [0.019, 0, 2014],
      muslim: [0.009, 0, 2014],
      unaffiliated: [0.228, 0, 2014],
    },
    UZB: { other: [0.03, 0, 2026], christian: [0.09, 0, 2026], muslim: [0.88, 0, 2026] },
    VCT: { other: [0.105, 0, 2012], christian: [0.821, 0, 2012], unaffiliated: [0.075, 0, 2012] },
    VEN: { other: [0.053, 0, 2023], christian: [0.811, 0, 2023], unaffiliated: [0.137, 0, 2023] },
    VGB: {
      other: [0.086, 0, 2010],
      christian: [0.816, 0, 2010],
      hindu: [0.019, 0, 2010],
      unaffiliated: [0.079, 0, 2010],
    },
    VIR: { other: [0.015, 0, 2010], christian: [0.948, 0, 2010], unaffiliated: [0.037, 0, 2010] },
    VNM: {
      other: [0.008, 0, 2019],
      buddhist: [0.058, 0, 2019],
      christian: [0.071, 0, 2019],
      unaffiliated: [0.863, 0, 2019],
    },
    VUT: { other: [0.152, 0, 2020], christian: [0.561, 0, 2020], unaffiliated: [0.014, 0, 2020] },
    WLF: { other: [0.01, 0, 2026], christian: [0.99, 0, 2026] },
    XKX: {
      other: [0.007, 0, 2011],
      christian: [0.037, 0, 2011],
      muslim: [0.956, 0, 2011],
      unaffiliated: [0.001, 0, 2011],
    },
    YEM: { other: [0.009, 0, 2020], muslim: [0.991, 0, 2020] },
    ZMB: { other: [0.027, 0, 2010], christian: [0.955, 0, 2010], unaffiliated: [0.018, 0, 2010] },
    ZWE: { other: [0.065, 0, 2022], christian: [0.853, 0, 2022], unaffiliated: [0.083, 0, 2022] },
  }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Read as follows: a range at its middle, under N% as half of N: other under {b}%. Not named, so no figure: christian, unaffiliated, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'a', 'b'], {
      AFG: [0.9985, -0.15, 99.8, 0.3],
      DZA: [0.995, -0.5, 99.5, 1],
      TUN: [0.995, -0.5, 99.5, 1],
    }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], {
      ALB: [1, 0, '100.0'],
      BDI: [0.999, -0.1, 99.9],
      BEL: { muslim: [1, 0, '100.0'], unaffiliated: [1, 0, '100.0'] },
      BEN: [0.988, -1.2, 98.8],
      BFA: [1, 0, '100.0'],
      BGR: [1, 0, '100.0'],
      BIH: [1, 0, '100.0'],
      BMU: [1, 0, '100.0'],
      CAF: [0.999, -0.1, 99.9],
      CHE: [1, 0, '100.0'],
      CIV: [1, 0, '100.0'],
      COD: [0.999, -0.1, 99.9],
      COG: { muslim: [1, 0, '100.0'], unaffiliated: [1, 0, '100.0'] },
      CPV: [1.002, 0.2, 100.2],
      DEU: [1, 0, '100.0'],
      GAB: [1, 0, '100.0'],
      GEO: [0.999, -0.1, 99.9],
      GHA: [1, 0, '100.0'],
      GIN: [1, 0, '100.0'],
      GNB: [1, 0, '100.0'],
      HRV: [1.001, 0.1, 100.1],
      IRL: [1.001, 0.1, 100.1],
      IRN: [1, 0, '100.0'],
      ITA: [1, 0, '100.0'],
      KEN: [1, 0, '100.0'],
      LBR: [1.001, 0.1, 100.1],
      LIE: [1.002, 0.2, 100.2],
      LUX: [1, 0, '100.0'],
      MDG: [1, 0, '100.0'],
      MLI: [0.999, -0.1, 99.9],
      MNE: [0.999, -0.1, 99.9],
      MOZ: { muslim: [1.001, 0.1, 100.1], unaffiliated: [1.001, 0.1, 100.1] },
      MWI: [0.999, -0.1, 99.9],
      NCL: [1, 0, '100.0'],
      NER: [1, 0, '100.0'],
      NLD: [0.999, -0.1, 99.9],
      SVN: [1, 0, '100.0'],
      TCD: [1, 0, '100.0'],
      UGA: [0.999, -0.1, 99.9],
      XKX: [1.001, 0.1, 100.1],
    }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.0%. Read as follows: a range at its middle, under N% as half of N: Christian 89.5 (no % sign). Not named, so no figure: muslim, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off'], { AND: [1, 0] }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Read again by eye: the Factbook leaves out the sign for percent here',
    from.ciaFactbook2026,
  ).with(['value', 'off', 'year'], { AND: { christian: [0.895, 0, 2020] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], {
      ARE: [1, 0, '100.0'],
      AUS: [1, 0, '100.0'],
      MMR: [1, 0, '100.0'],
      MYS: [1.001, 0.1, 100.1],
      SGP: [1, 0, '100.0'],
    }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 97.4%. It does not name the rest, and we do not guess it. Read as follows: a range at its middle, under N% as half of N: : Catholic under 1%. Not named, so no figure: muslim, unaffiliated, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off'], { ARM: [0.974, -2.6] }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Read again from the same copy of the Factbook',
    from.ciaFactbook2026,
  ).with(['value', 'off', 'year'], {
    ARM: { other: [0.017, 0, 2022] },
    MKD: { other: [0.072, 0, 2021] },
    PRT: { other: [0.161, 0, 2021] },
    RWA: { other: [0.02, 0, 2022] },
    SRB: { other: [0.078, 0, 2022] },
    TLS: { other: [0.071, 0, 2022] },
  }),
  check(
    'source_reread',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'The Factbook ends with a list of names of which each is below 1%. The first reading gave half a percent to the first name in it. Here the list is left out, so the two are half a point apart',
    from.ciaFactbook2026,
  ).with(['value', 'off', 'year'], {
    ARM: { christian: [0.952, -0.5, 2022] },
    NPL: { other: [0.032, -13.5, 2021] },
    PRT: { christian: [0.699, -0.7, 2021] },
    RWA: { christian: [0.922, -0.5, 2022] },
    SRB: { christian: [0.85, -0.6, 2022] },
  }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 99.3%. Read as follows: a range at its middle, under N% as half of N: other under 1%; unaffiliated under 1%. Not named, so no figure: muslim, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off'], { ASM: [0.993, -0.7] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.1%. Not named, so no figure: buddhist, hindu.',
  )
    .own()
    .with(['value', 'off'], { AUT: [1.001, 0.1] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: unaffiliated, buddhist, hindu, jewish, other.',
  )
    .own()
    .with(['value', 'off', 'a'], {
      AZE: [0.999, -0.1, 99.9],
      EGY: [1, 0, '100.0'],
      SEN: [0.999, -0.1, 99.9],
      SLE: [1, 0, '100.0'],
    }),
  check(
    'total',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'The shares the Factbook names add up to {a}%. We read the groups again on this day and corrected the first reading.',
  )
    .own()
    .with(['value', 'off', 'a'], {
      BEL: [1, 0, '100.0'],
      BLR: [1, 0, '100.0'],
      COG: [1, 0, '100.0'],
      COL: [1, 0, '100.0'],
      ESP: [1.001, 0.1, 100.1],
      KAZ: [1, 0, '100.0'],
      MAR: [1, 0, '100.0'],
      MOZ: [1.001, 0.1, 100.1],
      NIU: [0.999, -0.1, 99.9],
      NZL: [1.006, 0.6, 100.6],
      PHL: [0.999, -0.1, 99.9],
      SAU: [0.985, -1.5, 98.5],
      STP: [1, 0, '100.0'],
      WSM: [1.001, 0.1, 100.1],
      ZAF: [1, 0, '100.0'],
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'No second source that may be shown here.',
  )
    .own()
    .of({ 'BEL BLR COG COL ESP ISL KAZ MAR MOZ NIU NZL PHL SAU STP WSM ZAF': 'whole' }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'saw', 'a'], {
      BEL: { other: [1, 0, 0.045, '100.0'], christian: [1, 0, 0.594, '100.0'] },
      COG: { other: [1, 0, 0.103, '100.0'], christian: [1, 0, 0.768, '100.0'] },
      MOZ: { other: [1.001, 0.1, 0.218, 100.1], christian: [1.001, 0.1, 0.457, 100.1] },
    }),
  check(
    'source_reread',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'The text of the Factbook read again, and each religion in it put into its group by hand',
    from.ciaFactbook2026,
  ).with(['value', 'off', 'year', 'saw'], {
    BEL: {
      other: [0.017, 0, 2018, 0.017],
      christian: [0.622, 0, 2018, 0.622],
      muslim: [0.068, 0, 2018, 0.068],
      unaffiliated: [0.293, 0, 2018, 0.293],
    },
    BLR: {
      other: [0.035, 0, 2011, 0.035],
      christian: [0.554, 0, 2011, 0.554],
      unaffiliated: [0.411, 0, 2011, 0.411],
    },
    COG: {
      other: [0.081, 0, 2007, 0.081],
      christian: [0.79, 0, 2007, 0.79],
      muslim: [0.016, 0, 2007, 0.016],
      unaffiliated: [0.113, 0, 2007, 0.113],
    },
    COL: {
      other: [0.023, 0, 2023, 0.023],
      christian: [0.815, 0, 2023, 0.815],
      unaffiliated: [0.162, 0, 2023, 0.162],
    },
    ESP: {
      other: [0.044, 0, 2021, 0.044],
      christian: [0.582, 0, 2021, 0.582],
      unaffiliated: [0.375, 0, 2021, 0.375],
    },
    ISL: {
      other: [0.216, 0, 2024, 0.216],
      christian: [0.669, 0, 2024, 0.669],
      unaffiliated: [0.077, 0, 2024, 0.077],
    },
    KAZ: {
      other: [0.111, 0, 2021, 0.111],
      buddhist: [0.001, 0, 2021, 0.001],
      christian: [0.172, 0, 2021, 0.172],
      muslim: [0.693, 0, 2021, 0.693],
      unaffiliated: [0.023, 0, 2021, 0.023],
    },
    MAR: { other: [0.01, 0, 2020, 0.01], muslim: [0.99, 0, 2020, 0.99] },
    MOZ: {
      other: [0.055, 0, 2017, 0.055],
      christian: [0.62, 0, 2017, 0.62],
      muslim: [0.191, 0, 2017, 0.191],
      unaffiliated: [0.135, 0, 2017, 0.135],
    },
    NIU: {
      other: [0.133, 0, 2017, 0.133],
      christian: [0.829, 0, 2017, 0.829],
      unaffiliated: [0.037, 0, 2017, 0.037],
    },
    NZL: {
      other: [0.096, 0, 2018, 0.096],
      buddhist: [0.011, 0, 2018, 0.011],
      christian: [0.373, 0, 2018, 0.373],
      hindu: [0.027, 0, 2018, 0.027],
      muslim: [0.013, 0, 2018, 0.013],
      unaffiliated: [0.486, 0, 2018, 0.486],
    },
    PHL: {
      other: [0.082, 0, 2020, 0.082],
      christian: [0.853, 0, 2020, 0.853],
      muslim: [0.064, 0, 2020, 0.064],
    },
    SAU: { muslim: [0.985, 0, 2020, 0.985] },
    STP: {
      other: [0.095, 0, 2012, 0.095],
      christian: [0.693, 0, 2012, 0.693],
      unaffiliated: [0.212, 0, 2012, 0.212],
    },
    WSM: {
      other: [0.029, 0, 2016, 0.029],
      christian: [0.97, 0, 2016, 0.97],
      unaffiliated: [0.002, 0, 2016, 0.002],
    },
    ZAF: {
      other: [0.069, 0, 2015, 0.069],
      christian: [0.86, 0, 2015, 0.86],
      muslim: [0.019, 0, 2015, 0.019],
      unaffiliated: [0.052, 0, 2015, 0.052],
    },
  }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.0%. Not named, so no figure: christian, unaffiliated, buddhist, jewish.',
  )
    .own()
    .with(['value', 'off'], { BGD: [1, 0] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: christian, unaffiliated, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], {
      BHR: [1.001, 0.1, 100.1],
      DJI: [1, 0, '100.0'],
      SOM: [1, 0, '100.0'],
      TUR: [1, 0, '100.0'],
      YEM: [1, 0, '100.0'],
    }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.0%. Not named, so no figure: muslim, unaffiliated, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'saw'], { BLR: { other: [1, 0, 0.446] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: muslim, unaffiliated, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], {
      BLR: { christian: [1, 0, '100.0'] },
      KIR: [1, 0, '100.0'],
      LVA: [1, 0, '100.0'],
      MCO: [1, 0, '100.0'],
      PNG: [1.001, 0.1, 100.1],
      ROU: [1, 0, '100.0'],
      SLB: [1, 0, '100.0'],
      SPM: [1, 0, '100.0'],
      TCA: [1, 0, '100.0'],
      WLF: [1, 0, '100.0'],
    }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: unaffiliated, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], {
      BRN: [1, 0, '100.0'],
      KAZ: { buddhist: [1, 0, '100.0'], christian: [1, 0, '100.0'], muslim: [1, 0, '100.0'] },
      KHM: [0.999, -0.1, 99.9],
      THA: [1, 0, '100.0'],
    }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.0%. Not named, so no figure: christian, muslim, unaffiliated, jewish.',
  )
    .own()
    .with(['value', 'off'], { BTN: [1, 0] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%.',
  )
    .own()
    .with(['value', 'off', 'a'], { CAN: [0.999, -0.1, 99.9], USA: [1, 0, '100.0'] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.7%. Read as follows: a range at its middle, under N% as half of N: : Buddhist under 1%. Not named, so no figure: muslim, hindu, jewish, other.',
  )
    .own()
    .with(['value', 'off'], { CHL: [1.007, 0.7] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 99.9%. Read as follows: a range at its middle, under N% as half of N: Hindu under 0.1%; Jewish under 0.1%.',
  )
    .own()
    .with(['value', 'off'], { CHN: [0.999, -0.1] }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 94.0%. It does not name the rest, and we do not guess it. Not named, so no figure: buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off'], { CMR: [0.94, -6] }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Read again by eye: the Factbook writes 93/1%, and the churches it lists add up to 93.1%',
    from.ciaFactbook2026,
  ).with(['value', 'off', 'year'], { COD: { christian: [0.959, 0, 2014] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: muslim, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'saw', 'a'], {
      COL: { other: [0.99, -1, 0.021, '99.0'], unaffiliated: [0.99, -1, 0.154, '99.0'] },
      ESP: { other: [1.001, 0.1, 0.149, 100.1], unaffiliated: [1.001, 0.1, 0.27, 100.1] },
      NIU: { other: [0.999, -0.1, 0.837, 99.9], christian: [0.999, -0.1, 0.125, 99.9] },
      STP: { other: [1, 0, 0.149, '100.0'], christian: [1, 0, 0.639, '100.0'] },
      WSM: { other: [1.001, 0.1, 0.057, 100.1], christian: [1.001, 0.1, 0.942, 100.1] },
    }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: unaffiliated, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], {
      COM: [1.001, 0.1, 100.1],
      DNK: [1, 0, '100.0'],
      ETH: [1, 0, '100.0'],
      GMB: [1, 0, '100.0'],
      GNQ: [1, 0, '100.0'],
      KGZ: [1, 0, '100.0'],
      KWT: [1, 0, '100.0'],
      NGA: [1, 0, '100.0'],
      NOR: [1, 0, '100.0'],
      PHL: { muslim: [0.999, -0.1, 99.9] },
      PLW: [1.001, 0.1, 100.1],
      SWZ: [1, 0, '100.0'],
      SYR: [1, 0, '100.0'],
      UZB: [1, 0, '100.0'],
      ZAF: { christian: [1, 0, '100.0'], muslim: [1, 0, '100.0'] },
    }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 102.2%. It counts some people in two groups or rounds generously. Read as follows: a range at its middle, under N% as half of N: Buddhist under 1%; Hindu under 1%; Jewish under 1%; Muslim under 1%; other under 1%.',
  )
    .own()
    .with(['value', 'off'], { CUB: [1.022, 2.2] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: muslim, buddhist, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], { CYM: [0.999, -0.1, 99.9], VGB: [1, 0, '100.0'] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], { CYP: [0.999, -0.1, 99.9], MNG: [1, 0, '100.0'] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: buddhist, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], {
      FJI: [1.001, 0.1, 100.1],
      GBR: [1.001, 0.1, 100.1],
      GUY: [1.001, 0.1, 100.1],
      MSR: [0.998, -0.2, 99.8],
      MUS: [0.999, -0.1, 99.9],
      SUR: [0.999, -0.1, 99.9],
      SXM: [1.001, 0.1, 100.1],
      SYC: [0.999, -0.1, 99.9],
      TTO: [1.001, 0.1, 100.1],
    }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.0%. Not named, so no figure: hindu.',
  )
    .own()
    .with(['value', 'off'], { FRA: [1, 0] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 101.0%. Read as follows: a range at its middle, under N% as half of N: Greek Orthodox 81-90%; none 4-15%. Not named, so no figure: buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off'], { GRC: [1.01, 1] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: muslim, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], {
      GUM: [1.001, 0.1, 100.1],
      LAO: [0.999, -0.1, 99.9],
      MAC: [1, 0, '100.0'],
      TWN: [1.006, 0.6, 100.6],
      VNM: [1, 0, '100.0'],
    }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: unaffiliated, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], { HKG: [1, 0, '100.0'], LKA: [0.9995, -0.05, 99.9] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: unaffiliated, buddhist, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], { IDN: [1.005, 0.5, 100.5], IND: [1, 0, '100.0'] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.1%. Not named, so no figure: other.',
  )
    .own()
    .with(['value', 'off'], { IMN: [1.001, 0.1] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.0%. Read as follows: a range at its middle, under N% as half of N: Muslim 95-98%; other 1-4%. Not named, so no figure: unaffiliated, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off'], { IRQ: [1, 0] }),
  check(
    'total',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'The shares the Factbook names add up to 96.2%. It names no more, and we don’t guess the rest. We read the groups again on this day and corrected the first reading.',
  )
    .own()
    .with(['value', 'off'], { ISL: [0.962, -3.8] }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 92.4%. It does not name the rest, and we do not guess it. Not named, so no figure: muslim, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'saw'], {
      ISL: { other: [0.924, -7.6, 0.261], christian: [0.924, -7.6, 0.586] },
    }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. It does not name the rest, and we do not guess it. Not named, so no figure: muslim, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], {
      ISL: { unaffiliated: [0.924, -7.6, 92.4] },
      VUT: [0.727, -27.3, 72.7],
    }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.0%. Not named, so no figure: unaffiliated, buddhist, hindu.',
  )
    .own()
    .with(['value', 'off'], { ISR: [1, 0] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.0%. Not named, so no figure: buddhist.',
  )
    .own()
    .with(['value', 'off'], { JEY: [1, 0] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 99.9%. Read as follows: a range at its middle, under N% as half of N: Jewish under 0.1%; folk under 0.1%; other under 0.1%; unaffiliated under 0.1%.',
  )
    .own()
    .with(['value', 'off'], { JOR: [0.999, -0.1] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.1%. Not named, so no figure: muslim, unaffiliated, hindu, jewish.',
  )
    .own()
    .with(['value', 'off'], { JPN: [1.001, 0.1] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.0%. Not named, so no figure: unaffiliated, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'saw'], { KAZ: { other: [1, 0, 0.134] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 99.0%. Not named, so no figure: muslim, hindu, jewish, other.',
  )
    .own()
    .with(['value', 'off'], { KOR: [0.99, -1] }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 104.7%. It counts some people in two groups or rounds generously. Not named, so no figure: unaffiliated, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off'], { LBN: [1.047, 4.7] }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 102.3%. It counts some people in two groups or rounds generously. Read as follows: a range at its middle, under N% as half of N: Buddhist under 1%; Hindu under 1%; Jewish under 1%; folk religion under 1%; other under 1%; unaffiliated under 1%.',
  )
    .own()
    .with(['value', 'off'], { LBY: [1.023, 2.3] }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 103.0%. It counts some people in two groups or rounds generously. Read as follows: a range at its middle, under N% as half of N: note - Jewish about 3 (no % sign). Not named, so no figure: christian, unaffiliated, buddhist, hindu.',
  )
    .own()
    .with(['value', 'off'], { MAR: [1.03, 3] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Read as follows: a range at its middle, under N% as half of N: agnostic under 0.1%. Not named, so no figure: muslim, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], { MDA: [0.9995, -0.05, 99.9], PRY: [1.0015, 0.15, 100.2] }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 97.0%. It does not name the rest, and we do not guess it. Not named, so no figure: muslim, buddhist, hindu, jewish, other.',
  )
    .own()
    .with(['value', 'off'], { MEX: [0.97, -3] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 99.2%. Read as follows: a range at its middle, under N% as half of N: : atheist under 1%. Not named, so no figure: buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off'], { MKD: [0.992, -0.8] }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 90.0%. It does not name the rest, and we do not guess it. Not named, so no figure: muslim, unaffiliated, buddhist, hindu, jewish, other.',
  )
    .own()
    .with(['value', 'off'], { MLT: [0.9, -10] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.0%. Not named, so no figure: christian, unaffiliated, buddhist, hindu, jewish, other.',
  )
    .own()
    .with(['value', 'off'], { MRT: [1, 0] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.0%. Read as follows: a range at its middle, under N% as half of N: : Prakriti under 1%. Not named, so no figure: unaffiliated, jewish.',
  )
    .own()
    .with(['value', 'off'], { NPL: [1, 0] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.6%. Not named, so no figure: muslim, jewish.',
  )
    .own()
    .with(['value', 'off', 'saw'], { NZL: { other: [1.006, 0.6, 0.109] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.6%. Not named, so no figure: muslim, jewish.',
  )
    .own()
    .with(['value', 'off'], {
      NZL: {
        buddhist: [1.006, 0.6],
        christian: [1.006, 0.6],
        hindu: [1.006, 0.6],
        unaffiliated: [1.006, 0.6],
      },
    }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.0%. Not named, so no figure: buddhist, jewish, other.',
  )
    .own()
    .with(['value', 'off'], { OMN: [1, 0] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 99.9%. Read as follows: a range at its middle, under N% as half of N: : scheduled castes under 1%. Not named, so no figure: unaffiliated, buddhist, jewish.',
  )
    .own()
    .with(['value', 'off'], { PAK: [0.999, -0.1] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.0%. Not named, so no figure: muslim, unaffiliated, buddhist, hindu, jewish, other.',
  )
    .own()
    .with(['value', 'off'], { PCN: [1, 0] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. Not named, so no figure: unaffiliated, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'saw', 'a'], {
      PHL: { other: [0.999, -0.1, 0.108, 99.9], christian: [0.999, -0.1, 0.827, 99.9] },
      ZAF: { other: [1, 0, 0.121, '100.0'] },
    }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 98.5%. Read as follows: a range at its middle, under N% as half of N: : other Christians under 1%. Not named, so no figure: muslim, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off'], { PRT: [0.985, -1.5] }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 97.7%. It does not name the rest, and we do not guess it. Read as follows: a range at its middle, under N% as half of N: Muslim 80-85%; Jewish 12-14%; Christian 1-2.5%; unspecified under 1%. Not named, so no figure: unaffiliated, buddhist, hindu.',
  )
    .own()
    .with(['value', 'off'], { PSE: [0.9775, -2.25] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 99.7%. Read as follows: a range at its middle, under N% as half of N: folk religion under 0.1%; Jewish under 0.1%; other under 1%; unaffiliated under 1%.',
  )
    .own()
    .with(['value', 'off'], { QAT: [0.997, -0.3] }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 32.0%. It does not name the rest, and we do not guess it. Read as follows: a range at its middle, under N% as half of N: Russian Orthodox 15-20%; Muslim 10-15%. Not named, so no figure: unaffiliated, buddhist, hindu, jewish, other.',
  )
    .own()
    .with(['value', 'off'], { RUS: [0.32, -68] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 99.7%. Read as follows: a range at its middle, under N% as half of N: : Jehovah Witness under 1%. Not named, so no figure: buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off'], { RWA: [0.997, -0.3] }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 87.5%. It does not name the rest, and we do not guess it. Read as follows: a range at its middle, under N% as half of N: citizens are Sunni and 10-12% Shia 85-90%. Not named, so no figure: christian, unaffiliated, buddhist, hindu, jewish, other.',
  )
    .own()
    .with(['value', 'off', 'saw'], { SAU: { muslim: [0.875, -12.5, 0.875] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 98.6%. Read as follows: a range at its middle, under N% as half of N: : other Christians under 1%. Not named, so no figure: buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off'], { SRB: [0.986, -1.4] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.6%. Read as follows: a range at its middle, under N% as half of N: other under 1%; unaffiliated under 1%. Not named, so no figure: buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off'], { SSD: [1.006, 0.6] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 101.4%. Read as follows: a range at its middle, under N% as half of N: Hindu under 1%; Buddhist under 1%; Jewish under 1%; other under 1%.',
  )
    .own()
    .with(['value', 'off'], { TGO: [1.014, 1.4] }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 98.0%. It does not name the rest, and we do not guess it. Not named, so no figure: christian, unaffiliated, buddhist, hindu, jewish, other.',
  )
    .own()
    .with(['value', 'off'], { TJK: [0.98, -2] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 101.9%. Read as follows: a range at its middle, under N% as half of N: Buddhist under 1%; folk religion under 1%; Jewish under 1%; other under 1%; unspecified under 1%. Not named, so no figure: unaffiliated, hindu.',
  )
    .own()
    .with(['value', 'off'], { TKM: [1.019, 1.9] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 100.2%. Read as follows: a range at its middle, under N% as half of N: : Islam under 1%. Not named, so no figure: unaffiliated, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off'], { TLS: [1.002, 0.2] }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to 101.9%. Read as follows: a range at its middle, under N% as half of N: Buddhist under 1%; Hindu under 1%; Jewish under 1%; other under 1%. Not named, so no figure: unaffiliated.',
  )
    .own()
    .with(['value', 'off'], { TZA: [1.019, 1.9] }),
  check(
    'source_reread',
    'differs_open',
    'researcher-2',
    '2026-12-31',
    'The Factbook has two lists for Uruguay, one after the other, and only the second has a year (2023). The first reading took that one. The other list says 42% Christian and 49% without a religion. We don’t know which is newer',
    from.ciaFactbook2026,
  ).with(['value', 'off', 'year'], {
    URY: { other: [0.3, 0, 2023], christian: [0.57, 0, 2023], unaffiliated: [0.13, 0, 2023] },
  }),
];
