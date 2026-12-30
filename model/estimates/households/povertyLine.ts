/** Societal poverty line of the World Bank for one person, in market dollars. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'dollars a year',
  from.wbPipLine,
  'PIP pip endpoint, year {year}, fill_gaps, column spl: 6.211 international dollars of 2021 a day',
  {
    error: noneKnown,
    note: '6.21 a day in international dollars of 2021. The newest survey is of 2023, and the World Bank carries it on to {year}. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    method: method.povertyLineGdp,
  },
);

export const povertyLine = {
  PSE: list.of(1683, 2025),
  SLE: list.of(306.2, 2025, {
    at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.148 international dollars of 2021 a day',
    note: '3.15 a day in international dollars of 2021. The newest survey is of 2018, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
  }),
  VEN: list.of(1422, 2025, {
    at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 8.536 international dollars of 2021 a day',
    note: '8.54 a day in international dollars of 2021. The newest survey is of 2006, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
  }),
} satisfies ByCountry;
