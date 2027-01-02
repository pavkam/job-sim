import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const trainingByLaw: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'What the country itself reports to the Commission. No second list was found that we may read',
  )
    .own()
    .of({
      'AUT BEL CYP CZE ESP EST FIN HRV LIE LTU NLD PRT ROU SVN SWE':
        'teachers lawyers primary_teach',
      BGR: 'lawyers',
      'CHE DNK GRC HUN IRL ISL ITA LUX NOR POL SVK': 'elec_trades teachers lawyers primary_teach',
      DEU: 'elec_trades teachers',
      FRA: 'elec_trades lawyers',
      'LVA MLT': 'teachers lawyers',
    }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'The list of the Commission, read again by other code: the lowest level among all entries of the country for this work. The years at which a level begins are those of our method, not of the list.',
    from.euRegulatedProfessions,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    AUT: {
      teachers: [4, 0, 2026, 4, 2026],
      lawyers: [3, 0, 2026, 3, 2026],
      primary_teach: [4, 0, 2026, 4, 2026],
    },
    BEL: {
      teachers: [3, 0, 2026, 3, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [3, 0, 2026, 3, 2026],
    },
    BGR: { lawyers: [4, 0, 2026, 4, 2026] },
    CHE: {
      elec_trades: [1, 0, 2026, 1, 2026],
      teachers: [3, 0, 2026, 3, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [3, 0, 2026, 3, 2026],
    },
    CYP: {
      teachers: [3, 0, 2026, 3, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [3, 0, 2026, 3, 2026],
    },
    CZE: {
      teachers: [4, 0, 2026, 4, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [4, 0, 2026, 4, 2026],
    },
    DEU: { elec_trades: [1, 0, 2026, 1, 2026], teachers: [4, 0, 2026, 4, 2026] },
    DNK: {
      elec_trades: [1, 0, 2026, 1, 2026],
      teachers: [3, 0, 2026, 3, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [3, 0, 2026, 3, 2026],
    },
    ESP: {
      teachers: [3, 0, 2026, 3, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [3, 0, 2026, 3, 2026],
    },
    EST: {
      teachers: [4, 0, 2026, 4, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [4, 0, 2026, 4, 2026],
    },
    FIN: {
      teachers: [4, 0, 2026, 4, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [4, 0, 2026, 4, 2026],
    },
    FRA: { elec_trades: [0, null, 2026, 0, 2026], lawyers: [3, 0, 2026, 3, 2026] },
    GRC: {
      elec_trades: [0, null, 2026, 0, 2026],
      teachers: [3, 0, 2026, 3, 2026],
      lawyers: [3, 0, 2026, 3, 2026],
      primary_teach: [4, 0, 2026, 4, 2026],
    },
    HRV: {
      teachers: [4, 0, 2026, 4, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [4, 0, 2026, 4, 2026],
    },
    HUN: {
      elec_trades: [0, null, 2026, 0, 2026],
      teachers: [4, 0, 2026, 4, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [4, 0, 2026, 4, 2026],
    },
    IRL: {
      elec_trades: [3, 0, 2026, 3, 2026],
      teachers: [4, 0, 2026, 4, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [4, 0, 2026, 4, 2026],
    },
    ISL: {
      elec_trades: [0, null, 2026, 0, 2026],
      teachers: [4, 0, 2026, 4, 2026],
      lawyers: [3, 0, 2026, 3, 2026],
      primary_teach: [4, 0, 2026, 4, 2026],
    },
    ITA: {
      elec_trades: [0, null, 2026, 0, 2026],
      teachers: [4, 0, 2026, 4, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [4, 0, 2026, 4, 2026],
    },
    LIE: {
      teachers: [1, 0, 2026, 1, 2026],
      lawyers: [3, 0, 2026, 3, 2026],
      primary_teach: [1, 0, 2026, 1, 2026],
    },
    LTU: {
      teachers: [3, 0, 2026, 3, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [3, 0, 2026, 3, 2026],
    },
    LUX: {
      elec_trades: [0, null, 2026, 0, 2026],
      teachers: [3, 0, 2026, 3, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [3, 0, 2026, 3, 2026],
    },
    LVA: { teachers: [4, 0, 2026, 4, 2026], lawyers: [4, 0, 2026, 4, 2026] },
    MLT: { teachers: [3, 0, 2026, 3, 2026], lawyers: [3, 0, 2026, 3, 2026] },
    NLD: {
      teachers: [3, 0, 2026, 3, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [4, 0, 2026, 4, 2026],
    },
    NOR: {
      elec_trades: [0, null, 2026, 0, 2026],
      teachers: [3, 0, 2026, 3, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [3, 0, 2026, 3, 2026],
    },
    POL: {
      elec_trades: [0, null, 2026, 0, 2026],
      teachers: [3, 0, 2026, 3, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [3, 0, 2026, 3, 2026],
    },
    PRT: {
      teachers: [3, 0, 2026, 3, 2026],
      lawyers: [3, 0, 2026, 3, 2026],
      primary_teach: [3, 0, 2026, 3, 2026],
    },
    ROU: {
      teachers: [0, null, 2026, 0, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [0, null, 2026, 0, 2026],
    },
    SVK: {
      elec_trades: [0, null, 2026, 0, 2026],
      teachers: [4, 0, 2026, 4, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [4, 0, 2026, 4, 2026],
    },
    SVN: {
      teachers: [1, 0, 2026, 1, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [4, 0, 2026, 4, 2026],
    },
    SWE: {
      teachers: [3, 0, 2026, 3, 2026],
      lawyers: [4, 0, 2026, 4, 2026],
      primary_teach: [3, 0, 2026, 3, 2026],
    },
  }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'The highest level of the list begins at four years. It cannot say five',
    from.euRegulatedProfessions,
  )
    .own()
    .with(['value', 'off'], {
      AUT: { doctors: [4, 25] },
      BEL: { doctors: [4, 25] },
      BGR: { doctors: [4, 25] },
      CHE: { doctors: [4, 25] },
      CYP: { doctors: [4, 25] },
      CZE: { doctors: [4, 25] },
      DEU: { doctors: [4, 25] },
      DNK: { doctors: [4, 25] },
      ESP: { doctors: [4, 25] },
      EST: { doctors: [4, 25] },
      FIN: { doctors: [4, 25] },
      FRA: { doctors: [4, 25] },
      GRC: { doctors: [4, 25] },
      HRV: { doctors: [4, 25] },
      HUN: { doctors: [4, 25] },
      IRL: { doctors: [4, 25] },
      ISL: { doctors: [4, 25] },
      ITA: { doctors: [4, 25] },
      LIE: { doctors: [4, 25] },
      LTU: { doctors: [4, 25] },
      LUX: { doctors: [4, 25] },
      LVA: { doctors: [1, 400] },
      MLT: { doctors: [4, 25] },
      NLD: { doctors: [3, 67] },
      NOR: { doctors: [4, 25] },
      POL: { doctors: [4, 25] },
      PRT: { doctors: [4, 25] },
      ROU: { doctors: [4, 25] },
      SVK: { doctors: [4, 25] },
      SVN: { doctors: [4, 25] },
      SWE: { doctors: [4, 25] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'The level that the country reports to the Commission begins at the same number of years',
    from.euRegulatedProfessions,
  )
    .own()
    .with(['value', 'off'], {
      AUT: { nurses: [3, 0] },
      BEL: { nurses: [3, 0] },
      CHE: { nurses: [3, 0] },
      CZE: { nurses: [3, 0] },
      DEU: { nurses: [3, 0] },
      DNK: { nurses: [3, 0] },
      ESP: { nurses: [3, 0] },
      EST: { nurses: [3, 0] },
      FIN: { nurses: [3, 0] },
      LTU: { nurses: [3, 0] },
      LUX: { nurses: [3, 0] },
      MLT: { nurses: [3, 0] },
      NLD: { nurses: [3, 0] },
      POL: { nurses: [3, 0] },
      ROU: { nurses: [3, 0] },
      SVK: { nurses: [3, 0] },
      SVN: { nurses: [3, 0] },
      SWE: { nurses: [3, 0] },
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'The country is on the list of the Commission for this work, but its entry names no level of training',
  )
    .own()
    .of({ 'BGR FRA HRV HUN LIE NOR PRT': 'nurses' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Read in the law or in what the office in charge says of it. No second source was opened',
  )
    .own()
    .of({ 'BRA IND': every(2), CHN: 'nurses' }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Read again in the source, which gives this number.',
    from.braMedicine2014,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { BRA: { doctors: [6, 0, 2026, 6, 2026] } }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Read again in the source, which gives this number.',
    from.braHealthCourses2009,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { BRA: { nurses: [5, 0, 2026, 5, 2026] } }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Read again in the source, which gives this number.',
    from.chnNurses2008,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { CHN: { nurses: [3, 0, 2026, 3, 2026] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'The country reports a level that begins at four years: it asks for more than the common law, or counts more in',
    from.euRegulatedProfessions,
  )
    .own()
    .with(['value', 'off'], {
      CYP: { nurses: [4, -25] },
      GRC: { nurses: [4, -25] },
      IRL: { nurses: [4, -25] },
      ISL: { nurses: [4, -25] },
      ITA: { nurses: [4, -25] },
      LVA: { nurses: [4, -25] },
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'Read in the law or in what the office in charge says of it. No second source was opened',
  )
    .own()
    .of({
      'ETH GBR KEN MEX NGA TUR': every(4),
      IDN: every(2),
      JPN: 'teachers doctors nurses primary_teach',
    }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Read again in the source: it asks for a paper or a registration and names no number of years.',
    from.ethHealthExam,
  ).with(['value', 'year', 'saw', 'sawYear'], {
    ETH: { doctors: [0, 2026, 0, 2026], nurses: [0, 2026, 0, 2026] },
  }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Read again in the source, which gives this number.',
    from.gbrNursingStandards,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { GBR: { nurses: [3, 0, 2026, 3, 2026] } }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Read again in the source, which gives this number. It names the diploma four and not a number of years.',
    from.idnTeacherLaw,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    IDN: { teachers: [4, 0, 2026, 4, 2026], primary_teach: [4, 0, 2026, 4, 2026] },
  }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Read again in the source, which gives this number.',
    from.indMedicineFaq,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    IND: { doctors: [5.5, 0, 2026, 5.5, 2026] },
  }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The law itself, read at the legal database of the state',
  )
    .own()
    .of({ JPN: 'child_carers' }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Read again in the source: it asks for a paper or a registration and names no number of years. A newspaper that quotes the commission, not the rule itself.',
    from.kenTeacherRulesNews,
  ).with(['value', 'year', 'saw', 'sawYear'], {
    KEN: { teachers: [0, 2026, 0, 2026], primary_teach: [0, 2026, 0, 2026] },
  }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Read again in the source, which gives this number. The course of studies, not the act on doctors.',
    from.kenMedicineCurriculum,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { KEN: { doctors: [6, 0, 2026, 6, 2026] } }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Read again in the source: it asks for a paper or a registration and names no number of years.',
    from.mexProfessions,
  ).with(['value', 'year', 'saw', 'sawYear'], {
    MEX: {
      teachers: [0, 2026, 0, 2026],
      doctors: [0, 2026, 0, 2026],
      primary_teach: [0, 2026, 0, 2026],
    },
  }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Read again in the source: it asks for a paper or a registration and names no number of years.',
    from.mexNursingNorm,
  ).with(['value', 'year', 'saw', 'sawYear'], { MEX: { nurses: [0, 2026, 0, 2026] } }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Read again in the source, which gives this number.',
    from.ngaTeacherStandards,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    NGA: { teachers: [3, 0, 2026, 3, 2026], primary_teach: [3, 0, 2026, 3, 2026] },
  }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Read again in the source, which gives this number. That is four and a half years.',
    from.ngaMedicalStandards,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    NGA: { doctors: [4.5, 0, 2026, 4.5, 2026] },
  }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Read again in the source: it asks for a paper or a registration and names no number of years.',
    from.ngaNursingAct,
  ).with(['value', 'year', 'saw', 'sawYear'], { NGA: { nurses: [0, 2026, 0, 2026] } }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Our stand-in. No list of all states was found that we may read',
  )
    .own()
    .of({ USA: every(2) }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Read again in the source, which gives this number. At 30 units a year, which this page does not say. It is the law of one state and stands in for all.',
    from.usaCaliforniaNurses,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: { nurses: [1.9333333333333333, -3.3333333333333326, 2026, 2, 2026] },
  }),
];
