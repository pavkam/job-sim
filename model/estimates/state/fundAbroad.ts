/** Share of the state's funds invested abroad. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const fundAbroad = {
  ARE: estimated(
    share(0.7846),
    method.fundAbroadRead,
    from.ifswfAre.at(
      'Principle 2: "ADIA, as a matter of practice, generally does not invest in the UAE"',
      2025,
      'At least this much: the first of its two funds has 1,100 of 1,402 billion dollars, as the US State Department reports them. The second invests at home as well.',
    ),
  ),
  KAZ: estimated(
    share(1),
    method.fundAbroadRead,
    from.kazAssets2026.at(
      'Text: "63.9 billion US dollars of currency portfolio assets"',
      2026,
      "Our size of the fund, 66.9 billion dollars in October 2026, is this part in foreign money. The state's bonds, shares, loans and deposits abroad were 63 billion at the end of 2025, about as much.",
    ),
  ),
  KWT: estimated(
    share(1),
    method.fundAbroadRead,
    from.ifswfKwt.at(
      'Principle 18: "FGF consists of investments outside Kuwait"',
      2022,
      'Future Generations Fund, by far the larger of the two. The other also holds things at home, and nobody publishes how much. So the true share is a little lower.',
    ),
  ),
  TLS: estimated(
    share(0.95),
    method.fundAbroadRead,
    from.ifswfTls.at(
      'Principle 2: "The Petroleum Fund\'s assets are invested primarily overseas"; "subject to a 5% exposure limit"',
      2025,
      'At least this much: up to 5% may be in oil projects, at home or abroad.',
    ),
  ),
} satisfies ByCountry;
