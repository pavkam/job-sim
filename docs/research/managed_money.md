# Central banks without an inflation target or a fixed exchange rate

Facts for the 42 countries whose `monetary_regime` is "none". Written on 30 December 2026. Script: `scripts/data/managed_money.mjs`.

| Fact | For | Which rule reads it |
| --- | --- | --- |
| `currency_arrangement` | 195 places | How far the exchange rate gives way when money flows out |
| `managed_against` | the 42, and 15 with an inflation target | Which currency it is held close to, so whose rate and prices come in |
| `policy_steers` | the 42 | Whether the central bank moves a rate, or the amount of money |
| `policy_rate` | 18 more countries | Where the central bank's rate starts |
| `loan_rate_follows` | see the note below | How much of a change of that rate reaches people who borrow |
| `inflation_this_year` | 193 places | How fast prices rise at the start |

## What they do

The IMF's table answers the first three. Its notes mark which currency each country follows in fact: 23 of the 42 follow the dollar, Tunisia the euro and Samoa a basket. For 17 it marks none. We compared this with how the currencies moved in the last three years:

- **Pakistan.** The IMF names no currency, but the rupee moved only 0.11% in a typical month against the dollar, around its trend. The list of Ilzetzki, Reinhart and Rogoff calls it a peg in fact. The check is marked as open.
- **Armenia.** The IMF names the euro. The dram stayed closer to the dollar. Open too.
- **Algeria.** The IMF names the dollar, the other list the euro. The dinar moved less against the dollar.
- **Afghanistan and Venezuela** were classified as of April 2021, Syria as of April 2017.

## The central bank's rate

14 rates come from the central bank's own page, 4 from the IMF's monthly series. Seven more of the 42, such as Nigeria, were read from that series in `economy_policy_rate_anchor.mjs`. For Bolivia, Malawi, Rwanda and Vanuatu the IMF has only the discount rate, at which the central bank lends to banks; it can stand above the rate that it steers with. The IMF files a rate of 4% for Bangladesh that hasn't moved for years. The bank steers with 9.5%.

15 of the 42 have no rate: Afghanistan, Haiti, Liberia, Madagascar, Mauritania, Samoa, Seychelles, Somalia, South Sudan, Sudan, Suriname, Tonga, Venezuela, Yemen and Zimbabwe. Some have one that we couldn't read: Madagascar's page didn't answer, and those of Mauritania and Suriname refuse programs.

## How far loans follow

For each country with both series since 2014 we compare how much the two rates changed over twelve months. South Africa and the USA pass on all of it, Romania 0.8, Nigeria 0.4, Rwanda and Congo nearly nothing.

It measures what happened and not a law. Loans in it are of all kinds and lengths, as each country reports them. Where loans follow later than a year it is too low. In Brazil, Chile and Trinidad and Tobago it is above 1: the rate on loans moved more than the central bank's. In Azerbaijan and Tanzania it went the other way, and we take 0. In 12 countries the number since 2020 differs by more than 0.2 from the whole time, and their check says so.
