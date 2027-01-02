// ISIC Rev. 4, UN table 2.4. A letter can label several industries.
// Choose the lines by edition. Refuse an edition that contradicts its footnotes.
import assert from 'node:assert/strict';

export const editions = {
  ABW: [2023, 1000],
  BMU: [2024, 1000],
  CUW: [2024, 1000],
  ISR: [2024, 1100],
  MDV: [2024, 1000],
  MLT: [2025, 1000],
  MHL: [2025, 200],
  PRY: [2025, 1000],
  WSM: [2023, 1100],
  SMR: [2024, 100],
  SYC: [2025, 1000],
  COK: [2022, 1000],
  AZE: [2025, 1000],
  ZWE: [2025, 1100],
  SXM: [2022, 1200],
  OMN: [2024, 400],
  DZA: [2024, 1000],
  VUT: [2024, 400],
  MCO: [2024, 100],
};

const industries = {
  A: ['agri'],
  B: ['mining'],
  C: ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'],
  D: ['utilities'],
  F: ['construction'],
  G: ['wholesale', 'retail'],
  H: ['transport', 'logistics'],
  I: ['hotels', 'food_service'],
  J: ['info_comms'],
  K: ['banking', 'insurance'],
  L: ['real_estate'],
  M: ['legal_account', 'prof_other'],
  N: ['admin_support'],
  O: ['public_admin'],
  P: ['education'],
  Q: ['health', 'social_care'],
  R: ['arts_sport'],
  S: ['personal_household'],
};
export const sum = a => a.reduce((n, x) => n + x, 0);
const tolerances = { ABW: 0.000002, SMR: 0.000012, WSM: 1e-7 };
const pct = n => (100 * n).toFixed(3) + '%';

/** Returns fractions of GDP. Preserve the sign even when the industry ran a loss. */
export function readSections(iso, data) {
  const gdp = data['B.1*g']?.value;
  assert(gdp > 0 && editions[iso], iso + ' missing GDP or edition');
  const has = code => Object.hasOwn(data, code);
  const val = code => {
    const n = data[code]?.value;
    assert(Number.isFinite(n), iso + ' missing ' + code);
    return n / gdp;
  };
  const foot = (code, phrase) =>
    assert(
      data[code]?.notes.some(n => phrase.test(n)),
      iso + ' check ' + code + ' ' + phrase,
    );
  const equal = (a, b, where) =>
    assert(Math.abs(a - b) < (tolerances[iso] ?? 1e-8), iso + ' ' + where + ' ' + (a - b));
  const parts = [];
  const push = (keys, line, share, detail = '', options = {}) => {
    const categories = [...keys].flatMap(k => industries[k]);
    assert(categories.every(Boolean) && Number.isFinite(share), iso + ' ' + keys);
    parts.push({ line, share, categories, detail, ...options });
  };
  const own = (code, keys = code, detail = '') => push(keys, code, val(code), detail);
  const empty = (key, line, high, detail) =>
    push(
      key,
      line,
      0,
      detail + ' No amount is left to assign separately. Zero here is an estimate.',
      { missing: true, high },
    );
  const combine = (code, keys, phrase, detail) => {
    foot(code, phrase);
    own(code, keys, detail);
  };
  for (const code of ['B+C+D+E', 'G+H+I', 'M+N', 'O+P+Q', 'R+S+T']) {
    if (!has(code) || (iso === 'MLT' && code === 'B+C+D+E')) {continue;}
    const bits = code.split('+').filter(has);
    if (bits.length) {equal(val(code), sum(bits.map(val)), code);}
  }
  if (iso === 'MCO') {
    assert(!has('A') && !['B', 'C', 'D', 'E'].some(has));
    empty('A', 'A absent', val('B.1g'), 'The account gives no separate figure for agriculture.');
    own(
      'B+C+D+E',
      'BCD',
      'Only the combined figure for mining, manufacturing and utilities is published.',
    );
  } else {
    if (iso === 'SXM') {
      foot('A', /Manufacturing/);
      combine('A', 'ABC', /Mining/, 'Agriculture includes mining and manufacturing.');
    } else if (iso === 'PRY') {combine('A', 'AB', /Mining/, 'Agriculture includes mining.');}
    else {own('A');}
    if (['COK', 'ISR'].includes(iso))
      {combine('C', 'BC', /Mining/, 'Manufacturing includes mining.');}
    else if (iso !== 'SXM') {own('C');}
    if (has('B')) {own('B');}
    else if (!['MLT', 'BMU', 'COK', 'ISR', 'PRY', 'SXM'].includes(iso)) {
      empty(
        'B',
        'B+C+D+E less reported components',
        val('B+C+D+E'),
        'Mining has no separate line.',
      );
    }
    if (iso === 'MLT') {
      assert(!has('D') && !has('B'));
      const floor = val('E'),
        rest = val('B+C+D+E') - val('C') - floor;
      assert(rest > 0);
      push(
        'BD',
        'B+C+D+E less C',
        floor + rest,
        'Water and waste alone account for ' +
          pct(floor) +
          ' of GDP. Only the remaining ' +
          pct(rest) +
          ' is divided between mining and electricity or gas.',
        { floor },
      );
    } else if (has('D') && has('E')) {push('D', 'D and E', val('D') + val('E'));}
    else if (iso === 'SMR') {
      assert(!has('D'));
      push(
        'D',
        'E',
        val('E'),
        'Only water and waste are reported. Manufacturing and water exhaust the total. The estimate allows no extra amount for electricity or gas.',
        { floor: val('E'), missing: true, high: val('B+C+D+E') },
      );
    } else if (has('E'))
      {combine('E', 'D', /Electricity/, 'Water and waste include electricity and gas.');}
    else
      {combine(
        'D',
        'D',
        /Water supply/,
        'Electricity and gas include water and waste.' +
          (val('D') < 0 ? ' The account reports a loss.' : ''),
      );}
  }
  if (iso === 'BMU') {combine('F', 'BF', /Quarrying/, 'Construction includes quarrying.');}
  else {own('F');}
  own('G');
  if (iso === 'DZA')
    {combine(
      'H',
      'HJ',
      /Information/,
      'Transport and storage include information and communication.',
    );}
  else {
    own('H');
    own('J');
  }
  own('I');
  own('K');
  if (iso === 'DZA') {
    foot('L', /Administrative/);
    combine('L', 'LMN', /Professional/, 'Real estate includes professional and support services.');
  } else if (iso === 'OMN') {
    foot('M', /Administrative/);
    combine(
      'M',
      'LMN',
      /Real estate/,
      'The provisional figure for professional services includes real estate and support services.',
    );
  } else {
    own('L');
    if (iso === 'COK') {
      foot('M', /Administrative/);
      foot('N', /travel agents/);
      own(
        'M+N',
        'MN',
        'The account puts support services in M and lists travel agents and tour operators in N. We divide their published sum once.',
      );
    } else if (iso === 'VUT')
      {combine('M', 'MN', /Administrative/, 'Professional services include support services.');}
    else if (['WSM', 'MCO', 'PRY'].includes(iso))
      {own('M+N', 'MN', 'The account gives no separate total for professional services.');}
    else {
      own('M');
      own('N');
    }
  }
  if (iso === 'VUT') {
    own('O');
    foot('P', /Private households/);
    combine(
      'P',
      'PQRS',
      /Human health/,
      'Education includes health, care, arts, other services and household work. Public administration has its own entry.',
    );
  } else {
    if (['WSM', 'MCO', 'PRY'].includes(iso))
      {own(
        'O+P+Q',
        'OPQ',
        'The account does not separate public administration, education and health.',
      );}
    else {
      own('O');
      own('P');
      own('Q');
    }
    const other = ['S', 'T'].filter(has);
    if (has('R') && other.length) {
      own('R');
      push(
        'S',
        other.join(' and '),
        sum(other.map(val)),
        !has('T')
          ? iso === 'CUW'
            ? 'Other services include household work.'
            : 'Household work has no separate line.'
          : '',
      );
    } else if (iso === 'DZA') {
      empty('R', 'R+S+T less S and T', val('R+S+T'), 'Arts and recreation have no separate line.');
      push('S', 'S and T', val('S') + val('T'));
    } else if (iso === 'OMN') {
      combine(
        'S',
        'RS',
        /Arts/,
        'Other services include arts and recreation. Household work is added separately.',
      );
      const group = parts.at(-1);
      group.line = 'S and T';
      group.share += val('T');
      group.floor = val('T');
      group.reserved = 'personal_household';
    } else {own('R+S+T', 'RS', 'Only the combined amount for arts and other services is usable.');}
  }
  // The Cook Islands deduct FISIM *after* GVA. Add it back only where the GVA footnote says so.
  const netOfFisim = data['B.1g'].notes.some(n => /FISIM/.test(n));
  const target = val('B.1g') + (netOfFisim ? val('P.119') : 0);
  const total = sum(parts.map(p => p.share));
  equal(total, target, 'industry sum against gross value added');
  const keys = parts.flatMap(p => p.categories);
  assert(keys.length === 28 && new Set(keys).size === 28, iso + ' duplicate or lost industry');
  return { parts, total, target, netOfFisim };
}

/** First reserve any observed component. Allocate only the remainder.
 * For food, apply the UNIDO fraction inside manufacturing after separating mining. */
export function divideSection(part, weight, food) {
  const { categories, share, floor = 0, reserved = 'utilities', missing = false } = part;
  if (categories.length === 1)
    {return [
      {
        category: categories[0],
        value: share,
        estimated: missing,
        low: floor,
        high: part.high ?? share,
      },
    ];}
  assert(share >= floor && floor >= 0 && (!floor || categories.includes(reserved)));
  const weights = categories.map(weight);
  assert(weights.every(n => n > 0 && Number.isFinite(n)));
  const whole = sum(weights);
  const scale = weights.map(w => w / whole);
  const foodIndex = categories.indexOf('mfg_food');
  if (foodIndex !== -1 && food !== undefined) {
    assert(food > 0 && food < 1);
    const factories = categories.map((s, i) => (s.startsWith('mfg_') ? i : -1)).filter(i => i >= 0);
    const all = sum(factories.map(i => scale[i]));
    const other = all - scale[foodIndex];
    assert(other > 0);
    for (const i of factories)
      {scale[i] = i === foodIndex ? all * food : (all * (1 - food) * scale[i]) / other;}
  }
  const result = categories.map((category, i) => {
    const low = category === reserved ? floor : 0;
    return {
      category,
      estimated: true,
      value: low + (share - floor) * scale[i],
      low,
      high: low + share - floor,
    };
  });
  assert(Math.abs(sum(result.map(r => r.value)) - share) < 1e-12);
  return result;
}
