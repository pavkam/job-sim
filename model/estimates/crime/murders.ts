/** Homicides in a year. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'per 100,000',
  from.wbWdiHomicide,
  'median of 15 countries with the same region and income level: BFA BDI CAF ERI ETH GNB LBR MWI MOZ NER RWA SLE SSD SDN UGA',
  { error: noneKnown, note: note.homicideRate, method: method.gapMedianPeers },
);

const shared = list.of(4.872, 2023, {
  at: 'median of 15 countries with the same region and income level: AGO BEN CMR SWZ GHA KEN LSO MRT NAM NGA STP SEN TZA ZMB ZWE',
  note: note.homicideRate2,
});

export const murders = {
  CIV: shared,
  COD: list.of(4.418, 2023),
  COG: shared,
  COM: shared,
  DJI: list.of(1.975, 2023, {
    at: 'median of 6 countries with the same region and income level: EGY LBN MAR PAK TUN PSE',
    note: 'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, lower middle income).',
  }),
  GAB: list.of(9.181, 2022, {
    at: 'median of 4 countries with the same region and income level: BWA CPV MUS ZAF',
    note: 'No published figure for this country. Estimated from similar countries (Sub-Saharan Africa, upper middle income).',
  }),
  GIN: shared,
  GMB: list.of(4.418, 2023),
  LAO: list.of(3.734, 2023, {
    at: 'median of 7 countries with the same region and income level: KHM KIR MMR PNG SLB TLS VUT',
    note: 'No published figure for this country. Estimated from similar countries (East Asia & Pacific, lower middle income).',
  }),
  LBY: list.of(1.768, 2023, {
    at: 'median of 4 countries with the same region and income level: DZA IRN IRQ JOR',
    note: 'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, upper middle income).',
  }),
  MDG: list.of(4.418, 2023),
  MLI: list.of(4.418, 2023),
  SOM: list.of(4.418, 2023),
  TCD: list.of(4.418, 2023),
  TGO: shared,
} satisfies ByCountry;
