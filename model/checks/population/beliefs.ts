import { check, type Check } from '../../kit/check';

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
      COL: [0.99, -1, '99.0'],
      CRI: [1, 0, '100.0'],
      CUW: [0.999, -0.1, 99.9],
      CZE: [1, 0, '100.0'],
      DMA: [0.999, -0.1, 99.9],
      DOM: [1, 0, '100.0'],
      ECU: [0.991, -0.9, 99.1],
      ESP: [1.001, 0.1, 100.1],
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
      NIU: [0.999, -0.1, 99.9],
      NRU: [1.001, 0.1, 100.1],
      PAN: [1, 0, '100.0'],
      PER: [1, 0, '100.0'],
      POL: [0.985, -1.5, 98.5],
      PRI: [0.99, -1, '99.0'],
      PYF: [1, 0, '100.0'],
      SHN: [0.999, -0.1, 99.9],
      SLV: [1, 0, '100.0'],
      STP: [1, 0, '100.0'],
      SVK: [1, 0, '100.0'],
      SWE: [1, 0, '100.0'],
      TON: [1.001, 0.1, 100.1],
      TUV: [1, 0, '100.0'],
      URY: [1, 0, '100.0'],
      VCT: [1.001, 0.1, 100.1],
      VEN: [1.001, 0.1, 100.1],
      VIR: [1, 0, '100.0'],
      WSM: [1.001, 0.1, 100.1],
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
      BEL: [1, 0, '100.0'],
      BEN: [0.988, -1.2, 98.8],
      BFA: [1, 0, '100.0'],
      BGR: [1, 0, '100.0'],
      BIH: [1, 0, '100.0'],
      BMU: [1, 0, '100.0'],
      CAF: [0.999, -0.1, 99.9],
      CHE: [1, 0, '100.0'],
      CIV: [1, 0, '100.0'],
      COD: [0.999, -0.1, 99.9],
      COG: [1, 0, '100.0'],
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
      MOZ: [1.001, 0.1, 100.1],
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
    'The shares the Factbook names add up to {a}%. Not named, so no figure: muslim, unaffiliated, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], {
      BLR: [1, 0, '100.0'],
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
      KAZ: [1, 0, '100.0'],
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
      PHL: [0.999, -0.1, 99.9],
      PLW: [1.001, 0.1, 100.1],
      SWZ: [1, 0, '100.0'],
      SYR: [1, 0, '100.0'],
      UZB: [1, 0, '100.0'],
      ZAF: [1, 0, '100.0'],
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
    'researcher-3',
    '2026-12-29',
    'The shares the Factbook names add up to {a}%. It does not name the rest, and we do not guess it. Not named, so no figure: muslim, buddhist, hindu, jewish.',
  )
    .own()
    .with(['value', 'off', 'a'], { ISL: [0.924, -7.6, 92.4], VUT: [0.727, -27.3, 72.7] }),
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
    .with(['value', 'off'], { NZL: [1.006, 0.6] }),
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
    .with(['value', 'off'], { SAU: [0.875, -12.5] }),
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
];
