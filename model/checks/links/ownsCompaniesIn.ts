import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const ownsCompaniesIn: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to {a} billion dollars, all that partners report.',
  )
    .own()
    .with(['a'], {
      AFG: { other: [1.4] },
      AGO: { other: [12.2] },
      AIA: { other: [2] },
      AND: { other: [3.7] },
      ARE: { other: [316.1] },
      ASM: { other: [3.8] },
      ATG: { other: [0.2] },
      BDI: { other: [0] },
      BEN: { other: [0.1] },
      BHR: { other: [15.6] },
      BHS: { other: [105.4] },
      BLZ: { other: [1.6] },
      BMU: { other: [707.9] },
      BRB: { other: [65.3] },
      BRN: { other: [4.2] },
      CAF: { other: [0] },
      CMR: { other: [0.3] },
      COK: { other: [22.8] },
      COL: { other: [34.1] },
      COM: { other: [0.1] },
      CPV: { other: [0.2] },
      CUB: { other: [2.5] },
      CUW: { other: [36.8] },
      CYM: { other: ['1,362.4'] },
      DJI: { other: [0.1] },
      DMA: { other: [0.4] },
      DOM: { other: [2.4] },
      ECU: { other: [1.6] },
      EGY: { other: [8.3] },
      ERI: { other: [0] },
      ETH: { other: [0.2] },
      FJI: { other: [0.2] },
      FLK: { other: [0] },
      FRO: { other: [2.5] },
      GAB: { other: [0.8] },
      GEO: { other: [0.2] },
      GGY: { other: [108.8] },
      GHA: { other: [0.5] },
      GIN: { other: [0.9] },
      GMB: { other: [0] },
      GRD: { other: [0.2] },
      GRL: { other: [0.4] },
      GUM: { other: [0] },
      GUY: { other: [1.4] },
      HTI: { other: [0.1] },
      IMN: { other: [49.8] },
      IRN: { other: [4.9] },
      IRQ: { other: [0.1] },
      JAM: { other: [1.4] },
      JEY: { other: [359] },
      JOR: { other: [8.8] },
      KEN: { other: [7.3] },
      KHM: { other: [1.3] },
      KIR: { other: [0] },
      KNA: { other: [0.7] },
      LAO: { other: [0.2] },
      LBR: { other: [16.5] },
      LBY: { other: [5.3] },
      LCA: { other: [3.5] },
      LIE: { other: [121.5] },
      LSO: { other: [0.1] },
      MCO: { other: [8.9] },
      MDA: { other: [0.5] },
      MDG: { other: [1.2] },
      MDV: { other: [0.2] },
      MHL: { other: [14.2] },
      MMR: { other: [0.7] },
      MNE: { other: [0.2] },
      MNG: { other: [0.2] },
      MOZ: { other: [1.2] },
      MRT: { other: [0] },
      MSR: { other: [0.2] },
      MWI: { other: [1.5] },
      NAM: { other: [1.5] },
      NCL: { other: [0.1] },
      NER: { other: [0.6] },
      NFK: { other: [0] },
      NIC: { other: [1.7] },
      NIU: { other: [0] },
      NPL: { other: [0.4] },
      NRU: { other: [0] },
      OMN: { other: [7.5] },
      PAN: { other: [59.6] },
      PCN: { other: [0] },
      PER: { other: [4.5] },
      PLW: { other: [0] },
      PNG: { other: [0.3] },
      PRI: { other: [2.2] },
      PRK: { other: [0] },
      PYF: { other: [0.1] },
      QAT: { other: [49.4] },
      ROU: { other: [2.1] },
      RUS: { other: [185.3] },
      RWA: { other: [1] },
      SAU: { other: [112.1] },
      SDN: { other: [0.3] },
      SGP: { other: ['1,182'] },
      SGS: { other: [0] },
      SHN: { other: [0.1] },
      SLB: { other: [0] },
      SLE: { other: [0.1] },
      SMR: { other: [0.8] },
      SOM: { other: [0] },
      SPM: { other: [0] },
      SSD: { other: [0] },
      STP: { other: [0] },
      SUR: { other: [0.6] },
      SXM: { other: [0.1] },
      SYC: { other: [8.6] },
      SYR: { other: [12.1] },
      TCA: { other: [0.3] },
      TCD: { other: [0] },
      TGO: { other: [2.5] },
      TJK: { other: [0.8] },
      TKM: { other: [0] },
      TON: { other: [0] },
      TUN: { other: [1.9] },
      TUV: { other: [0] },
      TWN: { other: [174.5] },
      UGA: { other: [0.3] },
      UKR: { other: [17.6] },
      URY: { other: [32.2] },
      UZB: { other: [0.1] },
      VAT: { other: [0] },
      VCT: { other: [2.8] },
      VEN: { other: [11.1] },
      VGB: { other: ['1,621.8'] },
      VIR: { other: [1.9] },
      VNM: { other: [4.2] },
      VUT: { other: [0.4] },
      WLF: { other: [0] },
      WSM: { other: [47.4] },
      YEM: { other: [4.4] },
      ZWE: { other: [1.6] },
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Only the partner reports this pair.',
  )
    .own()
    .of({
      AFG: 'ITA NLD SAU TUR',
      AGO: 'HUN MUS NLD PRT',
      AIA: 'AZE BRA CHN GBR IDN LTU LUX NLD SGP THA TUR USA',
      AND: 'AZE BEL BGR BRA CZE ESP FRA GBR ITA LUX LVA MAR MEX NLD NOR POL PRT THA TUR',
      ARE: 'AUS AUT AZE BHR BLR CAN CHN CIV CYP DEU DNK DZA ESP FRA GBR GEO GHA GRC HRV HUN IND IRL KAZ KWT LUX MAR MLT MOZ MUS NGA NLD PAK PRT ROU SAU SGP SRB SWE SYC TUR USA ZMB',
      ASM: 'BEL CHN DEU IDN IND NLD SGP ZMB',
      ATG: 'BGR CAN CHN CYP IND ITA MUS NLD SGP TUR',
      BDI: 'BEL MUS UGA',
      BEN: 'CIV FRA NLD',
      BHR: 'AZE BEL DZA ESP FRA GBR GRC IND KWT LBN LUX MAR MUS NLD PAK SAU SGP TUR ZAF',
      BHS: 'ARG AZE BGR BOL BRA CAN CHN CRI CYP DNK DOM DZA ESP FRA GBR GTM HND HRV HUN IND LUX MEX MKD MUS NGA NLD PAK PAN PRT PRY SAU SGP SLV THA TZA URY USA VEN ZAF',
      BLZ: 'AZE BGR BHR BRA CAN CHN CZE ESP EST GBR GEO GTM HND HRV HUN LVA MDA MEX MUS NLD PAK ROU SAU SGP SRB THA UKR USA',
      BMU: 'ARG AUS AUT BFA BGD BHR BOL BRA CAN CHL CHN CIV CRI CYP DEU DNK DOM ESP FRA GBR GRC GTM HKG HND HUN IDN IND IRL ITA KAZ KOR KWT LSO LUX MAC MEX MLT MNG MUS MYS NGA NLD NOR NPL PAK PHL POL PRY ROU SAU SGP SLV SWE THA TZA UGA URY USA ZAF',
      BRB: 'ARG BGR BHR BRA CAN CHN CIV CRI DOM ESP EST GBR GRC HND IDN IND IRL ITA KWT LUX MEX MUS NLD NOR PAN SAU SGP THA TTO TZA USA VEN',
      BRN: 'CHN IDN IND ITA KHM NLD PAK SGP THA USA',
      CAF: 'FRA',
      CMR: 'CIV FRA MUS',
      COD: 'BEL UGA ZAF',
      COK: 'HKG SGP',
      COL: 'BRA CHL CRI ESP GTM HND LUX MEX PAN SLV USA',
      COM: 'AZE CIV LKA ZAF',
      CPV: 'ESP ITA NLD PRT',
      CUB: 'CHN NZL VEN',
      CUW: 'ABW BRA CRI DEU DOM ESP EST FIN FRA GBR GEO GTM HRV HUN ITA KAZ LTU LUX MAC MEX MLT MUS NLD PRT PRY SGP SLV SVK TUR USA VEN',
      CYM: 'ABW ARG AUS AUT AZE BFA BGD BHR BIH BOL BRA CAN CHL CHN CIV CRI CYP CZE DEU DNK DOM ESP EST FIN FRA GBR GEO GHA GTM HKG HND HRV HUN IDN IND IRL ISL ISR ITA JPN KAZ KHM KOR KWT LKA LUX MAC MAR MEX MKD MLT MNG MUS MYS NGA NLD NOR PAK PHL POL PRY SAU SGP SLV SRB SWE THA TTO TUR TZA URY USA VEN ZMB',
      DJI: 'BEL EST KOR MUS',
      DMA: 'BGR BLR CHN CYP CZE DOM ESP EST GBR ITA KOR LVA MEX NLD SAU SGP THA TJK',
      DOM: 'LUX NLD PAN USA',
      ECU: 'ESP GTM NLD PAN USA',
      EGY: 'DZA FRA MUS NLD SAU',
      ERI: 'EST SAU',
      FJI: 'GBR KIR SGP',
      FLK: 'ESP EST GBR USA',
      FRO: 'DNK ISL LTU MOZ NLD',
      GAB: 'CIV FRA MAR ZAF',
      GEO: 'ARM AZE BLR CAN CYP EST KAZ KOR NLD POL',
      GGY: 'AUS BHR BWA CHN CYP DEU EST FRA GBR IRL ISR LUX MUS NLD NOR PRT SGP TZA ZAF',
      GHA: 'NGA',
      GIN: 'NLD USA',
      'GMB RWA': 'MUS',
      GRD: 'CYP CZE IND LVA SGP SRB USA',
      GRL: 'DNK ISL',
      GUM: 'NLD ZMB',
      GUY: 'LUX NLD USA',
      'HTI PLW': 'DOM',
      IMN: 'BGR BHR BRA CAN CHN CYP DEU EST FRA GBR GHA HUN IND IRL ITA KAZ LKA LUX MLT MUS NGA NLD NOR NPL PRT PRY SAU SGP SVN THA TUR UKR ZAF ZMB',
      IRN: 'AZE CYP DEU',
      IRQ: 'NLD',
      JAM: 'CRI DOM ESP GBR GTM MEX MUS NLD PAN SLV USA',
      JEY: 'AUS BHR BRA CYP DEU ESP EST FRA GBR HUN IRL LUX MLT MUS NLD NOR PAK PRT SAU SGP SWE TUR',
      JOR: 'BHR CHN CYP DZA GBR MAR NLD SAU USA',
      KEN: 'MUS RWA TZA UGA ZAF',
      KHM: 'CHN SGP THA',
      KIR: 'CHN MUS',
      KNA: 'AZE BGR BHR BRA CHN CYP DOM EST GBR GEO IND KAZ LUX MEX MKD MUS NLD NPL POL PRT SAU SGP SVN THA UKR USA',
      LAO: 'NLD SGP THA',
      LBR: 'BGR CAN CHN CYP FRA GBR GHA GRC HKG IND MEX MUS NGA NLD NOR PAK ROU SGP THA TUR USA ZAF',
      LBY: 'BHR CHN ESP FRA ITA LBN MLI RWA TUR ZAF',
      LCA: 'ABW AZE DOM GBR GEO IND LUX MEX MLT NLD SGP TTO USA',
      LIE: 'AUT AZE BEL BGR CAN CHN CYP CZE DEU DNK ESP EST FRA GBR GEO GRC HRV HUN IND ISL ISR ITA KAZ KOR LTU LUX LVA MDA MEX MKD MLT MUS NLD NOR PHL POL PRT ROU SAU SGP SRB SVK SVN SWE THA TUR UKR USA ZAF',
      LSO: 'MUS NLD USA ZAF',
      MCO: 'AUT AZE CAN CYP DNK HRV IND ITA KAZ MAR MOZ MUS SRB THA UKR ZAF',
      MDA: 'CYP CZE ITA NLD POL ROU',
      MDG: 'BEL CHL MUS NLD SAU ZAF',
      MDV: 'LKA MUS NLD SGP ZAF',
      MHL: 'ALB AZE BGD BGR BHR BRA CHN CYP CZE DNK ESP EST GBR GEO GRC HUN IDN IND IRL KHM KOR MAC MEX MUS NGA NLD NOR POL PRY SAU SGP SRB THA TUR UKR USA',
      MMR: 'SGP THA',
      MNE: 'ALB AUT AZE BGR BIH CYP CZE DEU EST GBR GRC HRV LUX NLD SRB SVN',
      MNG: 'CAN HUN KOR POL',
      MOZ: 'FRA ITA MUS NLD PRT ZAF',
      MRT: 'FRA GHA GIN GNB MLI MUS NLD',
      MSR: 'MUS NLD',
      MWI: 'MUS ZAF',
      NAM: 'BWA ESP ITA MUS NLD ZAF',
      NCL: 'THA',
      NER: 'FRA HUN',
      NFK: 'EST NLD THA',
      NIC: 'CRI GTM HND MEX NLD PAN USA',
      NIU: 'CHN GRC MDA',
      NPL: 'NLD SGP',
      NRU: 'AZE CHN GRC NLD',
      OMN: 'BHR DZA IND KAZ KOR KWT MUS NLD SAU SGP',
      PAN: 'ARG AZE BGR BOL BRA CAN CHL CHN CIV CRI DOM ESP FRA GBR GRC GTM HKG HND HUN IDN LUX MEX MLT MUS NGA NLD NOR PHL PRT PRY RWA SAU SGP SLV TUR URY USA VEN',
      PCN: 'BGR CYP HRV THA USA',
      PER: 'ARG BOL CHL ESP GTM LUX NLD NOR PAN URY',
      PNG: 'SLB',
      PRI: 'BRA MEX',
      PRK: 'BGR CHN CYP ESP FRA GBR IND KHM KOR MNE',
      PRY: 'ARG BOL BRA URY',
      PYF: 'BEL ESP HRV THA',
      QAT: 'ARG AUS BHR BRA CAN CHN DZA ESP FRA GIN IDN KAZ KWT LUX MAR MEX NLD POL SAU SGP TUR USA',
      ROU: 'AUT BGR CYP CZE FRA LUX MDA NLD PRT SRB',
      RUS: 'AUT AZE BLR CHE CYP ESP KAZ LUX NLD SRB TUR USA VEN',
      SAU: 'BHR CAN CHN DEU IRL KOR MAR NLD SGP USA',
      SDN: 'BHR CIV SAU',
      SEN: 'BEL BFA CIV FRA GIN GNB MLI MUS NER PRT',
      SGP: 'ARG AUS BEL BGD BRA CAN CHN CIV CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HKG HUN IDN IND IRL ISR ITA JPN KAZ KHM KOR LKA LUX MEX MLT MNG MUS MYS NGA NLD NOR NZL PAK PHL PRT SAU THA TUR URY USA',
      SGS: 'FRA THA',
      SHN: 'ITA SRB USA',
      SLB: 'CZE NLD SGP',
      SLE: 'GRC MLI MUS NGA',
      SMR: 'BEL BRA CHN CZE HRV ITA LUX POL',
      SPM: 'GEO',
      SSD: 'NOR UGA',
      'STP TLS': 'PRT',
      SUR: 'MEX NLD',
      SXM: 'ABW DOM MUS NLD',
      SYC: 'ALB AUT BEL BGD BGR BHR BRA BWA CAN CHN CIV CYP CZE ESP EST FRA GBR GEO HUN IDN IND KAZ KHM KOR LKA LTU LUX LVA MNE MUS NLD POL PRT RWA SAU SGP SRB SVK THA UGA UKR USA ZAF ZMB',
      SYR: 'BGR CYP GBR LBN SAU',
      TCA: 'BGR BHR BRA CHN DOM FRA GBR GTM ITA MUS NLD POL SAU THA',
      TGO: 'CIV FRA GHA GIN GNB MLI MUS NER NGA RWA TZA ZMB',
      TJK: 'FRA IND',
      TON: 'CHN',
      TUN: 'DZA FRA MAR PRT SAU',
      TWN: 'AUS CAN CHN DEU HKG HUN IDN IND ISR JPN KHM KOR MYS NLD PAN PHL THA USA',
      UGA: 'LUX MUS',
      UKR: 'BGR CYP EST HUN LTU LVA',
      URY: 'ARG BRA CHL ESP ISR ITA LUX MEX NLD PRY SAU SGP USA VEN',
      UZB: 'CYP FRA NLD',
      VAT: 'BEL DOM GRC ITA LTU MNE SRB THA',
      VCT: 'ARM AZE BGR BRA CHN CZE DEU EST GBR KAZ LUX MLT MUS NLD SGP UKR USA',
      VEN: 'BOL CRI DOM ESP MEX NLD PAN USA',
      VGB: 'AUS BRA CAN CHN CYP DEU GBR HKG IDN KAZ KOR LUX MAC MUS MYS NGA NLD SGP THA ZMB',
      VIR: 'ABW BHR BOL CHN CRI CYP DOM HRV IDN IND KHM LBN LUX MEX MNG MUS NLD PAN SAU SGP THA TZA VEN',
      VNM: 'KHM NLD SGP',
      VUT: 'CHN GBR KOR MUS NOR SGP SLB THA USA',
      WLF: 'BGR EST',
      WSM: 'BGD CHN GBR IDN IND KHM KOR LSO MAC MEX MUS SGP THA USA',
      YEM: 'BHR CHN CYP KOR MAR NLD SAU',
      ZWE: 'MUS NLD ZAF',
    }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 2.2 billion dollars, the total that ALB reports.',
  )
    .own()
    .of({ ALB: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in ALB. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ALB: { AUT: [-31960000, -172.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in ALB. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ALB: { DEU: [34080000, -52.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in ALB. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ALB: { GBR: [5382000, -95.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GRC reports about owners in ALB. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ALB: { GRC: [80250000, -46.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in ALB. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ALB: { ITA: [108700000, -79, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MKD reports about owners in ALB. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ALB: { MKD: [104500000, 38.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in ALB. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ALB: { USA: [0, -100, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 54.9 billion dollars, the total that ARG reports.',
  )
    .own()
    .of({ ARG: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in ARG. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ARG: { BRA: [-1471000000, -135, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in ARG. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ARG: { ESP: [808400000, -29.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in ARG. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ARG: { MEX: [626000000, -74.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in ARG. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ARG: { NLD: [1973000000, 54.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What URY reports about owners in ARG. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ARG: { URY: [5124000000, -75.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in ARG. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ARG: { USA: [1076000000, -88, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 0.6 billion dollars, the total that ARM reports.',
  )
    .own()
    .of({ ARM: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BGR reports about owners in ARM. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ARM: { BGR: [41780000, 15.3, 2025] } }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'The partner does not report this pair for the same year.',
  )
    .own()
    .of({
      'ARM MKD SVN': 'CHE RUS',
      AUS: 'HKG NZL PNG TLS',
      AUT: 'ARE AUS HKG LBY LIE LUX MYS RUS',
      AZE: 'ARE CHE FRA HKG ISR JPN MNE NOR RUS SGP UZB',
      BEL: 'ARE CYP HKG ISR MYS NOR',
      BFA: 'BEN TGO',
      BGR: 'ARE DEU MHL MLT RUS',
      BIH: 'DEU',
      BLR: 'RUS',
      BRA: 'BHS CHE CYM VGB',
      BWA: 'CAN KEN MDG NAM TZA ZWE',
      CAN: 'BHS BMU BRB COL CYM ECU JEY NZL PER SEN VGB VNM',
      CHE: 'ARE COL EGY NOR PER RUS SAU TWN VNM',
      CHL: 'BHS COL CYM ECU LUX PER VGB',
      CHN: 'CYM VGB',
      CIV: 'BEN BFA CMR LBR SEN TGO',
      CRI: 'CHE COL NIC PER',
      CYP: 'ARE AUS BEL BHS BMU CYM GGY HKG IMN IRL JEY MHL OMN RUS SAU VGB',
      CZE: 'AUS CHE LIE ROU VGB VNM',
      DEU: 'CYM NOR RUS',
      DNK: 'ARE CHL HKG JPN LUX NOR PER ROU RUS SAU TWN VGB VNM',
      DZA: 'CHE',
      ESP: 'COL ECU HKG MLT NOR PER',
      EST: 'CHE MLT NOR RUS SWE',
      FIN: 'CHE HKG IRL LUX NOR RUS SAU URY',
      FRA: 'AGO ARE BMU RUS SEN',
      GBR: 'ARE BMU CYM GGY IMN JEY NOR SAU TWN',
      GRC: 'BMU',
      GTM: 'BHS BRB NIC PRI',
      HKG: 'BMU CHE CYM PER VGB VNM',
      HND: 'NIC',
      HRV: 'CHE CYM FRA LBR MHL MLT ROU',
      HUN: 'ARE CYM DNK LUX MLT NOR RUS SGP TWN UZB',
      IDN: 'CYM HKG MYS VGB',
      IND: 'ARE CHE',
      IRL: 'ARE BHS HKG IMN ISR JPN',
      ISL: 'CYM FRO NOR NZL SWE',
      ISR: 'GGY JEY JPN NOR',
      ITA: 'ARE COG EGY HKG MYS RUS SAU',
      JPN: 'CYM RUS TWN VNM',
      KAZ: 'ARE BMU DEU LIE LUX RUS UZB',
      KOR: 'ARE BEL CYM GGY IRL JEY LUX MHL MMR PER RUS SAU TWN VNM',
      KWT: 'ARE CYM EGY GBR IRQ JOR MYS OMN QAT SAU SDN TUN',
      LBN: 'ARE AUS CHE IRQ OMN QAT SAU',
      LKA: 'HKG MYS',
      LTU: 'LUX NOR SWE',
      LUX: 'AGO ARE BMU CYM ECU GNQ HKG JAM JEY JOR NOR VGB VIR',
      LVA: 'DEU RUS',
      MAC: 'HKG VGB VNM',
      MAR: 'ARE CHE CMR COG EGY GAB SEN TUN',
      MEX: 'COL ECU GBR PER',
      MLI: 'HKG PRI',
      MLT: 'ARE BHS BMU BRB CHE CUW CYM HKG JPN MHL NOR NZL VCT VGB',
      MUS: 'AGO ARE BDI BEN BFA BHS BLZ BMU BRA CHE CMR COG COL COM CYM DJI DNK EGY ETH GAB GGY GMB HKG IMN JEY JPN KEN KIR LBR LIE LSO LUX MAC MDG MDV MHL MLT MRT MWI MYS OMN QAT RUS SAU SEN SLE SWE SXM TGO TUN TWN TZA URY VGB VNM ZWE',
      MYS: 'ARE CYM HKG TWN VGB VNM',
      NGA: 'BMU CMR COD GBR SEN TZA VGB',
      NLD: 'AGO ARE BHS BMU COD COL CUW CYM ECU EGY IRQ JEY JOR KEN LBY MLT MRT NOR OMN PER QAT RUS SAU TWN VGB VNM',
      NOR: 'AGO BMU GGY IRQ JPN MLT',
      PAK: 'ARE JEY',
      PHL: 'CYM HKG VGB',
      POL: 'CHL DEU LUX MLT NOR',
      PRT: 'AGO AUS CHL LUX MLT NOR PER SWE VGB',
      SRB: 'CHE ROU RUS',
      SVK: 'ISR',
      SWE: 'CYP HKG LUX MLT MYS NOR PER ROU RUS',
      THA: 'ARE CHE CYM FRA LAO LUX MMR RUS TWN VGB VNM',
      TTO: 'BRB GUY LCA',
      TUR: 'CHE JEY RUS',
      USA: 'BHS BMU CYM',
      ZAF: 'ARE CHE COD CYM EGY GGY IMN IRN JEY KEN LSO PER SWZ TZA VGB ZWE',
      ZMB: 'CAN HKG',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What GEO reports about owners in ARM. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ARM: { GEO: [193200000, -2.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What LVA reports about owners in ARM. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ARM: { LVA: [71680000, 27.3, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 814.9 billion dollars, the total that AUS reports.',
  )
    .own()
    .of({ AUS: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in AUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUS: { BEL: [708500000, -73.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in AUS. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUS: { BRA: [2771000000, 14.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in AUS. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUS: { CAN: [26580000000, -5.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in AUS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUS: { DEU: [4263000000, -45.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in AUS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUS: { FRA: [1883000000, -33.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in AUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUS: { GBR: [22420000000, -80.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in AUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUS: { LUX: [24000000000, 479.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MYS reports about owners in AUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUS: { MYS: [1419000000, -55, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in AUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUS: { NLD: [-16450000, -100.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in AUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUS: { SGP: [25880000000, 134.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in AUS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUS: { USA: [109400000000, -33.9, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 347.6 billion dollars, the total that AUT reports.',
  )
    .own()
    .of({ AUT: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ALB reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { ALB: [1000000000, 49.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { BEL: [3919000000, -15.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BGR reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { BGR: [6403000000, 40.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BIH reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { BIH: [1879000000, 39.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BLR reports about owners in AUT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { BLR: [327000000, -53.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in AUT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { BRA: [-586900000, -121.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in AUT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { CAN: [1488000000, -68.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { CHE: [16890000000, -7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHL reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { CHL: [850700000, -28.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { CHN: [5132000000, 50.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { CYP: [1678000000, 31, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { CZE: [27060000000, 31.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { DEU: [45260000000, -13.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DNK reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { DNK: [742800000, -12.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { ESP: [3470000000, -5.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FIN reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { FIN: [1782000000, 28, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { FRA: [3400000000, -26.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { GBR: [6229000000, -32.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What HRV reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { HRV: [11480000000, 63.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { HUN: [18260000000, 18.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { IND: [1032000000, 1.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { ITA: [7520000000, -17.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What KOR reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { KOR: [1473000000, 4.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { MEX: [1592000000, -49.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MKD reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { MKD: [1662000000, 1.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in AUT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { NLD: [29560000000, 153.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { POL: [15350000000, 26.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { ROU: [23200000000, 18.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { SGP: [1824000000, 17.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SRB reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { SRB: [6242000000, 30.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SVK reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { SVK: [10300000000, 9.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SVN reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { SVN: [5898000000, 13.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { SWE: [4053000000, 32.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What THA reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { THA: [604800000, -21.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { TUR: [3148000000, -6.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What UKR reports about owners in AUT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { UKR: [2167000000, 152.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in AUT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { USA: [19660000000, -23, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in AUT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AUT: { ZAF: [1181000000, 75.1, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 33.5 billion dollars, the total that AZE reports.',
  )
    .own()
    .of({ AZE: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in AZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AZE: { AUS: [0, -100, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in AZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AZE: { AUT: [0, -100, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in AZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AZE: { CHN: [2445000, -98.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in AZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AZE: { DEU: [47000000, -89.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in AZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AZE: { ESP: [0, -100, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in AZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AZE: { GBR: [1346000, -99.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GEO reports about owners in AZE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AZE: { GEO: [5268000000, 63.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in AZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AZE: { ITA: [0, -100, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What KAZ reports about owners in AZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AZE: { KAZ: [27140000, -87.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What KGZ reports about owners in AZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AZE: { KGZ: [33430000, -64.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LVA reports about owners in AZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AZE: { LVA: [18800000, -87.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in AZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AZE: { NLD: [378400000, 129.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in AZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AZE: { ROU: [14720000, -81.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in AZE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AZE: { TUR: [9984000000, -35.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in AZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { AZE: { USA: [-1000000, -100, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 736.4 billion dollars, the total that BEL reports.',
  )
    .own()
    .of({ BEL: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in BEL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { AUS: [2221000000, 3.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in BEL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { AUT: [2199000000, 17.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in BEL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { BRA: [10560000000, 48, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in BEL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { CAN: [3365000000, -3.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in BEL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { CHE: [41080000000, 191.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in BEL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { CHN: [6608000000, 8.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in BEL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { CZE: [11550000000, 67.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in BEL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { DEU: [13550000000, -40.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DNK reports about owners in BEL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { DNK: [3658000000, 81.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in BEL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { ESP: [29400000000, 25, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FIN reports about owners in BEL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { FIN: [1862000000, -53.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in BEL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { FRA: [86850000000, 6.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in BEL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { GBR: [92580000000, 7.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GRC reports about owners in BEL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { GRC: [3907000000, -59.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in BEL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { HUN: [-27600000000, -1245.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in BEL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { IND: [4334000000, 9.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in BEL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { IRL: [-10300000000, -242.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in BEL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { ITA: [11270000000, -52.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What JPN reports about owners in BEL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { JPN: [818100000, -54.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in BEL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { LUX: [131900000000, 11.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MAR reports about owners in BEL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { MAR: [865600000, -16.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in BEL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { MEX: [2589000000, 66.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in BEL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { NLD: [192500000000, 2.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in BEL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { POL: [15200000000, 28.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What PRT reports about owners in BEL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { PRT: [4842000000, 14.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in BEL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { ROU: [4813000000, -5.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in BEL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { SGP: [3310000000, -31.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SVK reports about owners in BEL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { SVK: [4490000000, 94.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in BEL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { SWE: [19540000, -99, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What THA reports about owners in BEL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { THA: [636200000, -40, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in BEL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { TUR: [4068000000, 27.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in BEL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { USA: [72330000000, 74, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in BEL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BEL: { ZAF: [11980000000, 1432.8, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 0.2 billion dollars, the total that BFA reports.',
  )
    .own()
    .of({ BFA: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CIV reports about owners in BFA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BFA: { CIV: [256700000, 224.5, 2024] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 0.3 billion dollars, the total that BGD reports.',
  )
    .own()
    .of({ BGD: 'other' }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 6.3 billion dollars, the total that BGR reports.',
  )
    .own()
    .of({ BGR: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in BGR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BGR: { ESP: [71680000, -63.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in BGR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BGR: { FRA: [159800000, -20.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GRC reports about owners in BGR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BGR: { GRC: [971800000, 31, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in BGR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BGR: { ITA: [137700000, -36, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MDA reports about owners in BGR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BGR: { MDA: [340600000, 0.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MKD reports about owners in BGR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BGR: { MKD: [404600000, 85.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in BGR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BGR: { NLD: [822500000, 189.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in BGR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BGR: { ROU: [1044000000, 65.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SRB reports about owners in BGR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BGR: { SRB: [363000000, 32, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in BGR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BGR: { USA: [105000000, -60.8, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 1.2 billion dollars, the total that BIH reports.',
  )
    .own()
    .of({ BIH: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What HRV reports about owners in BIH. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BIH: { HRV: [1632000000, 332.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MNE reports about owners in BIH. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BIH: { MNE: [245700000, 14, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SRB reports about owners in BIH. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BIH: { SRB: [755500000, 210.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SVN reports about owners in BIH. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BIH: { SVN: [207100000, 260.3, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 2.7 billion dollars, the total that BLR reports.',
  )
    .own()
    .of({ BLR: 'other' }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 0.6 billion dollars, the total that BOL reports.',
  )
    .own()
    .of({ BOL: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in BOL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BOL: { BRA: [235300000, -2.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What PRY reports about owners in BOL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BOL: { PRY: [216600000, 53.7, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 345.7 billion dollars, the total that BRA reports.',
  )
    .own()
    .of({ BRA: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ARG reports about owners in BRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BRA: { ARG: [11720000000, 82.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in BRA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BRA: { AUT: [3749000000, -210.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHL reports about owners in BRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BRA: { CHL: [5400000000, -30.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in BRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BRA: { ESP: [2963000000, -6.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in BRA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BRA: { GBR: [567800000, -94, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in BRA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BRA: { IRL: [-868000000, -123.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in BRA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BRA: { LUX: [8013000000, -63.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in BRA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BRA: { NLD: [-18990000000, -608.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PAN reports about owners in BRA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BRA: { PAN: [2371000000, -75.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What PRT reports about owners in BRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BRA: { PRT: [5176000000, 3.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What URY reports about owners in BRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BRA: { URY: [4204000000, -32.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in BRA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BRA: { USA: [5492000000, -79.2, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 2.2 billion dollars, the total that BWA reports.',
  )
    .own()
    .of({ BWA: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in BWA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BWA: { GBR: [49790000, -93.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What HRV reports about owners in BWA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BWA: { HRV: [750400, -96.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in BWA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BWA: { IND: [11390000, -44.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in BWA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BWA: { LUX: [0, -100, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MOZ reports about owners in BWA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BWA: { MOZ: [126600, -99.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MUS reports about owners in BWA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BWA: { MUS: [239900000, 71.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in BWA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BWA: { USA: [0, -100, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in BWA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BWA: { ZAF: [342200000, -38.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ZMB reports about owners in BWA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { BWA: { ZMB: [14120000, -33, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 1,770.8 billion dollars, the total that CAN reports.',
  )
    .own()
    .of({ CAN: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ARG reports about owners in CAN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { ARG: [5927000000, 88.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in CAN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { AUS: [55890000000, 52.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in CAN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { AUT: [220400000, -95.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in CAN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { BRA: [24110000000, 34.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in CAN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { CHE: [920900000, -93.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHL reports about owners in CAN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { CHL: [46840000000, 64.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in CAN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { CHN: [11630000000, 6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in CAN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { CYP: [1064000000, -65.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in CAN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { DEU: [1739000000, -89.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in CAN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { ESP: [5746000000, -30.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FIN reports about owners in CAN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { FIN: [14100000, -99.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in CAN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { FRA: [9314000000, -9.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in CAN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { GBR: [48130000000, -53.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What HKG reports about owners in CAN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { HKG: [36280000000, 86.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in CAN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { HUN: [4919000000, 27.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IDN reports about owners in CAN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { IDN: [1963000000, -39.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in CAN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { IND: [6881000000, -17.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in CAN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { IRL: [5780000000, -69.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in CAN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { ITA: [2963000000, -20.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What JPN reports about owners in CAN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { JPN: [6667000000, 56.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What KHM reports about owners in CAN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { KHM: [2310000000, -16.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What KOR reports about owners in CAN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { KOR: [4596000000, 66.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in CAN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { LUX: [140700000000, 78.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in CAN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { MEX: [56880000000, 18.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MUS reports about owners in CAN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { MUS: [4898000000, 14.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in CAN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { NLD: [73270000000, 10.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What PAN reports about owners in CAN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { PAN: [2135000000, -45.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in CAN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { SGP: [88360000000, 249.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in CAN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { SWE: [10860000000, 73.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in CAN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { TUR: [728000000, -69.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in CAN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CAN: { USA: [747300000000, -14.9, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 1,689.3 billion dollars, the total that CHE reports.',
  )
    .own()
    .of({ CHE: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ARG reports about owners in CHE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { ARG: [8733000000, 100.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { AUS: [7687000000, -32.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { AUT: [18460000000, -17.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in CHE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { BEL: [-22380000000, -240.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BGR reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { BGR: [4477000000, 31.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { BRA: [36150000000, 62.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { CAN: [32240000000, 39.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHL reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { CHL: [2194000000, -23.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { CHN: [21590000000, -33.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CRI reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { CRI: [3684000000, 92.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { CYP: [4561000000, 14.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in CHE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { CZE: [11270000000, 106.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { DEU: [119100000000, 13.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DNK reports about owners in CHE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { DNK: [6454000000, 114.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { ESP: [44590000000, 67.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FIN reports about owners in CHE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { FIN: [831900000, -64.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { FRA: [154100000000, 98.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { GBR: [72760000000, -20.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GRC reports about owners in CHE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { GRC: [10440000000, 399.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HKG reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { HKG: [10230000000, 18.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { HUN: [10430000000, 76.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IDN reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { IDN: [2814000000, 12.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in CHE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { IND: [49200000000, 295.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { IRL: [75260000000, -4.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ISR reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { ISR: [2050000000, 71.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { ITA: [41220000000, 4.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What JPN reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { JPN: [14830000000, -38.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What KOR reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { KOR: [10530000000, 22.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in CHE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { LUX: [54340000000, -64.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { MEX: [18850000000, 56.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MYS reports about owners in CHE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { MYS: [9742000000, 110.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { NLD: [130500000000, -30.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PAK reports about owners in CHE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { PAK: [3602000000, 141.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PAN reports about owners in CHE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { PAN: [6285000000, 419.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What PHL reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { PHL: [1259000000, -0.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { POL: [9118000000, -16.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PRT reports about owners in CHE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { PRT: [5525000000, 127, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { ROU: [7208000000, 78.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { SGP: [48730000000, 27.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SRB reports about owners in CHE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { SRB: [4246000000, 266.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { SWE: [6867000000, -6.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What THA reports about owners in CHE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { THA: [5636000000, 129.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { TUR: [7580000000, 4.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What UKR reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { UKR: [2533000000, 0.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What URY reports about owners in CHE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { URY: [1601000000, -45.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { USA: [379300000000, -2.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in CHE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHE: { ZAF: [2885000000, -4.3, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 151.2 billion dollars, the total that CHL reports.',
  )
    .own()
    .of({ CHL: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ARG reports about owners in CHL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHL: { ARG: [6450000000, 40.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in CHL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHL: { BRA: [18720000000, -7.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in CHL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHL: { CAN: [823700000, -70.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in CHL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHL: { DEU: [5715000000, -16.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in CHL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHL: { ESP: [593400000, 36.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in CHL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHL: { GBR: [82080000, -98.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in CHL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHL: { MEX: [1221000000, -17.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PAN reports about owners in CHL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHL: { PAN: [109600000, -94.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What PRY reports about owners in CHL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHL: { PRY: [786900000, 93.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What URY reports about owners in CHL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHL: { URY: [2122000000, 3.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in CHL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHL: { USA: [6357000000, -53.4, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 3,384.1 billion dollars, the total that CHN reports.',
  )
    .own()
    .of({ CHN: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in CHN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHN: { AUS: [24200000000, -30.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in CHN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHN: { DEU: [8304000000, -59, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in CHN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHN: { GBR: [3823000000, -85.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What HKG reports about owners in CHN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHN: { HKG: [852200000000, -58.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IDN reports about owners in CHN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHN: { IDN: [21790000000, -17.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in CHN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHN: { LUX: [10090000000, -65.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in CHN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHN: { NLD: [15600000000, -63.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in CHN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHN: { SGP: [113200000000, -1.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What THA reports about owners in CHN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHN: { THA: [19460000000, -11.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in CHN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CHN: { USA: [19010000000, -77.1, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 3.8 billion dollars, the total that CIV reports.',
  )
    .own()
    .of({ CIV: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in CIV. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CIV: { CAN: [729600, -99.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in CIV. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CIV: { FRA: [934000000, 298.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GIN reports about owners in CIV. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CIV: { GIN: [119700000, -56.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MLI reports about owners in CIV. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CIV: { MLI: [265900000, -2.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NGA reports about owners in CIV. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CIV: { NGA: [28330000, -86, 2025] } }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to {a} billion dollars, all that partners report.',
  )
    .own()
    .with(['a'], {
      COD: { other: [0.5] },
      PRY: { other: [1.6] },
      SEN: { other: [1.8] },
      TLS: { other: [0] },
    }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 5.2 billion dollars, the total that CRI reports.',
  )
    .own()
    .of({ CRI: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GTM reports about owners in CRI. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CRI: { GTM: [585500000, -73.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in CRI. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CRI: { IRL: [-21630000, -107.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in CRI. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CRI: { MEX: [31750000, -71.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What PAN reports about owners in CRI. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CRI: { PAN: [1303000000, 81.7, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 395.4 billion dollars, the total that CYP reports.',
  )
    .own()
    .of({ CYP: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in CYP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { AUT: [1387000000, -2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BGR reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { BGR: [3237000000, 467.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in CYP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { CHE: [9767000000, 14.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { CZE: [11630000000, 429.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in CYP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { DEU: [4698000000, -9.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { ESP: [5299000000, 2140.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What EST reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { EST: [501300000, 191.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { FRA: [518900000, -57.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { GBR: [2430000000, -88.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GRC reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { GRC: [13160000000, -691.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What HRV reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { HRV: [1259000000, 131.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { HUN: [2757000000, 435.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in CYP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { IND: [5769000000, 8.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in CYP. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { ITA: [624100000, -28.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What KAZ reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { KAZ: [1363000000, 1909, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in CYP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { LUX: [36520000000, -19.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LVA reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { LVA: [1539000000, 1830.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MLT reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { MLT: [173200000000, 10654.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MUS reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { MUS: [-507600000, -251.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in CYP. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { NLD: [25110000000, 97.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { POL: [12140000000, 189.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PRT reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { PRT: [948800000, 1372, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { ROU: [11140000000, 824.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { SGP: [5289000000, 538.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SRB reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { SRB: [4734000000, 893.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SVK reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { SVK: [77920000, -93.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in CYP. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { SWE: [8202000000, 39.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What UKR reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { UKR: [19520000000, 123.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in CYP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: { USA: [-904000000, -105.8, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 92.4 billion dollars, the total that CZE reports.',
  )
    .own()
    .of({ CZE: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in CZE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { AUT: [1001000000, -13.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in CZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { BEL: [1935000000, 291, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BGR reports about owners in CZE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { BGR: [540100000, -25.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in CZE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { CYP: [5839000000, 48.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in CZE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { DEU: [4828000000, -33.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in CZE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { ESP: [1217000000, -18.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in CZE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { FRA: [1177000000, -10.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in CZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { GBR: [5850000000, 614.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GEO reports about owners in CZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { GEO: [39180000, -95.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in CZE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { HUN: [1233000000, 43.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in CZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { IND: [201000000, -59.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in CZE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { ITA: [4747000000, -11.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What KAZ reports about owners in CZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { KAZ: [124700000, -75.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in CZE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { LUX: [8682000000, -42.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in CZE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { NLD: [10590000000, -39.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in CZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { POL: [8825000000, 115.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SVK reports about owners in CZE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { SVK: [13910000000, 72.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in CZE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { TUR: [1256000000, 15.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in CZE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: { USA: [834000000, -64.1, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 2,486.9 billion dollars, the total that DEU reports.',
  )
    .own()
    .of({ DEU: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { AUS: [16730000000, -16, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in DEU. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { AUT: [62130000000, -30.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in DEU. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { BEL: [13300000000, -68.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in DEU. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { BRA: [16680000000, -25.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { CAN: [19150000000, -24.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in DEU. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { CHE: [37580000000, -46, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { CHN: [94800000000, -1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in DEU. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { CZE: [40780000000, 40.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DNK reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { DNK: [12440000000, 6.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { ESP: [104600000000, 8.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FIN reports about owners in DEU. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { FIN: [2856000000, -54.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { FRA: [117800000000, -21.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in DEU. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { GBR: [40830000000, -69, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What GRC reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { GRC: [12010000000, 14.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What HKG reports about owners in DEU. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { HKG: [3899000000, -54.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { HUN: [20580000000, 0, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { IND: [25160000000, -18.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { IRL: [13610000000, -16.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { ITA: [51990000000, -7.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What JPN reports about owners in DEU. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { JPN: [396800000, -96.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What KOR reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { KOR: [9952000000, -12.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in DEU. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { LUX: [179800000000, -44, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { MEX: [27030000000, -15, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MLT reports about owners in DEU. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { MLT: [31360000000, 44.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MYS reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { MYS: [7177000000, -6.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { NLD: [484100000000, 13.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { POL: [71180000000, 9.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What PRT reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { PRT: [9274000000, 1.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in DEU. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { SGP: [24940000000, 42.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SVK reports about owners in DEU. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { SVK: [3518000000, -49.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in DEU. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { SWE: [41030000000, 34.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What THA reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { THA: [5560000000, 0.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { TUR: [17880000000, 8.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { USA: [537000000000, 22, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in DEU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: { ZAF: [9564000000, 16.3, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 328.9 billion dollars, the total that DNK reports.',
  )
    .own()
    .of({ DNK: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ARG reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { ARG: [1433000000, -2.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in DNK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { AUS: [801200000, -75.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { AUT: [1447000000, 23.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in DNK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { BEL: [1322000000, -63, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BGR reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { BGR: [578300000, -0.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { BRA: [3019000000, -22.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { CAN: [3296000000, -8.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in DNK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { CHE: [3267000000, -57.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { CHN: [7074000000, -2.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in DNK. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { CZE: [1057000000, -38.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in DNK. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { DEU: [22820000000, -36.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { ESP: [8180000000, 11, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What EST reports about owners in DNK. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { EST: [846500000, 50.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FIN reports about owners in DNK. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { FIN: [3263000000, -46.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { FRA: [10460000000, -12.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in DNK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { GBR: [10710000000, -67.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GRC reports about owners in DNK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { GRC: [203100000, -60.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { HUN: [2642000000, -5.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IDN reports about owners in DNK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { IDN: [25580000, -96.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in DNK. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { IND: [1247000000, -43.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in DNK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { IRL: [233900000, -80.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ISL reports about owners in DNK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { ISL: [543900000, -77.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in DNK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { ITA: [1821000000, -55.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What KOR reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { KOR: [1058000000, -5.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LTU reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { LTU: [1435000000, 2.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LVA reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { LVA: [1281000000, -1.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MAR reports about owners in DNK. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { MAR: [430500000, -48.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in DNK. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { MEX: [1739000000, -37.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MYS reports about owners in DNK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { MYS: [3818000000, 173.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { NLD: [-9056000000, -14.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PAN reports about owners in DNK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { PAN: [71290000, -89.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { POL: [9771000000, -15.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What PRT reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { PRT: [1123000000, -13.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { SGP: [16650000000, -0.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SVK reports about owners in DNK. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { SVK: [713400000, -30.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in DNK. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { SWE: [23240000000, -26.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What THA reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { THA: [990100000, 7.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in DNK. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { TUR: [811000000, -27.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What UKR reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { UKR: [444500000, -14.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in DNK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { USA: [56250000000, -23, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in DNK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DNK: { ZAF: [151400000, -88.5, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 2.7 billion dollars, the total that DZA reports.',
  )
    .own()
    .of({ DZA: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in DZA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DZA: { ESP: [197400000, -35.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in DZA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { DZA: { ITA: [249400000, -75, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 907.4 billion dollars, the total that ESP reports.',
  )
    .own()
    .of({ ESP: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ARG reports about owners in ESP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { ARG: [25500000000, 14.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in ESP. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { AUS: [2895000000, -47.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in ESP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { BEL: [5425000000, 6.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in ESP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { BRA: [62470000000, -4.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in ESP. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { CAN: [4694000000, -26.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in ESP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { CHE: [5079000000, -65.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHL reports about owners in ESP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { CHL: [19990000000, -22.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in ESP. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { CHN: [6002000000, 34.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CRI reports about owners in ESP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { CRI: [3125000000, 4.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in ESP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { CZE: [1886000000, -8.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in ESP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { DEU: [43180000000, -18.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DOM reports about owners in ESP. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { DOM: [7736000000, 49.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in ESP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { FRA: [41280000000, -6.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in ESP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { GBR: [55290000000, -62.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What HND reports about owners in ESP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { HND: [423200000, -89, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in ESP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { IND: [3240000000, 22.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in ESP. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { IRL: [9111000000, 32.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in ESP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { ITA: [24260000000, -4.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in ESP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { LUX: [37900000000, -17.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MAR reports about owners in ESP. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { MAR: [4805000000, 27.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in ESP. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { MEX: [141000000000, 85.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in ESP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { NLD: [18430000000, -10.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PAN reports about owners in ESP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { PAN: [3525000000, -54.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in ESP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { POL: [22820000000, -3.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What PRT reports about owners in ESP. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { PRT: [51590000000, 29.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in ESP. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { ROU: [2723000000, 26.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SLV reports about owners in ESP. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { SLV: [1290000000, -45.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in ESP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { SWE: [-131500000, -106.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in ESP. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { TUR: [15670000000, -3.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What URY reports about owners in ESP. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { URY: [8297000000, -36.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in ESP. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { USA: [95460000000, -26.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What VEN reports about owners in ESP. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ESP: { VEN: [1033000000, -68.6, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 18.5 billion dollars, the total that EST reports.',
  )
    .own()
    .of({ EST: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ALB reports about owners in EST. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { ALB: [42300000, -56.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BGR reports about owners in EST. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { BGR: [154400000, 41.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BLR reports about owners in EST. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { BLR: [175100000, 86.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in EST. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { CHN: [560800000, 11.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in EST. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { CYP: [149000000, -84.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in EST. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { CZE: [-599900000, -690.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in EST. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { DEU: [65800000, -73, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DNK reports about owners in EST. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { DNK: [59030000, 20.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in EST. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { ESP: [16450000, -97, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FIN reports about owners in EST. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { FIN: [185700000, -89, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in EST. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { FRA: [134000000, -12.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in EST. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { GBR: [36330000, -96.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What GEO reports about owners in EST. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { GEO: [125000000, 17, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HRV reports about owners in EST. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { HRV: [48780000, -21.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in EST. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { ITA: [515700000, 564.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LTU reports about owners in EST. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { LTU: [4795000000, 1.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in EST. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { LUX: [21030000, -117.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LVA reports about owners in EST. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { LVA: [4454000000, 11, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MDA reports about owners in EST. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { MDA: [86970000, 7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MKD reports about owners in EST. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { MKD: [189300000, 91.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in EST. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { NLD: [598100000, 38.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in EST. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { POL: [849900000, -17.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What PRT reports about owners in EST. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { PRT: [162300000, 97.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What UKR reports about owners in EST. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { UKR: [272800000, -0.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in EST. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { EST: { USA: [-24000000, -104.8, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 168.1 billion dollars, the total that FIN reports.',
  )
    .own()
    .of({ FIN: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in FIN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { AUS: [410300000, -37.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in FIN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { BEL: [571100000, -56.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in FIN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { BRA: [725000000, -20.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in FIN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { CAN: [802600000, -66.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in FIN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { CHN: [2152000000, 153.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in FIN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { DEU: [2982000000, -10.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DNK reports about owners in FIN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { DNK: [9313000000, -0.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in FIN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { ESP: [752000000, -73.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What EST reports about owners in FIN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { EST: [8329000000, 94.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in FIN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { FRA: [1139000000, -65, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in FIN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { GBR: [656600000, -93.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in FIN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { IND: [641500000, -43.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in FIN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { ITA: [766800000, -41.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LTU reports about owners in FIN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { LTU: [1068000000, -9.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What LVA reports about owners in FIN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { LVA: [595700000, 34.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in FIN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { NLD: [339600000, -97.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in FIN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { POL: [2220000000, 52.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in FIN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { ROU: [1679000000, 11.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in FIN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { SGP: [5255000000, 36.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in FIN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { SWE: [37680000000, -19.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in FIN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { TUR: [151000000, -75.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in FIN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { USA: [14510000000, -27.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in FIN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FIN: { ZAF: [86770000, -78.2, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 1,786.3 billion dollars, the total that FRA reports.',
  )
    .own()
    .of({ FRA: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in FRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { AUS: [16790000000, -5.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in FRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { AUT: [3906000000, -24.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in FRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { BEL: [135100000000, -4.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in FRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { BRA: [40530000000, 16.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { CAN: [22150000000, 37, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in FRA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { CHE: [19590000000, -60.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in FRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { CHN: [35000000000, 0.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CIV reports about owners in FRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { CIV: [3060000000, -17.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { CZE: [18250000000, 34.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in FRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { DEU: [90820000000, 5.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DNK reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { DNK: [7265000000, 25.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DZA reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { DZA: [2424000000, -37.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in FRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { ESP: [112600000000, 10.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FIN reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { FIN: [2175000000, -38.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { GBR: [104700000000, -45, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GHA reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { GHA: [2424000000, -49.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HKG reports about owners in FRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { HKG: [12380000000, -2.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IDN reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { IDN: [6099000000, 69.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in FRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { IND: [19790000000, -16.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { IRL: [24540000000, -27.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ISR reports about owners in FRA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { ISR: [1762000000, -58.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in FRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { ITA: [119200000000, 9.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What JPN reports about owners in FRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { JPN: [15750000000, 2.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What KAZ reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { KAZ: [12390000000, 69.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What KOR reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { KOR: [10140000000, 70, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in FRA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { LUX: [-2508000000, -103.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MAR reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { MAR: [16370000000, 65, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in FRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { MEX: [9764000000, 12.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MUS reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { MUS: [8059000000, 58.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NGA reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { NGA: [12850000000, 35, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { NLD: [188500000000, -30.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { POL: [30190000000, 33, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PRT reports about owners in FRA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { PRT: [20170000000, 110, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { ROU: [10620000000, 27.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in FRA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { SGP: [39290000000, 44.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in FRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { SWE: [5507000000, -13.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in FRA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { USA: [278900000000, 10.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in FRA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { FRA: { ZAF: [848900000, -83.2, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 2,387.6 billion dollars, the total that GBR reports.',
  )
    .own()
    .of({ GBR: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ARG reports about owners in GBR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { ARG: [8657000000, 43.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in GBR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { AUS: [103100000000, 16.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in GBR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { BEL: [14690000000, -15.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in GBR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { BRA: [30080000000, -10, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in GBR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { CAN: [78850000000, 0.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in GBR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { CHE: [87500000000, 17, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in GBR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { CHN: [25390000000, 30.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in GBR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { DEU: [111200000000, 73.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DNK reports about owners in GBR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { DNK: [24300000000, 177.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in GBR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { ESP: [148100000000, 33.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in GBR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { FRA: [125000000000, -6.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What HKG reports about owners in GBR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { HKG: [206800000000, 73.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IDN reports about owners in GBR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { IDN: [4918000000, -43.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in GBR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { IND: [84720000000, 251.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in GBR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { IRL: [31780000000, -44.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in GBR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { ITA: [41560000000, 70.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What JPN reports about owners in GBR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { JPN: [15250000000, 203.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What KOR reports about owners in GBR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { KOR: [16180000000, 271.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in GBR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { LUX: [267300000000, 352.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in GBR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { MEX: [35960000000, 24.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MYS reports about owners in GBR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { MYS: [9169000000, -10.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NGA reports about owners in GBR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { NGA: [5241000000, 27.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in GBR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { NLD: [493300000000, 198.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in GBR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { POL: [20700000000, 93.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PRT reports about owners in GBR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { PRT: [16870000000, 162.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in GBR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { SGP: [154400000000, 216.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in GBR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { SWE: [87830000000, 34.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What THA reports about owners in GBR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { THA: [8900000000, 97.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in GBR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { TUR: [10710000000, -39.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in GBR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { USA: [738300000000, 13.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in GBR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: { ZAF: [25010000000, 12.7, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 0 billion dollars, the total that GNB reports.',
  )
    .own()
    .of({ GNB: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CIV reports about owners in GNB. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GNB: { CIV: [2215000, -41.2, 2023] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 31.7 billion dollars, the total that GRC reports.',
  )
    .own()
    .of({ GRC: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in GRC. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GRC: { AUT: [275300000, -50.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in GRC. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GRC: { BEL: [1707000000, -22.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BGR reports about owners in GRC. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GRC: { BGR: [4221000000, 40.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in GRC. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GRC: { CYP: [11120000000, -5.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in GRC. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GRC: { DEU: [238500000, -49.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in GRC. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GRC: { GBR: [419800000, -73.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in GRC. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GRC: { IRL: [204800000, -79.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in GRC. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GRC: { LUX: [6523000000, 439.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MKD reports about owners in GRC. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GRC: { MKD: [1010000000, 48.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in GRC. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GRC: { NLD: [877700000, 60, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in GRC. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GRC: { ROU: [5299000000, 14.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SRB reports about owners in GRC. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GRC: { SRB: [467100000, 51.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in GRC. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GRC: { USA: [944000000, -34.9, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 7.2 billion dollars, the total that GTM reports.',
  )
    .own()
    .of({ GTM: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CRI reports about owners in GTM. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GTM: { CRI: [409000000, -8.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DOM reports about owners in GTM. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GTM: { DOM: [216000000, -57.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What HND reports about owners in GTM. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GTM: { HND: [1023000000, 82.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in GTM. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GTM: { MEX: [169000000, -57.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PAN reports about owners in GTM. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GTM: { PAN: [572000000, -52.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SLV reports about owners in GTM. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GTM: { SLV: [205300000, -75.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in GTM. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { GTM: { USA: [10000000, -99.5, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 2,385.4 billion dollars, the total that HKG reports.',
  )
    .own()
    .of({ HKG: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in HKG. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HKG: { AUS: [15160000000, -5.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in HKG. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HKG: { CAN: [28690000000, 211.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in HKG. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HKG: { CHN: [2288000000000, 73.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in HKG. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HKG: { GBR: [32040000000, -40, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IDN reports about owners in HKG. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HKG: { IDN: [25280000000, 325.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in HKG. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HKG: { IND: [3440000000, -45.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What JPN reports about owners in HKG. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HKG: { JPN: [18290000000, 1.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in HKG. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HKG: { LUX: [55800000000, 978.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MAC reports about owners in HKG. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HKG: { MAC: [14610000000, 27.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MYS reports about owners in HKG. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HKG: { MYS: [36690000000, 141.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PAN reports about owners in HKG. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HKG: { PAN: [35650000, -99.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in HKG. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HKG: { SGP: [97220000000, 83.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What THA reports about owners in HKG. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HKG: { THA: [29100000000, 66.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in HKG. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HKG: { USA: [21830000000, -9.9, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 3 billion dollars, the total that HND reports.',
  )
    .own()
    .of({ HND: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CRI reports about owners in HND. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HND: { CRI: [239300000, 5.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What GTM reports about owners in HND. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HND: { GTM: [522000000, -0.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PAN reports about owners in HND. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HND: { PAN: [211000000, -87.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SLV reports about owners in HND. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HND: { SLV: [522900000, 1.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in HND. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HND: { USA: [-54000000, -19.4, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 12.5 billion dollars, the total that HRV reports.',
  )
    .own()
    .of({ HRV: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in HRV. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HRV: { AUT: [-337800000, -417.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BIH reports about owners in HRV. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HRV: { BIH: [1960000000, 11.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in HRV. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HRV: { DEU: [21150000, -92.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in HRV. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HRV: { ITA: [684500000, 67.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MNE reports about owners in HRV. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HRV: { MNE: [411700000, -10, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in HRV. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HRV: { NLD: [-3525000, -101.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in HRV. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HRV: { POL: [344600000, 10.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SRB reports about owners in HRV. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HRV: { SRB: [952400000, 31.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SVN reports about owners in HRV. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HRV: { SVN: [2101000000, 1.2, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 151.7 billion dollars, the total that HUN reports.',
  )
    .own()
    .of({ HUN: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ALB reports about owners in HUN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { ALB: [654300000, 34.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AZE reports about owners in HUN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { AZE: [182400000, -66.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BGR reports about owners in HUN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { BGR: [3400000000, -1.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in HUN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { BRA: [573700000, -41.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in HUN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { CAN: [1769000000, 35.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in HUN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { CHE: [6793000000, -56.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in HUN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { CYP: [457900000, -95.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in HUN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { CZE: [2501000000, -23.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in HUN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { DEU: [7098000000, 69.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in HUN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { ESP: [170400000, -95.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in HUN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { FRA: [-110300000, -134.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in HUN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { GBR: [165500000, -88.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HRV reports about owners in HUN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { HRV: [5211000000, -18, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IDN reports about owners in HUN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { IDN: [7344000, -97.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in HUN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { IRL: [45100000, -98.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ISR reports about owners in HUN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { ISR: [12200000, -99.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in HUN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { ITA: [1499000000, -42.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What KOR reports about owners in HUN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { KOR: [2919000000, 89.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in HUN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { MEX: [51530000, -90.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MKD reports about owners in HUN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { MKD: [307700000, 6.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MNE reports about owners in HUN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { MNE: [555100000, 9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in HUN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { NLD: [6072000000, -4.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in HUN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { POL: [2471000000, -14.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in HUN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { ROU: [3754000000, 11.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SRB reports about owners in HUN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { SRB: [2201000000, 2.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SVK reports about owners in HUN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { SVK: [1836000000, -29, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SVN reports about owners in HUN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { SVN: [343100000, -0.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What UKR reports about owners in HUN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { UKR: [891600000, 21.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in HUN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { HUN: { USA: [6891000000, -0.5, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 140.5 billion dollars, the total that IDN reports.',
  )
    .own()
    .of({ IDN: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in IDN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IDN: { CHN: [892000000, -95.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in IDN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IDN: { FRA: [2159000000, -58.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in IDN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IDN: { NLD: [-1417000000, -196.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in IDN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IDN: { SGP: [42130000000, -27.8, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 185.9 billion dollars, the total that IND reports.',
  )
    .own()
    .of({ IND: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in IND. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IND: { GBR: [15010000000, -35, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MUS reports about owners in IND. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IND: { MUS: [61020000000, 313.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in IND. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IND: { NLD: [9805000000, -35.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in IND. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IND: { SGP: [43260000000, 10.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in IND. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IND: { USA: [6194000000, -76, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 1,479.4 billion dollars, the total that IRL reports.',
  )
    .own()
    .of({ IRL: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in IRL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { AUS: [9265000000, 96.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in IRL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { BEL: [58570000000, 617.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in IRL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { CAN: [8240000000, 54.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in IRL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { CHE: [57090000000, -13.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in IRL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { CYP: [4698000000, 467.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in IRL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { DEU: [34540000000, 622.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DNK reports about owners in IRL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { DNK: [7751000000, 68.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in IRL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { ESP: [19440000000, 16.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in IRL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { FRA: [11090000000, -28, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in IRL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { GBR: [108200000000, -39.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GRC reports about owners in IRL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { GRC: [1395000000, 76.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in IRL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { IND: [2633000000, 99.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in IRL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { ITA: [14070000000, 232.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What KOR reports about owners in IRL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { KOR: [3668000000, 100.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in IRL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { LUX: [161100000000, -40.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in IRL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { MEX: [7337000000, 477.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MOZ reports about owners in IRL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { MOZ: [-107600000, -113.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in IRL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { NLD: [145800000000, 11.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in IRL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { POL: [7885000000, 136.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PRT reports about owners in IRL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { PRT: [2962000000, -59.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in IRL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { ROU: [658500000, -34.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in IRL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { SGP: [58220000000, -741.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in IRL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { SWE: [18830000000, 159.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in IRL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { IRL: { USA: [271600000000, -38, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 5.3 billion dollars, the total that ISL reports.',
  )
    .own()
    .of({ ISL: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DNK reports about owners in ISL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ISL: { DNK: [223200000, 10.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in ISL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ISL: { ESP: [51700000, -40.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in ISL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ISL: { GBR: [10760000, -95.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in ISL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ISL: { IRL: [247600000, 362.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in ISL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ISL: { NLD: [2534000000, -7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in ISL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ISL: { USA: [-12000000, -104.2, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 122.9 billion dollars, the total that ISR reports.',
  )
    .own()
    .of({ ISR: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in ISR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ISR: { CAN: [4831000000, 45, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in ISR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ISR: { DEU: [5351000000, 77.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FIN reports about owners in ISR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ISR: { FIN: [539300000, -27, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in ISR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ISR: { GBR: [874600000, -71.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in ISR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ISR: { HUN: [1013000000, 34.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in ISR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ISR: { NLD: [48380000000, -19.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in ISR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ISR: { TUR: [114000000, -91.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in ISR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ISR: { USA: [13430000000, 10.5, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 716.6 billion dollars, the total that ITA reports.',
  )
    .own()
    .of({ ITA: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ALB reports about owners in ITA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { ALB: [2113000000, -46.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ARG reports about owners in ITA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { ARG: [2010000000, -22.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in ITA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { AUS: [593700000, -86.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in ITA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { AUT: [12410000000, -42.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in ITA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { BEL: [4664000000, 10.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in ITA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { BRA: [12580000000, -25.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in ITA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { CAN: [4811000000, -29, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in ITA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { CHE: [2918000000, -83.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHL reports about owners in ITA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { CHL: [14320000000, 0.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in ITA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { CHN: [10980000000, -27.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in ITA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { CZE: [7194000000, 35.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in ITA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { DEU: [57250000000, -12.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DNK reports about owners in ITA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { DNK: [6910000000, -0.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DZA reports about owners in ITA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { DZA: [3420000000, -63.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in ITA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { ESP: [58990000000, 0.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in ITA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { FRA: [31900000000, -31.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in ITA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { GBR: [8612000000, -78.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GRC reports about owners in ITA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { GRC: [4148000000, -34.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HRV reports about owners in ITA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { HRV: [10770000000, 0.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in ITA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { HUN: [3572000000, 15.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in ITA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { IND: [8411000000, 16.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in ITA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { IRL: [3591000000, -3.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What JPN reports about owners in ITA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { JPN: [1149000000, -57.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What KOR reports about owners in ITA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { KOR: [1644000000, -39.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in ITA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { LUX: [58760000000, 13, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in ITA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { MEX: [3800000000, -56.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NGA reports about owners in ITA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { NGA: [596700000, -78, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in ITA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { NLD: [40890000000, -22, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in ITA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { POL: [9595000000, -11.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What PRT reports about owners in ITA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { PRT: [3546000000, 8.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in ITA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { ROU: [9115000000, -10.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in ITA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { TUR: [3223000000, -56.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in ITA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { USA: [49770000000, -38.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in ITA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ITA: { ZAF: [805100000, -70, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 2,303.1 billion dollars, the total that JPN reports.',
  )
    .own()
    .of({ JPN: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in JPN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { AUS: [110900000000, -0.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in JPN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { BEL: [26900000000, -10.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in JPN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { BRA: [24570000000, -9.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in JPN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { CAN: [34060000000, 20, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in JPN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { CHE: [50760000000, -27.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in JPN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { CHN: [191900000000, 54.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in JPN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { DEU: [47040000000, 3.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in JPN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { ESP: [9085000000, -3.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in JPN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { FRA: [16100000000, -35.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in JPN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { GBR: [90890000000, -30.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HKG reports about owners in JPN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { HKG: [31090000000, -15.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IDN reports about owners in JPN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { IDN: [30330000000, -22.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in JPN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { IND: [70830000000, 65.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in JPN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { ITA: [4117000000, -37.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What KOR reports about owners in JPN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { KOR: [56960000000, 47.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in JPN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { LUX: [6047000000, -81.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in JPN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { MEX: [14710000000, 7.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MYS reports about owners in JPN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { MYS: [25740000000, 10.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in JPN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { NLD: [115800000000, -38.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NZL reports about owners in JPN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { NZL: [5345000000, -2.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What PHL reports about owners in JPN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { PHL: [11030000000, -41.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in JPN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { SGP: [171500000000, 35, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in JPN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { SWE: [8896000000, -37.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What THA reports about owners in JPN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { THA: [96270000000, 14.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in JPN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { USA: [776300000000, -4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in JPN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: { ZAF: [3883000000, -27.7, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 18.5 billion dollars, the total that KAZ reports.',
  )
    .own()
    .of({ KAZ: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in KAZ. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KAZ: { CYP: [158800000, -66, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in KAZ. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KAZ: { GBR: [13460000, -96.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in KAZ. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KAZ: { NLD: [10430000000, -31.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in KAZ. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KAZ: { SGP: [1024000000, 170.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in KAZ. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KAZ: { TUR: [306000000, -83.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in KAZ. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KAZ: { USA: [-44000000, -108.7, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 0.1 billion dollars, the total that KGZ reports.',
  )
    .own()
    .of({ KGZ: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in KGZ. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KGZ: { CHN: [14300000, -68.7, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 789.8 billion dollars, the total that KOR reports.',
  )
    .own()
    .of({ KOR: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in KOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { AUS: [4499000000, -74.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in KOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { BRA: [4991000000, -13.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in KOR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { CAN: [10520000000, -37.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in KOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { CHN: [77130000000, -9.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in KOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { CZE: [4979000000, -2.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in KOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { DEU: [9881000000, 17.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in KOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { ESP: [1832000000, -12.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in KOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { FRA: [1307000000, -64.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in KOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { GBR: [1488000000, -91.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What HKG reports about owners in KOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { HKG: [7584000000, -64, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in KOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { HUN: [8233000000, -6.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IDN reports about owners in KOR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { IDN: [9719000000, -44.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in KOR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { IND: [24180000000, 51.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What JPN reports about owners in KOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { JPN: [5588000000, -56.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What KHM reports about owners in KOR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { KHM: [6134000000, 33.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in KOR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { MEX: [6308000000, -27, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MYS reports about owners in KOR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { MYS: [7103000000, -39, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in KOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { NLD: [5722000000, -63.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PAN reports about owners in KOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { PAN: [473000000, -78.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What PHL reports about owners in KOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { PHL: [1807000000, -21.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in KOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { POL: [6896000000, 0.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in KOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { SGP: [49920000000, -2.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SVK reports about owners in KOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { SVK: [5640000000, 8.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What THA reports about owners in KOR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { THA: [4462000000, -32.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in KOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { TUR: [1345000000, -55.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in KOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KOR: { USA: [95200000000, -60.6, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 59.6 billion dollars, the total that KWT reports.',
  )
    .own()
    .of({ KWT: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BHR reports about owners in KWT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KWT: { BHR: [17020000000, -11.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DZA reports about owners in KWT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KWT: { DZA: [314100000, -43.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in KWT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KWT: { FRA: [514100000, 86.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IDN reports about owners in KWT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KWT: { IDN: [1302000000, 232.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MAR reports about owners in KWT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KWT: { MAR: [1752000000, 350.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in KWT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KWT: { NLD: [-3946000000, -1660.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PAK reports about owners in KWT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KWT: { PAK: [1556000000, 324.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in KWT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KWT: { SGP: [26010000, -91, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in KWT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KWT: { TUR: [2431000000, -56.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in KWT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { KWT: { USA: [1021000000, 103.5, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 2.9 billion dollars, the total that LBN reports.',
  )
    .own()
    .of({ LBN: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in LBN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LBN: { CYP: [1455000000, 606.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DZA reports about owners in LBN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LBN: { DZA: [208100000, 89.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in LBN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LBN: { FRA: [1857000000, 58.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in LBN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LBN: { GBR: [95530000, -42.5, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 1.8 billion dollars, the total that LKA reports.',
  )
    .own()
    .of({ LKA: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BGD reports about owners in LKA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LKA: { BGD: [477300000, 259.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in LKA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LKA: { IND: [109700000, -47.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in LKA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LKA: { SGP: [609100000, 80.7, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 15.4 billion dollars, the total that LTU reports.',
  )
    .own()
    .of({ LTU: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BLR reports about owners in LTU. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LTU: { BLR: [207000000, 58.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in LTU. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LTU: { CYP: [-57460000, -127.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in LTU. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LTU: { DEU: [-587500000, -638.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DNK reports about owners in LTU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LTU: { DNK: [197100000, 9.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in LTU. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LTU: { ESP: [119900000, -28.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What EST reports about owners in LTU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LTU: { EST: [1494000000, 7.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in LTU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LTU: { GBR: [130500000, 19.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What GRC reports about owners in LTU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LTU: { GRC: [93670000, -12.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in LTU. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LTU: { IRL: [30910000, -74.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LVA reports about owners in LTU. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LTU: { LVA: [3036000000, 11.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in LTU. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LTU: { NLD: [1202000000, 116.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in LTU. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LTU: { POL: [1504000000, 88.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What UKR reports about owners in LTU. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LTU: { UKR: [168900000, -38.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in LTU. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LTU: { USA: [37000000, -99.5, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 4,854.1 billion dollars, the total that LUX reports.',
  )
    .own()
    .of({ LUX: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ARG reports about owners in LUX. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { ARG: [4550000000, -19.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { AUS: [4304000000, -83.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in LUX. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { BEL: [127800000000, -32.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BHR reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { BHR: [96990000, -51.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BIH reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { BIH: [253600000, 101.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in LUX. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { BRA: [63370000000, -0.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in LUX. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { CAN: [55620000000, -17.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in LUX. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { CHE: [170700000000, -35, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in LUX. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { CHN: [9226000000, -33.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in LUX. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { CYP: [80650000000, 16.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in LUX. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { CZE: [40300000000, 28.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in LUX. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { DEU: [285500000000, -12.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DZA reports about owners in LUX. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { DZA: [121200000, -42.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in LUX. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { ESP: [177100000000, 24.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What EST reports about owners in LUX. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { EST: [4424000000, 67.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in LUX. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { FRA: [251500000000, -13.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { GBR: [154600000000, -76.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GEO reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { GEO: [680400000, 102.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What GHA reports about owners in LUX. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { GHA: [79540000, -23.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GRC reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { GRC: [12730000000, 143.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GTM reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { GTM: [3473000000, -2942.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { IRL: [48950000000, -64.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in LUX. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { ITA: [119800000000, -29.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What JPN reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { JPN: [4866000000, -61.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LBN reports about owners in LUX. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { LBN: [473300000, 13.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LKA reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { LKA: [101700000, -83, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LVA reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { LVA: [1226000000, 469.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MAR reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { MAR: [1780000000, 180.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MLT reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { MLT: [85380000000, -68, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NER reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { NER: [6308000, -98.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in LUX. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { NLD: [360300000000, -29.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PHL reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { PHL: [158500000, -90.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PRY reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { PRY: [161500000, -172.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in LUX. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { SGP: [110400000000, 59.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SRB reports about owners in LUX. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { SRB: [3322000000, 63.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SVN reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { SVN: [4136000000, 124.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in LUX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { USA: [284700000000, -65.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in LUX. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LUX: { ZAF: [4784000000, 76.9, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 8 billion dollars, the total that LVA reports.',
  )
    .own()
    .of({ LVA: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BGR reports about owners in LVA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { BGR: [185300000, 18.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in LVA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { CYP: [123200000, -26.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in LVA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { ESP: [31730000, -48.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What EST reports about owners in LVA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { EST: [3061000000, 26.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FIN reports about owners in LVA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { FIN: [-5875000, -108.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in LVA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { GBR: [57860000, 7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in LVA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { ITA: [5827000, -93.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LTU reports about owners in LVA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { LTU: [3580000000, 14.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in LVA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { LUX: [-76860000, -158.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in LVA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { NLD: [155100000, 127.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in LVA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { POL: [237700000, 53.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in LVA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { ROU: [93930000, -11.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in LVA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { SGP: [230300000, 269.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in LVA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { SWE: [435200000, 266.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What UKR reports about owners in LVA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { UKR: [154400000, -10, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in LVA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { LVA: { USA: [27000000, -68.9, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 13.3 billion dollars, the total that MAC reports.',
  )
    .own()
    .of({ MAC: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in MAC. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MAC: { CHN: [16070000000, 63.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PRT reports about owners in MAC. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MAC: { PRT: [1051000000, -527.3, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 12.3 billion dollars, the total that MAR reports.',
  )
    .own()
    .of({ MAR: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in MAR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MAR: { BEL: [197400000, -12.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CIV reports about owners in MAR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MAR: { CIV: [1544000000, 5.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in MAR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MAR: { ESP: [132800000, -72.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in MAR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MAR: { FRA: [2335000000, 26.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in MAR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MAR: { GBR: [20180000, -91.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in MAR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MAR: { ITA: [32930000, -93.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in MAR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MAR: { LUX: [-23190000, -105.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MLI reports about owners in MAR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MAR: { MLI: [126900000, -49.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MUS reports about owners in MAR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MAR: { MUS: [408100000, 61.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in MAR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MAR: { NLD: [490000000, 125.2, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 304.6 billion dollars, the total that MEX reports.',
  )
    .own()
    .of({ MEX: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ARG reports about owners in MEX. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MEX: { ARG: [6108000000, -1.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in MEX. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MEX: { BRA: [10180000000, -18.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CRI reports about owners in MEX. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MEX: { CRI: [2781000000, -9.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in MEX. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MEX: { ESP: [31240000000, 10.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What GTM reports about owners in MEX. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MEX: { GTM: [3540000000, 13.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in MEX. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MEX: { NLD: [15440000000, -19.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in MEX. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MEX: { USA: [48750000000, -71.9, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 0.6 billion dollars, the total that MKD reports.',
  )
    .own()
    .of({ MKD: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BGR reports about owners in MKD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MKD: { BGR: [58230000, 153.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What HRV reports about owners in MKD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MKD: { HRV: [43080000, 55.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in MKD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MKD: { NLD: [-96350000, -559.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SRB reports about owners in MKD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MKD: { SRB: [130100000, 2.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SVN reports about owners in MKD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MKD: { SVN: [111700000, -21.4, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 0.2 billion dollars, the total that MLI reports.',
  )
    .own()
    .of({ MLI: 'other' }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 546.3 billion dollars, the total that MLT reports.',
  )
    .own()
    .of({ MLT: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AZE reports about owners in MLT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { AZE: [4912000, -99, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in MLT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { BEL: [4458000000, -50.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in MLT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { CAN: [475700000, -98.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in MLT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { CHN: [164800000, -94.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in MLT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { CYP: [507500000, -99.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in MLT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { DEU: [8730000000, -79, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in MLT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { GBR: [7278000000, -60.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in MLT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { IRL: [37380000000, -54.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in MLT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { LUX: [54740000000, 112.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in MLT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { NLD: [5755000000, -92.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PAN reports about owners in MLT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { PAN: [0, -100, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in MLT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { POL: [5493000000, -27.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in MLT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { SGP: [18410000000, 766.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in MLT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { SWE: [2702000000, -57.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in MLT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { TUR: [285000000, -91.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in MLT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MLT: { USA: [3456000000, -89.4, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 348.8 billion dollars, the total that MUS reports.',
  )
    .own()
    .of({ MUS: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { AUS: [443100000, -83.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in MUS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { BEL: [72850000, 91, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BGD reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { BGD: [233700000, -56.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BWA reports about owners in MUS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { BWA: [554400000, -42.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { CAN: [107300000, -81.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { CHN: [27910000000, 632.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CIV reports about owners in MUS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { CIV: [735500000, -46.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CPV reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { CPV: [734300, -99.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CRI reports about owners in MUS. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { CRI: [21140000, -2.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in MUS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { CYP: [4539000000, 43.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { DEU: [-171600000, -140.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DOM reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { DOM: [600000, -98.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DZA reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { DZA: [3204000, -99.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { ESP: [-9400000, -102.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What EST reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { EST: [1652000, -98.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { FRA: [1125000000, 108.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { GBR: [1179000000, -92.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GHA reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { GHA: [158900000, -91.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What HRV reports about owners in MUS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { HRV: [42810000, 64.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in MUS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { HUN: [698000000, -48.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IDN reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { IDN: [369700000, -55.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in MUS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { IND: [113900000000, -35.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { IRL: [186200000, -116.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What LKA reports about owners in MUS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { LKA: [937100000, 74.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MAR reports about owners in MUS. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { MAR: [396700000, 2.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in MUS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { MEX: [60190000, 43.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MKD reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { MKD: [90490, -99.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MOZ reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { MOZ: [16040000000, 101.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NAM reports about owners in MUS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { NAM: [856900000, 32.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NGA reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { NGA: [516400000, -87.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { NLD: [3069000000, -68.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NPL reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { NPL: [33510000, -67.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What PAK reports about owners in MUS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { PAK: [1416000000, 74.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PAN reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { PAN: [0, -100, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PHL reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { PHL: [17940000, -76.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in MUS. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { POL: [68030000, 13.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What RWA reports about owners in MUS. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { RWA: [1414000000, 17.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in MUS. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { SGP: [25700000000, 8.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SYC reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { SYC: [359300000, -61.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What THA reports about owners in MUS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { THA: [4707000000, 29.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What UGA reports about owners in MUS. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { UGA: [1316000000, 23.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { USA: [4509000000, -61.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { ZAF: [1641000000, -82.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ZMB reports about owners in MUS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MUS: { ZMB: [545000000, -66.9, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 145.3 billion dollars, the total that MYS reports.',
  )
    .own()
    .of({ MYS: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in MYS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MYS: { AUS: [9636000000, 913.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in MYS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MYS: { CAN: [146700000, -97.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in MYS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MYS: { CHN: [6366000000, 54, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in MYS. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MYS: { DEU: [828400000, -19.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in MYS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MYS: { GBR: [2209000000, -71, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IDN reports about owners in MYS. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MYS: { IDN: [16600000000, 2.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in MYS. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MYS: { IND: [632200000, -10.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What KHM reports about owners in MYS. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MYS: { KHM: [2465000000, 1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MUS reports about owners in MYS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MYS: { MUS: [2518000000, -559.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in MYS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MYS: { NLD: [12140000000, 93.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PHL reports about owners in MYS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MYS: { PHL: [616000000, -57, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in MYS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MYS: { SGP: [63700000000, 68.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What THA reports about owners in MYS. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MYS: { THA: [3309000000, -30.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in MYS. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { MYS: { USA: [598000000, -90.3, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 18.5 billion dollars, the total that NGA reports.',
  )
    .own()
    .of({ NGA: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in NGA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NGA: { CHN: [10140000, -99.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CIV reports about owners in NGA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NGA: { CIV: [694500000, 91.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in NGA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NGA: { FRA: [41400000, -91.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GHA reports about owners in NGA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NGA: { GHA: [1331000000, 34.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in NGA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NGA: { HUN: [192900000, -74.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in NGA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NGA: { NLD: [1492000000, 7.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in NGA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NGA: { ZAF: [224100000, -23.3, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 4,950.7 billion dollars, the total that NLD reports.',
  )
    .own()
    .of({ NLD: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ALB reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { ALB: [3183000000, 83.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ARG reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { ARG: [22620000000, 9.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { AUS: [28090000000, -34.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { AUT: [39760000000, 13.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { BEL: [138700000000, 30.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BGD reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { BGD: [1860000000, -43.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BGR reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { BGR: [9176000000, 41.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { BRA: [106300000000, -19.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { CHE: [313700000000, -13.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHL reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { CHL: [23130000000, 389.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { CHN: [57330000000, -0.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CRI reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { CRI: [1935000000, -65.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { CYP: [14570000000, 1.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { CZE: [43910000000, 132.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { DEU: [246600000000, -31, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DNK reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { DNK: [20980000000, -21, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DOM reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { DOM: [347500000, -88.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DZA reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { DZA: [21440000, -98.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { ESP: [148500000000, 38.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What EST reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { EST: [2549000000, 39.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What FIN reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { FIN: [14530000000, -23.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { FRA: [151800000000, -20.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { GBR: [253400000000, -60, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GHA reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { GHA: [1425000000, -29, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GRC reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { GRC: [8969000000, -34.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What HKG reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { HKG: [16120000000, -42.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HRV reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { HRV: [8280000000, 0.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { HUN: [24480000000, 133.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IDN reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { IDN: [22090000000, 57.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { IND: [80420000000, 34.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { IRL: [231800000000, -10.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ISL reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { ISL: [1216000000, -25.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ISR reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { ISR: [17630000000, -47.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { ITA: [122200000000, -22.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What JPN reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { JPN: [9733000000, -70.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What KAZ reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { KAZ: [54490000000, 49.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What KOR reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { KOR: [23410000000, 20.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LTU reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { LTU: [6843000000, 105.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { LUX: [257400000000, 12.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MAR reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { MAR: [1660000000, -67, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { MEX: [144900000000, 29.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MNG reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { MNG: [15910000000, -715.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MOZ reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { MOZ: [236200000, -94.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MUS reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { MUS: [10740000000, 30.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MYS reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { MYS: [3841000000, -72.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NGA reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { NGA: [17990000000, 21.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NZL reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { NZL: [3802000000, -24.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What PAK reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { PAK: [2053000000, -19.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PAN reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { PAN: [1559000000, -56.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What PHL reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { PHL: [11200000000, 2.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { POL: [79470000000, 59, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What PRT reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { PRT: [40640000000, 21.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { ROU: [31070000000, -16.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { SGP: [93830000000, -12.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SRB reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { SRB: [13720000000, 54.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SVK reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { SVK: [17700000000, 10.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SVN reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { SVN: [1547000000, 1.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { SWE: [59090000000, -29.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What THA reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { THA: [23300000000, 64, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { TUR: [37740000000, 45.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What UKR reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { UKR: [11740000000, 2.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What URY reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { URY: [1299000000, -65, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in NLD. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { USA: [751800000000, 0.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What VEN reports about owners in NLD. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { VEN: [2095000000, -61.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in NLD. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NLD: { ZAF: [24150000000, 89.8, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 231.5 billion dollars, the total that NOR reports.',
  )
    .own()
    .of({ NOR: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AZE reports about owners in NOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { AZE: [282300000, -132.9, 2024] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in NOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { BEL: [-11430000, -101.5, 2024] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in NOR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { BRA: [8052000000, -38.9, 2024] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in NOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { CAN: [3636000000, 21.9, 2024] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHL reports about owners in NOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { CHL: [1284000000, 1.6, 2024] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in NOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { CHN: [1310000000, -2.1, 2024] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in NOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { CYP: [-88100000, -109.6, 2024] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in NOR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { DEU: [10600000000, 53.1, 2024] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DNK reports about owners in NOR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { DNK: [21570000000, 88.2, 2024] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in NOR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { ESP: [8344000000, -26.9, 2024] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What EST reports about owners in NOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { EST: [558600000, -21.4, 2024] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What FIN reports about owners in NOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { FIN: [6030000000, -16.4, 2024] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in NOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { FRA: [3939000000, -53.3, 2024] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in NOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { GBR: [5566000000, -74.8, 2024] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in NOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { IND: [524500000, -7.7, 2024] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in NOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { IRL: [1528000000, -51, 2024] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ISL reports about owners in NOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { ISL: [870900000, -13.9, 2024] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in NOR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { LUX: [462600000, -93.4, 2024] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in NOR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { NLD: [12550000000, -35.8, 2024] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in NOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { POL: [2909000000, 18.9, 2024] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in NOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { SGP: [9360000000, -14.4, 2024] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in NOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { SWE: [32940000000, 8.6, 2024] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in NOR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { TUR: [2585000000, 37, 2024] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in NOR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: { USA: [35360000000, -15.2, 2024] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 18.7 billion dollars, the total that NZL reports.',
  )
    .own()
    .of({ NZL: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in NZL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NZL: { GBR: [788500000, -14.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in NZL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NZL: { SGP: [785000000, 41.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in NZL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { NZL: { USA: [3628000000, -33.2, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 3 billion dollars, the total that PAK reports.',
  )
    .own()
    .of({ PAK: 'other' }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 7.9 billion dollars, the total that PHL reports.',
  )
    .own()
    .of({ PHL: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in PHL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PHL: { CHN: [1538000000, 215, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in PHL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PHL: { SGP: [7436000000, 467.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in PHL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PHL: { USA: [283000000, -47.5, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 45.7 billion dollars, the total that POL reports.',
  )
    .own()
    .of({ POL: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in POL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { POL: { CAN: [3202000000, 140.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in POL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { POL: { CYP: [1279000000, -9.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in POL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { POL: { CZE: [7181000000, 60.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in POL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { POL: { FRA: [1390000000, 3.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in POL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { POL: { GBR: [165500000, -92.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in POL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { POL: { HUN: [1731000000, 32.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What LTU reports about owners in POL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { POL: { LTU: [1488000000, 33.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in POL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { POL: { NLD: [894200000, -55.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in POL. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { POL: { ROU: [2432000000, -5.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SVK reports about owners in POL. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { POL: { SVK: [656900000, -45.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in POL. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { POL: { USA: [485000000, -58.2, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 91.4 billion dollars, the total that PRT reports.',
  )
    .own()
    .of({ PRT: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in PRT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { BEL: [581600000, 56.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in PRT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { BRA: [2182000000, -34.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in PRT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { CAN: [192600000, -50.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CIV reports about owners in PRT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { CIV: [81690000, -81.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CPV reports about owners in PRT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { CPV: [551900000, 15, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in PRT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { DEU: [302000000, -69.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in PRT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { ESP: [18760000000, -18.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What FIN reports about owners in PRT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { FIN: [12930000, -98.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in PRT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { FRA: [4602000000, 44.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in PRT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { GBR: [257000000, -88.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in PRT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { IRL: [590000000, -53.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in PRT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { ITA: [1117000000, -56, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MAC reports about owners in PRT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { MAC: [1276000000, 20.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MAR reports about owners in PRT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { MAR: [232500000, -43.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in PRT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { MEX: [159100000, -60.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MOZ reports about owners in PRT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { MOZ: [0, -100, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in PRT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { NLD: [24740000000, 15.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in PRT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { POL: [4602000000, 4.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ROU reports about owners in PRT. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { ROU: [431700000, 20.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in PRT. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { TUR: [212000000, -56.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in PRT. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { PRT: { USA: [1410000000, -29.3, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 2.1 billion dollars, the total that SLV reports.',
  )
    .own()
    .of({ SLV: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CRI reports about owners in SLV. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SLV: { CRI: [451800000, 0.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What GTM reports about owners in SLV. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SLV: { GTM: [690900000, 7.4, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 7.6 billion dollars, the total that SRB reports.',
  )
    .own()
    .of({ SRB: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in SRB. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SRB: { AUT: [-124800000, -187.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BGR reports about owners in SRB. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SRB: { BGR: [78090000, -58.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BIH reports about owners in SRB. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SRB: { BIH: [1819000000, 5.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CYP reports about owners in SRB. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SRB: { CYP: [279000000, -73.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in SRB. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SRB: { GBR: [28260000, -74.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GRC reports about owners in SRB. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SRB: { GRC: [138900000, -56.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HRV reports about owners in SRB. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SRB: { HRV: [301500000, 6.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in SRB. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SRB: { HUN: [20340000, -80.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in SRB. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SRB: { ITA: [28080000, -81.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in SRB. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SRB: { LUX: [-40000000, -135.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MKD reports about owners in SRB. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SRB: { MKD: [219000000, 17.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MNE reports about owners in SRB. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SRB: { MNE: [802000000, -24.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SVN reports about owners in SRB. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SRB: { SVN: [645300000, 69.5, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 6.2 billion dollars, the total that SVK reports.',
  )
    .own()
    .of({ SVK: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in SVK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVK: { AUT: [-214700000, -201, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in SVK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVK: { CZE: [9257000000, 162.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in SVK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVK: { DEU: [3315000000, 1321.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in SVK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVK: { GBR: [55170000, -68.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in SVK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVK: { HUN: [458200000, 128.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in SVK. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVK: { POL: [1585000000, 372.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SVN reports about owners in SVK. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVK: { SVN: [165200000, 4.8, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 13.2 billion dollars, the total that SVN reports.',
  )
    .own()
    .of({ SVN: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in SVN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVN: { AUT: [-88480000, -150.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BIH reports about owners in SVN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVN: { BIH: [1090000000, 10.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in SVN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVN: { CHN: [124900000, -8.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in SVN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVN: { CZE: [-90470000, -172, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in SVN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVN: { DEU: [176300000, -33.7, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in SVN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVN: { ESP: [50530000, -87.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HRV reports about owners in SVN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVN: { HRV: [4977000000, 0.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in SVN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVN: { ITA: [258900000, 108.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MKD reports about owners in SVN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVN: { MKD: [795700000, -5.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MNE reports about owners in SVN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVN: { MNE: [310600000, 0.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in SVN. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVN: { POL: [256300000, 84.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What SRB reports about owners in SVN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVN: { SRB: [2718000000, 10.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What UKR reports about owners in SVN. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVN: { UKR: [88940000, 5.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in SVN. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SVN: { USA: [8000000, -96.8, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 595.6 billion dollars, the total that SWE reports.',
  )
    .own()
    .of({ SWE: 'other' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ARG reports about owners in SWE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { ARG: [1343000000, 90.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { AUS: [5190000000, -24.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in SWE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { AUT: [2588000000, 62.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { BEL: [8346000000, 4.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BOL reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { BOL: [1482000000, 3.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { BRA: [4998000000, 2.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { CAN: [7570000000, -24.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { CHE: [14250000000, -24, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHL reports about owners in SWE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { CHL: [1645000000, -69.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { CHN: [8492000000, -14.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CZE reports about owners in SWE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { CZE: [9184000000, 33.1, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { DEU: [20480000000, -10.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DNK reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { DNK: [29360000000, 1.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { ESP: [24720000000, -13.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What EST reports about owners in SWE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { EST: [4633000000, 41.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What FIN reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { FIN: [30340000000, -16.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in SWE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { FRA: [12490000000, -26.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in SWE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { GBR: [5198000000, -88, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GRC reports about owners in SWE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { GRC: [245700000, -75.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HUN reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { HUN: [1140000000, 2.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in SWE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { IND: [5647000000, 33.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in SWE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { IRL: [10420000000, 26.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ISL reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { ISL: [637400000, -24.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ISR reports about owners in SWE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { ISR: [485100000, -54.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in SWE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { ITA: [4190000000, -64.9, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What JPN reports about owners in SWE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { JPN: [-1480000000, -210.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What KOR reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { KOR: [1612000000, -4.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LTU reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { LTU: [4743000000, 13.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LVA reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { LVA: [9050000000, 2.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in SWE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { MEX: [4226000000, 42, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in SWE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { NLD: [125900000000, 158.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What POL reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { POL: [8856000000, -19.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What PRT reports about owners in SWE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { PRT: [3487000000, 59.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in SWE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { SGP: [10500000000, 47.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SVK reports about owners in SWE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { SVK: [945800000, -40.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What THA reports about owners in SWE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { THA: [735000000, -65.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What TUR reports about owners in SWE. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { TUR: [568000000, -79.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What UKR reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { UKR: [838300000, 0.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in SWE. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { USA: [115900000000, -14.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in SWE. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWE: { ZAF: [1281000000, -37.6, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 0.1 billion dollars, the total that SWZ reports.',
  )
    .own()
    .of({ SWZ: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MOZ reports about owners in SWZ. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWZ: { MOZ: [-29210000, -218.2, 2023] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ZAF reports about owners in SWZ. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { SWZ: { ZAF: [394700000, -1665.3, 2023] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 215.6 billion dollars, the total that THA reports.',
  )
    .own()
    .of({ THA: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in THA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { AUS: [3758000000, -1.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in THA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { CAN: [469100000, -79.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in THA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { CHN: [3849000000, -27, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in THA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { DEU: [2350000, -99.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DZA reports about owners in THA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { DZA: [414900000, -41.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in THA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { GBR: [76700000, -99, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What HKG reports about owners in THA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { HKG: [22040000000, -23.7, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IDN reports about owners in THA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { IDN: [25160000000, 30.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in THA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { IND: [1770000000, -50, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What JPN reports about owners in THA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { JPN: [458300000, -90, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What KHM reports about owners in THA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { KHM: [1780000000, -30.8, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What KOR reports about owners in THA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { KOR: [477400000, -44.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MOZ reports about owners in THA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { MOZ: [14030, -100, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MUS reports about owners in THA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { MUS: [7828000000, -21.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MYS reports about owners in THA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { MYS: [810500000, -82.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in THA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { NLD: [5660000000, -59.6, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What PHL reports about owners in THA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { PHL: [589600000, -66.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in THA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { SGP: [19780000000, -36, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in THA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { THA: { USA: [1095000000, -91.7, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 5.7 billion dollars, the total that TTO reports.',
  )
    .own()
    .of({ TTO: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in TTO. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { TTO: { GBR: [0, -100, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in TTO. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { TTO: { USA: [-1164000000, -224.7, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 70.9 billion dollars, the total that TUR reports.',
  )
    .own()
    .of({ TUR: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in TUR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { TUR: { AUT: [1654000000, -8.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in TUR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { TUR: { DEU: [2679000000, -13.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What DZA reports about owners in TUR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { TUR: { DZA: [435100000, -77.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in TUR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { TUR: { GBR: [454800000, -81.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What KAZ reports about owners in TUR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { TUR: { KAZ: [1455000000, -16.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MLT reports about owners in TUR. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { TUR: { MLT: [6889000000, 213.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in TUR. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { TUR: { NLD: [26240000000, 2.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in TUR. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { TUR: { USA: [2366000000, -42.4, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 7,135.8 billion dollars, the total that USA reports.',
  )
    .own()
    .of({ USA: 'other' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in USA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { AUS: [172700000000, -9.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BEL reports about owners in USA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { BEL: [31750000000, -42.3, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What BRA reports about owners in USA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { BRA: [201100000000, 122.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CAN reports about owners in USA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { CAN: [537900000000, 10.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHE reports about owners in USA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { CHE: [174200000000, -25.9, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHL reports about owners in USA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { CHL: [33360000000, -13.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in USA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { CHN: [90080000000, -25.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in USA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { DEU: [157400000000, -34.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in USA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { ESP: [67600000000, 103.4, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in USA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { FRA: [69640000000, -44.2, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in USA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { GBR: [775500000000, -30.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What HKG reports about owners in USA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { HKG: [51590000000, -50.3, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What IND reports about owners in USA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { IND: [129900000000, 89.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in USA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { IRL: [433100000000, -15.4, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ISR reports about owners in USA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { ISR: [72730000000, 21.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in USA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { ITA: [20320000000, -51.2, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What JPN reports about owners in USA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { JPN: [56080000000, -24.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What KOR reports about owners in USA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { KOR: [42180000000, 12.7, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in USA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { LUX: [707100000000, 9.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MEX reports about owners in USA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { MEX: [291400000000, 72.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in USA. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { NLD: [802800000000, -23.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in USA. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { SGP: [667900000000, 38, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SWE reports about owners in USA. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { SWE: [35760000000, -50.7, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 179.5 billion dollars, the total that ZAF reports.',
  )
    .own()
    .of({ ZAF: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUS reports about owners in ZAF. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { AUS: [3561000000, -63, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What AUT reports about owners in ZAF. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { AUT: [2101000000, -423.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What BWA reports about owners in ZAF. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { BWA: [1221000000, -32, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in ZAF. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { CHN: [408600000, -23.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What DEU reports about owners in ZAF. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { DEU: [1566000000, 0.6, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What ESP reports about owners in ZAF. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { ESP: [1150000000, 5.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What FRA reports about owners in ZAF. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { FRA: [730000000, -34.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GBR reports about owners in ZAF. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { GBR: [4434000000, -70.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What GHA reports about owners in ZAF. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { GHA: [3006000000, 9.4, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What GRC reports about owners in ZAF. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { GRC: [9344000, -98.2, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What IRL reports about owners in ZAF. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { IRL: [239300000, -94.1, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What ITA reports about owners in ZAF. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { ITA: [-70520000, -110, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What LUX reports about owners in ZAF. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { LUX: [-2057000000, -179.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What MAR reports about owners in ZAF. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { MAR: [24310000, -96.3, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What MOZ reports about owners in ZAF. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { MOZ: [3829000000, -10.1, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What MUS reports about owners in ZAF. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { MUS: [18620000000, 96.5, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What NAM reports about owners in ZAF. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { NAM: [2727000000, 36.5, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What NGA reports about owners in ZAF. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { NGA: [269100000, -75, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What NLD reports about owners in ZAF. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { NLD: [63220000000, 1.8, 2025] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What SGP reports about owners in ZAF. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { SGP: [270200000, -58.6, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What UGA reports about owners in ZAF. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { UGA: [849600000, -34.8, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What USA reports about owners in ZAF. Within a quarter.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { USA: [4293000000, -2.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What ZMB reports about owners in ZAF. The two sides value a company in different ways, one by its books and one by the market, and count one in between differently.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZAF: { ZMB: [913800000, -27.5, 2025] } }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'With this row the pairs add up to 0.3 billion dollars, the total that ZMB reports.',
  )
    .own()
    .of({ ZMB: 'other' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What CHN reports about owners in ZMB. The two reports are more than two times apart. The reason was not looked for pair by pair.',
    from.imfDip,
  )
    .own()
    .with(['value', 'off', 'year'], { ZMB: { CHN: [399500000, 649.6, 2025] } }),
];
