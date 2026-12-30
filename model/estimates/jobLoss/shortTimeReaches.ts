/** Share of workers where the law on shorter hours holds. Without a number it holds for all. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const shortTimeReaches = {
  USA: estimated(
    share(0.5294),
    method.shortTime,
    from.fedShortTime.at(
      '"The number of states with STC programs has remained unchanged at 27"',
      2026,
      '27 of 50 states and the capital, as if all had the same number of workers. Count of 2020',
    ),
  ),
} satisfies ByCountry;
