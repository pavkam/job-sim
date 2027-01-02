import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const loansInForeignMoney: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Its lending abroad is {a} times its loans in foreign money, below our limit of 2',
  )
    .own()
    .with(['a'], {
      ALB: { companies: [0.6] },
      ARM: { companies: [0.7] },
      BGD: { companies: [1.5] },
      BIH: { companies: [1.3] },
      CHL: { companies: ['1.0'] },
      CRI: { companies: [1.1] },
      GEO: { companies: [0.5] },
      GTM: { companies: [1.6] },
      HND: { companies: [0.4] },
      IND: { companies: [1.5] },
      ISL: { companies: [1.3] },
      JOR: { companies: [0.7] },
      KEN: { companies: ['1.0'] },
      KHM: { companies: [0.3] },
      KOR: { companies: [0.8] },
      MAR: { companies: [1.1] },
      MDA: { companies: [1.3] },
      MEX: { companies: [1.2] },
      MKD: { companies: [0.7] },
      NIC: { companies: [0.6] },
      PAK: { companies: [1.4] },
      PER: { companies: [1.3] },
      PHL: { companies: [1.5] },
      PRY: { companies: [0.5] },
      RWA: { companies: [0.9] },
      TZA: { companies: ['1.0'] },
      UGA: { companies: [1.6] },
      URY: { companies: [1.1] },
      ZMB: { companies: [1.9] },
    }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the share in all loans of the banks again. That it holds for companies alone is a guess, and the table has no number that could test it',
    from.imfFsiLoans,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    ALB: { companies: [0.4243197103490719, 0.004645380408185851, 2025, 0.4243, 2025] },
    ARM: { companies: [0.2768084538379127, 0.0030541321939026034, 2024, 0.2768, 2024] },
    BGD: { companies: [0.03472012621767054, 0.0003635301570881211, 2025, 0.03472, 2025] },
    BIH: { companies: [0.3007190777501229, 0.006344446332851028, 2025, 0.3007, 2025] },
    CHL: { companies: [0.1913356217300424, 0.01862087299655535, 2025, 0.1913, 2025] },
    CRI: { companies: [0.3142202653007484, 0.00644980927704264, 2025, 0.3142, 2025] },
    GEO: { companies: [0.3987404267930257, 0.010139652125840115, 2025, 0.3987, 2025] },
    GTM: { companies: [0.2786820155667606, -0.006452972098824894, 2025, 0.2787, 2025] },
    HND: { companies: [0.2540109117446715, 0.0042959624690919185, 2025, 0.254, 2025] },
    IND: { companies: [0.07409865609932077, -0.0018136311460525967, 2025, 0.0741, 2025] },
    ISL: { companies: [0.15884503712013928, 0.028360906888713622, 2025, 0.1588, 2025] },
    JOR: { companies: [0.4075313113453066, 0.007683765719423974, 2025, 0.4075, 2025] },
    KEN: { companies: [0.2618155490373103, 0.00593928086720652, 2024, 0.2618, 2024] },
    KHM: { companies: [0.8730420067067413, 0.004811764804268925, 2024, 0.873, 2024] },
    KOR: { companies: [0.1236986068320007, -0.0011262473721185273, 2025, 0.1237, 2025] },
    MAR: { companies: [0.113900416049536, 0.00036527615101533684, 2025, 0.1139, 2025] },
    MDA: { companies: [0.2190186259826363, 0.00850501490241573, 2025, 0.219, 2025] },
    MEX: { companies: [0.27099537232517174, -0.0017076290879325384, 2025, 0.271, 2025] },
    MKD: { companies: [0.3430315219652486, 0.009190077331955315, 2025, 0.343, 2025] },
    NIC: { companies: [0.9559615570558411, -0.0040212284684981725, 2025, 0.956, 2025] },
    PAK: { companies: [0.12309945833146979, -0.0004400231764511986, 2025, 0.1231, 2025] },
    PER: { companies: [0.2400283898849309, 0.011829118721196075, 2024, 0.24, 2024] },
    PHL: { companies: [0.0778603749433671, 0.00048156096468243703, 2025, 0.07786, 2025] },
    PRY: { companies: [0.4429008894130046, 0.000200815760798001, 2025, 0.4429, 2025] },
    RWA: { companies: [0.3316327203485102, 0.009867415111641797, 2025, 0.3316, 2025] },
    TZA: { companies: [0.2761587719926929, -0.014926867236464414, 2025, 0.2762, 2025] },
    UGA: { companies: [0.2726509565848001, -0.017984384011693333, 2024, 0.2727, 2024] },
    URY: { companies: [0.4884551037591647, -0.0091906327196134, 2025, 0.4885, 2025] },
    ZMB: { companies: [0.42701467652392305, 0.0034371250405396125, 2025, 0.427, 2025] },
  }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    "The IMF's share counts all loans of the banks, also those to people and to borrowers abroad",
    from.imfFsiLoans,
  )
    .own()
    .with(['value', 'off', 'year'], {
      AUT: { companies: [0.09282, -84.7, 2025] },
      DEU: { companies: [0.1313, -93.5, 2025] },
      DNK: { companies: [0.183, -65.1, 2025] },
      FRA: { companies: [0.1059, -85.9, 2025] },
      GBR: { companies: [0.664, -83.5, 2025] },
      GRC: { companies: [0.09156, -92.3, 2025] },
      ITA: { companies: [0.07883, -90.8, 2025] },
      POL: { companies: [0.2074, 43.4, 2025] },
      ROU: { companies: [0.2892, 90.7, 2022] },
    }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We divided loans in other money by all loans to the same borrowers, in the same month. Both are loans to borrowers in the country, and companies and people stand apart',
    from.ecbBsiLoans,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    AUT: {
      companies: [0.014232567978331548, 0.01804622861243388, 2026, 0.01423, 2026],
      households: [0.025753726065432067, 0.014470157017743013, 2026, 0.02575, 2026],
    },
    BEL: {
      companies: [0.016731754942640956, 0.010489794626167281, 2026, 0.01673, 2026],
      households: [0.00012440086348834657, 0.0006941224651058064, 2026, 0.0001244, 2026],
    },
    BGR: {
      companies: [0.007320163390394328, 0.00223210921213024, 2026, 0.00732, 2026],
      households: [0.0002434932857896999, -0.0027573758932697423, 2026, 0.0002435, 2026],
    },
    CYP: {
      companies: [0.05827582429619892, -0.007164900139111641, 2026, 0.05828, 2026],
      households: [0.0037798469622937216, -0.004048616568208541, 2026, 0.00378, 2026],
    },
    CZE: {
      companies: [0.47951358822110884, 0.002833831305282253, 2026, 0.4795, 2026],
      households: [0.0036739200287079156, -0.0021766818749213712, 2026, 0.003674, 2026],
    },
    DEU: {
      companies: [0.00850621885609989, 0.0025729614376857057, 2026, 0.008506, 2026],
      households: [0.0013410028614761274, 0.00021338375297830225, 2026, 0.001341, 2026],
    },
    DNK: {
      companies: [0.06396365988247353, 0.005722142704067679, 2026, 0.06396, 2026],
      households: [0.003924150431094386, 0.0038336160648855255, 2026, 0.003924, 2026],
    },
    ESP: {
      companies: [0.01733614088347086, -0.02225557398582989, 2026, 0.01734, 2026],
      households: [0.0005937795321686334, -0.003446923436611904, 2026, 0.0005938, 2026],
    },
    EST: {
      companies: [0.0010703363914373089, 0.0314384520849309, 2026, 0.00107, 2026],
      households: [0.00031199301135654563, -0.0022399498251113314, 2026, 0.000312, 2026],
    },
    FIN: {
      companies: [0.0060956047481552774, -0.006483790103717357, 2026, 0.006096, 2026],
      households: [0.00021013553742163694, 0.016914527195122098, 2026, 0.0002101, 2026],
    },
    FRA: {
      companies: [0.014965611316579964, -0.029316522511935172, 2026, 0.01497, 2026],
      households: [0.008614859055632616, -0.0016360344443855368, 2026, 0.008615, 2026],
    },
    GBR: {
      companies: [0.10960801668957917, 0.007314497791210961, 2021, 0.1096, 2021],
      households: [0.0008518664210931209, -0.00394164888826154, 2021, 0.0008519, 2021],
    },
    GRC: {
      companies: [0.007073808983259449, -0.002700264921573492, 2026, 0.007074, 2026],
      households: [0.027264545502673515, 0.01667462462771052, 2026, 0.02726, 2026],
    },
    HRV: {
      companies: [0.0015130961076907023, 0.006352127607556213, 2026, 0.001513, 2026],
      households: [0.0012934036414287136, 0.03121743454861381, 2026, 0.001293, 2026],
    },
    HUN: {
      companies: [0.4773466171932567, 0.00976685381453013, 2026, 0.4773, 2026],
      households: [0.0017399768601948323, -0.0013298738602118831, 2026, 0.00174, 2026],
    },
    IRL: {
      companies: [0.08757604867114954, -0.004511679436469684, 2026, 0.08758, 2026],
      households: [0.00028730775730944735, 0.0027000729019732717, 2026, 0.0002873, 2026],
    },
    ITA: {
      companies: [0.007244317956353143, 0.004389237343227492, 2026, 0.007244, 2026],
      households: [0.0008072504736201063, -0.006134817279046523, 2026, 0.0008073, 2026],
    },
    LTU: {
      companies: [0.00012106537530266344, -0.028591822738699424, 2026, 0.0001211, 2026],
      households: [0.0005755947812739831, -0.0009066584462980032, 2026, 0.0005756, 2026],
    },
    LUX: {
      companies: [0.13056966863000766, -0.02322463245967299, 2026, 0.1306, 2026],
      households: [0.003985380056580007, 0.009537178921137368, 2026, 0.003985, 2026],
    },
    LVA: {
      companies: [0.004616568350859195, -0.009349125856716878, 2026, 0.004617, 2026],
      households: [0.004094030639197042, 0.0007483926976359356, 2026, 0.004094, 2026],
    },
    MLT: {
      companies: [0.01017978891031777, -0.0020735725170029085, 2026, 0.01018, 2026],
      households: [0.00013565608883661418, -0.03235900028432104, 2026, 0.0001357, 2026],
    },
    NLD: {
      companies: [0.04703905005129548, -0.0020194487766134195, 2026, 0.04704, 2026],
      households: [0.0006857366771159875, 0.005348857516040972, 2026, 0.0006857, 2026],
    },
    POL: {
      companies: [0.29740002535344157, 0.00000852503079240563, 2026, 0.2974, 2026],
      households: [0.03610138421083073, 0.003834379032485735, 2026, 0.0361, 2026],
    },
    PRT: {
      companies: [0.0028001015458201752, 0.003626636434828079, 2026, 0.0028, 2026],
      households: [0.0003165056566412963, 0.00178724843484801, 2026, 0.0003165, 2026],
    },
    ROU: {
      companies: [0.5517157654344618, 0.002857610016637757, 2026, 0.5517, 2026],
      households: [0.06270303148657912, 0.004834906824746632, 2026, 0.0627, 2026],
    },
    SVK: {
      companies: [0.00447901461282873, 0.0003262520368307875, 2026, 0.004479, 2026],
      households: [0.00007496905980385166, -0.0012540965030560791, 2026, 0.00007497, 2026],
    },
    SVN: {
      companies: [0.0003376262380775354, 0.007771942397916121, 2026, 0.0003376, 2026],
      households: [0.006462295127778741, 0.004567127495236356, 2026, 0.006462, 2026],
    },
    SWE: {
      companies: [0.09600985212274189, -0.00015402276648535107, 2026, 0.09601, 2026],
      households: [0.0008546483532805421, 0.005658001467612195, 2026, 0.0008546, 2026],
    },
  }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'We found no second source by borrower',
  )
    .own()
    .of({
      'AUT DEU DNK FIN FRA GBR GRC ITA MLT POL PRT ROU SVK': 'households',
      'BEL BGR CYP CZE ESP EST HRV HUN IRL LTU LUX LVA NLD SVN SWE': every(2),
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'The second value is for all loans of the banks, those abroad included. At least 4.1% is in foreign money: advances on contracts to exchange it',
    from.imfFsiLoans,
  )
    .own()
    .with(['value', 'off'], { BRA: { companies: [0.1203, -32.3] } }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'One report counts loans and the other credit in all. The central bank’s own page couldn’t be read by a program',
  )
    .own()
    .of({ EGY: 'companies' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    "The IMF's share counts all loans of the banks, also those to people and to borrowers abroad",
    from.imfFsiLoans,
  )
    .own()
    .with(['value', 'off', 'year'], {
      FIN: { companies: [0, Infinity, 2023] },
      MLT: { companies: [0.01176, -13.5, 2025] },
      PRT: { companies: [0.01302, -78.5, 2025] },
      SVK: { companies: [0.02116, -78.8, 2025] },
    }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'At most this. No second publisher has it',
  )
    .own()
    .of({ KAZ: 'companies' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'STB, 11.26, published 25 December. The November row matches both cited amounts. October gives 27.9%. Assigning all foreign lending to businesses including sole proprietors sets an upper bound.',
    from.nbkBankLoans,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    KAZ: { companies: [0.3253549124055358, 0.10920381708794391, 2026, 0.325, 2026] },
  }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'The second value is for all loans of the banks. Those of people are in it, and people may not borrow foreign money',
    from.imfFsiLoans,
  )
    .own()
    .with(['value', 'off'], { TUR: { companies: [0.3552, 37.7] } }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Read the last share column of table III.2.1, August 2026, page 19. Bank rows only, leaving out securities, nonbanks and creditors abroad.',
    from.tcmbFsr20262,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    TUR: { companies: [0.4892703862660944, 0.05529371494774615, 2026, 0.489, 2026] },
  }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'No published figure read. The report on stability names none for people',
  )
    .own()
    .of({ TUR: 'households' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Articles 17 and 17/A, paragraph 6. The restriction on resident individuals covers lenders at home and abroad. This is a legal proxy for the stock.',
    from.turDecree32,
  ).with(['value', 'year', 'saw', 'sawYear'], { TUR: { households: [0, 2026, 0, 2026] } }),
  check(
    'total',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Loans in foreign money and in soum add up to all loans of companies in the same report, in trillions of soum',
    from.cbuFsr2025,
  )
    .own()
    .with(['value', 'off', 'compared'], { UZB: { companies: [383.7, 0, 383.7] } }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'The two currency amounts sum to the 383.7 trillion soum corporate balance at 1 January 2026. State enterprises are included.',
    from.cbuFsr2025,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    UZB: { companies: [0.617148814177743, 0.024118991530475142, 2026, 0.617, 2026] },
  }),
];
