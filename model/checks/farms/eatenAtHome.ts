import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const eatenAtHome: readonly Check[] = [
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The survey before it',
    from.faoRulis,
  )
    .own()
    .with(['value', 'off', 'year'], {
      ARM: [0.08, 3.9, 2012],
      ECU: [0.325, -2.99, 2006],
      ETH: [0.327, -2.39, 2014],
      GEO: [0.422, 4.46, 2020],
      GTM: [0.66, -2.51, 2011],
      MEX: [0.511, -2.48, 2020],
      MNG: [0.423, 12.8, 2018],
      PAK: [0.07, 1.45, 2016],
      PER: [0.331, 12.2, 2010],
    }),
  check(
    'source_reread',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'The same number in the table of the FAO, for the newest survey of the whole country. It is about crops only, and about farm households.',
    from.faoRulis,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    ARM: [0.077, 0, 2013, 0.077, 2013],
    BEN: [0.38099998, -0.000005249343826285724, 2019, 0.381, 2019],
    BFA: [0.51099998, -0.000003913894319751421, 2019, 0.511, 2019],
    BGD: [0.455, 0, 2010, 0.455, 2010],
    CIV: [0.16899999999999998, -1.1102230246251565e-14, 2019, 0.169, 2019],
    CMR: [0.37900002, 0.000005277044845541923, 2014, 0.379, 2014],
    ECU: [0.335, 0, 2014, 0.335, 2014],
    ETH: [0.335, 0, 2016, 0.335, 2016],
    GEO: [0.40400002, 0.0000049504950361267674, 2021, 0.404, 2021],
    GHA: [0.58700001, 0.0000017035775234930384, 2017, 0.587, 2017],
    GNB: [0.29100000000000004, 2.220446049250313e-14, 2019, 0.291, 2019],
    GTM: [0.67699997, -0.000004431314626351934, 2014, 0.677, 2014],
    IRQ: [0.096, 0, 2012, 0.096, 2012],
    KEN: [0.54799999, -0.0000018248175304158565, 2005, 0.548, 2005],
    MEX: [0.52400002, 0.000003816793880950797, 2022, 0.524, 2022],
    MLI: [0.475, 0, 2019, 0.475, 2019],
    MNG: [0.375, 0, 2019, 0.375, 2019],
    MWI: [0.55700001, 0.0000017953321274077894, 2020, 0.557, 2020],
    NER: [0.6709999799999999, -0.000002980625946058524, 2019, 0.671, 2019],
    NIC: [0.735, 0, 2014, 0.735, 2014],
    NPL: [0.72800003, 0.00000412087912682324, 2011, 0.728, 2011],
    PAK: [0.069, 0, 2019, 0.069, 2019],
    PER: [0.295, 0, 2020, 0.295, 2020],
    SLE: [0.43599998, -0.000004587155966184753, 2018, 0.436, 2018],
    TGO: [0.375, 0, 2019, 0.375, 2019],
    TLS: [0.745, 0, 2008, 0.745, 2008],
    TZA: [0.58900002, 0.0000033955857459133654, 2019, 0.589, 2019],
    VNM: [0.58299999, -0.0000017152658515762198, 2010, 0.583, 2010],
    ZAF: [0.86, 0, 2015, 0.86, 2015],
  }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Between 0 and 1. There is one survey only, and no other publisher has it for this country',
  )
    .own()
    .of({ 'BEN BGD CMR GNB IRQ KEN MLI NER NIC NPL TGO TLS TZA VNM ZAF': 'whole' }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'The survey before it. So far apart that either the questions or the harvest changed: take the number as rough',
    from.faoRulis,
  )
    .own()
    .with(['value', 'off', 'year'], {
      BFA: [0.119, -76.7, 2014],
      CIV: [0.441, 161, 2008],
      GHA: [0.4, -31.9, 2013],
      MWI: [0.666, 19.6, 2017],
      SLE: [0.544, 24.8, 2011],
    }),
];
