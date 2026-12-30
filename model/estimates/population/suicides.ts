/** Suicides in a year. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'per 100,000',
  from.wbWdiSuicide,
  'median of 6 countries with the same region and income level: AUS BRN JPN KOR NZL SGP',
  { error: noneKnown, note: note.suicideRate, method: method.gapMedianPeers },
);

export const suicides = {
  GUM: list.of(12.5, 2021),
  HKG: list.of(12.5, 2021),
  MAC: list.of(12.5, 2021),
  NCL: list.of(12.5, 2021),
  PYF: list.of(12.5, 2021),
} satisfies ByCountry;
