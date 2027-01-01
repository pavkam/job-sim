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

**A more recent decision in Nigeria.** The [central bank, communiqué 165](https://www.cbn.gov.ng/Out/2026/CCD/MPC%20Communique%20No%20165%20of%20November%202026.pdf) kept the policy rate at 23% on 23–24 November 2026. Inflation over the year to October was 14.06%. The [BIS release](https://data.bis.org/topics/CBPOL) was updated on 23 December. A release date alone says nothing about the day a new rate took effect.

## How far loans follow

For each country with both series since 2014 we compare how much the two rates changed over twelve months. South Africa and the USA pass on all of it, Romania 0.8, Nigeria 0.4, Rwanda and Congo nearly nothing.

It measures what happened and not a law. Loans in it are of all kinds and lengths, as each country reports them. Where loans follow later than a year it is too low. In Brazil, Chile and Trinidad and Tobago it is above 1: the rate on loans moved more than the central bank's. In Azerbaijan and Tanzania it went the other way, and we take 0. In 12 countries the number since 2020 differs by more than 0.2 from the whole time, and their check says so.

## What such rates did in two slumps

A test for the [rule on banks without a goal](../model/managed-money.md), held apart: no number of the rule comes from here. Read on 31 December 2026.

| | The rate, from its highest to its lowest | Change, as a part of itself | Growth of GDP | Rise in prices |
| --- | --- | ---: | --- | --- |
| China, 2008 | 7.47% in August, 5.31% in December | -29% | 14.2% in 2007, 9.7% in 2008, 9.4% in 2009 | 4.8%, 5.9%, -0.7% |
| China, 2020 | 4.15% in January, 3.85% in April | -7% | 6.1% in 2019, 2.3% in 2020 | 2.9%, 2.4% |
| Nigeria, 2020 | 13.5% in March, 11.5% in September | -15% | 2.2% in 2019, -6.4% in 2020 | 11.4%, 13.2% |
| Argentina, 2020 | 55% in December 2019, 36% in October | -35% | -2.0% in 2019, -9.9% in 2020 | 54%, 42% |

China stayed at 5.31% until October 2010 and then raised its rate twice, to 5.81%, while GDP grew by 10.6% and prices by 3.2%.

- **Sources.** China and Argentina: the Bank for International Settlements, data set WS_CBPOL, end of month. Nigeria: the [decisions of its central bank](https://www.cbn.gov.ng/MonetaryPolicy/decisions.html). Growth and prices: World Bank, NY.GDP.MKTP.KD.ZG and FP.CPI.TOTL.ZG.
- **China's is the rate on a loan for a year**, not one at which the bank lends to banks: until August 2019 the official one, since then the Loan Prime Rate, by the notes of the data set.
- **Argentina's rate changed its kind** in January 2020, and in 2009 too, so its years 2008 to 2010 say nothing.
- **Four cases are few**, and they differ in more than the slump: Argentina's prices doubled in these two years.
- **Not here:** Pakistan, whose bank has a full list but turns programs away. Nigeria before 2016, Bangladesh and the others: we found no list of their own that a program can read.
