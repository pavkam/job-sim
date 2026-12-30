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
