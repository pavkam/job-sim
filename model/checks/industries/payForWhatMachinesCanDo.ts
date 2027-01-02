import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const payForWhatMachinesCanDo: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Inputs, taxes on products and value added of these CPA codes add up to their output within 0.00%.',
  )
    .own()
    .of({ WLD: every(28) }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE A) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { agri: [0.0591, -3.34] } }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We multiplied pay in sales by what AI or robots could do of the work, from the table of the European Union and a count of workers by occupation. The exposure itself is a guess from other records, and nothing here tests it',
    from.eurostatNaioEu27,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    WLD: {
      agri: [0.06109654887475521, -0.0056483228228931814, 2022, 0.0611, 2022],
      mining: [0.09329657541415731, -0.0036705100135869806, 2022, 0.0933, 2022],
      mfg_food: [0.07528257361835329, -0.023142605108517067, 2022, 0.0753, 2022],
      mfg_light: [0.10914893052205175, 0.04484924111067823, 2022, 0.1091, 2022],
      mfg_process: [0.06309668884475624, -0.005247472652569751, 2022, 0.0631, 2022],
      mfg_metal: [0.1129496042908689, 0.04393648438343334, 2022, 0.1129, 2022],
      mfg_elec_veh: [0.08781193981865343, 0.013598882293197612, 2022, 0.0878, 2022],
      utilities: [0.058902842829339476, 0.0048265353811194345, 2022, 0.0589, 2022],
      construction: [0.11899128049750098, -0.007327313024385607, 2022, 0.119, 2022],
      wholesale: [0.1258830042148669, -0.013499432194696848, 2022, 0.1259, 2022],
      retail: [0.17293323436311847, 0.019221725343254725, 2022, 0.1729, 2022],
      transport: [0.1239302704137118, 0.024431326643914453, 2022, 0.1239, 2022],
      logistics: [0.13137828201123233, -0.01652814974707484, 2022, 0.1314, 2022],
      hotels: [0.16179028567135212, -0.006003911401653017, 2022, 0.1618, 2022],
      food_service: [0.15774066036956977, 0.025783366879994496, 2022, 0.1577, 2022],
      info_comms: [0.1102775680240936, -0.020337240168999404, 2022, 0.1103, 2022],
      banking: [0.12371177744286509, 0.009520972405074879, 2022, 0.1237, 2022],
      insurance: [0.0685972165511056, -0.00405750567696872, 2022, 0.0686, 2022],
      real_estate: [0.02656262835498732, -0.14049490606270476, 2022, 0.0266, 2022],
      legal_account: [0.14080615000100813, 0.004367898443269347, 2022, 0.1408, 2022],
      prof_other: [0.12823033629188524, 0.02366325420064541, 2022, 0.1282, 2022],
      admin_support: [0.18422766020280912, 0.01501639674761357, 2022, 0.1842, 2022],
      public_admin: [0.2649694392455608, -0.011532360165733557, 2022, 0.265, 2022],
      education: [0.29687543346933776, -0.008274345120318216, 2022, 0.2969, 2022],
      health: [0.21725371076567776, -0.02130199462596627, 2022, 0.2173, 2022],
      social_care: [0.3279936836931825, -0.0019257032980224409, 2022, 0.328, 2022],
      arts_sport: [0.13802982092360752, 0.021609364932984043, 2022, 0.138, 2022],
      personal_household: [0.24423307509273023, 0.013544264017295582, 2022, 0.2442, 2022],
    },
  }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE B) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { mining: [0.0942, 0.98] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE C10-C12) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { mfg_food: [0.0736, -2.24] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE C13-C15+C16-C18+C31_C32) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { mfg_light: [0.1078, -1.16] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE C22_C23) instead of by product, same exposure. The EU27 does not publish refining, chemicals and medicines (C19-C21) apart, so only plastics and building materials (C22-C23) are compared; they pay more of what they sell in wages than refineries. The product table is the one used.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { mfg_process: [0.1037, 64.34] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE C24_C25+C28+C33) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { mfg_metal: [0.1136, 0.62] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE C27+C29_C30) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { mfg_elec_veh: [0.0859, -2.12] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE D+E) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { utilities: [0.0534, -9.38] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE F) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { construction: [0.1189, -0.11] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE G46) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { wholesale: [0.1301, 3.36] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE G45+G47) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { retail: [0.1812, 4.78] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE H49) instead of by product, same exposure. Water and air transport (H50, H51) are not published apart for the EU27, so only land transport (H49) is compared, which pays more in wages. The product table is the one used.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { transport: [0.1613, 30.18] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE H minus+H49) instead of by product, same exposure. Warehousing and post (H52, H53) are not published apart for the EU27, so all of transport but land transport is compared, airlines and shipping included. The product table is the one used.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { logistics: [0.1016, -22.68] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE I) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { hotels: [0.1622, 0.26], food_service: [0.1581, 0.26] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE J) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { info_comms: [0.1101, -0.2] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE K64+K66) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { banking: [0.1235, -0.14] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE K65) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { insurance: [0.0686, -0.03] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE L) instead of by product, same exposure. Industry figures count property output differently from the product table (owner-occupied rent L68A is not published apart). The product table is the one used.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { real_estate: [0.0201, -24.44] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE M69_M70) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { legal_account: [0.1433, 1.75] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE M minus+M69_M70) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { prof_other: [0.1306, 1.85] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE N) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { admin_support: [0.1949, 5.81] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE O) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { public_admin: [0.2664, 0.53] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE P) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { education: [0.3018, 1.64] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE Q86) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { health: [0.2163, -0.46] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE Q87_Q88) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { social_care: [0.3302, 0.67] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE R) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { arts_sport: [0.1373, -0.5] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE S+T) instead of by product, same exposure. Within 10%.',
    from.eurostatNamaA64,
  )
    .own()
    .with(['value', 'off'], { WLD: { personal_household: [0.2505, 2.57] } }),
];
