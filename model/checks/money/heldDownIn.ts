import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const heldDownIn: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The rate of the bank was near zero in every month between, by the list of the Bank for International Settlements',
  )
    .own()
    .of({ 'CHE CZE ISR JPN': every(2) }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The IMF’s table of purchases shows money bought in {a}{b}, the first month of the spell',
    from.imfInterventions,
  ).with(['value', 'off', 'year', 'saw', 'sawYear', 'a', 'b'], {
    CHE: { from: [2009, 0, 2009, 2009, 2009, 2009, '-03'] },
    CZE: { from: [2013, 0, 2013, 2013, 2013, 2013, -11] },
    ISR: { from: [2014, 0, 2014, 2014, 2014, 2014, '-07'] },
    JPN: { from: [2010, 0, 2010, 2010, 2010, 2010, '-09'] },
  }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The IMF’s table of purchases shows money bought in 2022-05, and sold in 2022-06, with which the spell ends',
    from.imfInterventions,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { CHE: { to: [2022, 0, 2022, 2022, 2022] } }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The IMF’s table of purchases shows money bought in {a}{b}, the last month of the spell',
    from.imfInterventions,
  ).with(['value', 'off', 'year', 'saw', 'sawYear', 'a', 'b'], {
    CZE: { to: [2017, 0, 2017, 2017, 2017, 2017, '-04'] },
    ISR: { to: [2022, 0, 2022, 2022, 2022, 2022, '-01'] },
    JPN: { to: [2011, 0, 2011, 2011, 2011, 2011, -11] },
  }),
];
