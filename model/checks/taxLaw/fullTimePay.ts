import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const fullTimePay: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Average pay of all employees is another number (average_pay): it counts part-time work and the state',
  )
    .own()
    .of({
      'AUS AUT BEL CAN CHE CHL COL CRI CZE DEU DNK ESP EST FIN FRA GBR GRC HUN IRL ISL ISR ITA JPN KOR LTU LUX LVA MEX NLD NOR NZL POL PRT SVK SVN SWE TUR USA':
        'whole',
    }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'OECD single average wage WGE in local money over the same year’s World Bank PA.NUS.FCRF.',
    from.oecdTaxSteps,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    AUS: [70022, 0, 2025, 70022, 2025],
    AUT: [71250, 0, 2025, 71250, 2025],
    BEL: [70452, 0, 2025, 70452, 2025],
    CAN: [66090, 0, 2025, 66090, 2025],
    CHE: [121145, 0, 2025, 121145, 2025],
    CHL: [14928, 0, 2025, 14928, 2025],
    COL: [7782, 0, 2025, 7782, 2025],
    CRI: [20537, 0, 2025, 20537, 2025],
    CZE: [26723, 0, 2025, 26723, 2025],
    DEU: [75370, 0, 2025, 75370, 2025],
    DNK: [81106, 0, 2025, 81106, 2025],
    ESP: [36926, 0, 2025, 36926, 2025],
    EST: [28931, 0, 2025, 28931, 2025],
    FIN: [62671, 0, 2025, 62671, 2025],
    FRA: [51939, 0, 2025, 51939, 2025],
    GBR: [73712, 0, 2025, 73712, 2025],
    GRC: [30015, 0, 2025, 30015, 2025],
    HUN: [23944, 0, 2025, 23944, 2025],
    IRL: [68090, 0, 2025, 68090, 2025],
    ISL: [96803, 0, 2025, 96803, 2025],
    ISR: [60760, 0, 2025, 60760, 2025],
    ITA: [41351, 0, 2025, 41351, 2025],
    JPN: [38107, 0, 2025, 38107, 2025],
    KOR: [39896, 0, 2025, 39896, 2025],
    LTU: [32175, 0, 2025, 32175, 2025],
    LUX: [87963, 0, 2025, 87963, 2025],
    LVA: [24092, 0, 2025, 24092, 2025],
    MEX: [11416, 0, 2025, 11416, 2025],
    NLD: [78001, 0, 2025, 78001, 2025],
    NOR: [77117, 0, 2025, 77117, 2025],
    NZL: [48295, 0, 2025, 48295, 2025],
    POL: [28118, 0, 2025, 28118, 2025],
    PRT: [27407, 0, 2025, 27407, 2025],
    SVK: [22137, 0, 2025, 22137, 2025],
    SVN: [34053, 0, 2025, 34053, 2025],
    SWE: [56722, 0, 2025, 56722, 2025],
    TUR: [21116, 0, 2025, 21116, 2025],
    USA: [73520, 0, 2025, 73520, 2025],
  }),
  check(
    'source_reread',
    'no_second_source',
    'job-shock-dev',
    '2027-01-02',
    'The pay point and the exchange rate of the year were read again',
  )
    .own()
    .of({ CYP: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'The 2025 gross pay of the modelled single worker without children at 100% in earn_nt_net divided by the World Bank annual rate for Cyprus.',
    from.eurostatAverageWorker,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { CYP: [39201, 0, 2025, 39201, 2025] }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Average pay of all employees is another number (average_pay)',
  )
    .own()
    .of({ ROU: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Eurostat 2025. Annual wage for a single childless worker in lei, divided by the World Bank annual exchange rate.',
    from.eurostatAverageWorker,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { ROU: [26757, 0, 2025, 26757, 2025] }),
  check(
    'source_reread',
    'no_second_source',
    'job-shock-lead',
    '2027-01-01',
    'The four earnings figures and the annual currency conversion were read again. They are a proxy for full-time pay.',
  )
    .own()
    .of({ ZAF: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'job-shock-research',
    '2027-01-01',
    'The four observations, annual total and conversion agree. The survey includes part-time jobs.',
  ).of({ ZAF: 'whole' }),
];
