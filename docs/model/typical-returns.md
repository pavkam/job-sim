# Homes valued by a typical rent: an experiment

## In plain words

What a home is worth can be worked out from the rent it brings, less its upkeep. 31 places publish enough for that. Australia knows its rents and not its upkeep. 148 places know neither, and there house prices follow the share of people without work.

This experiment asks what would change if those 149 took a typical number. **No run does it by itself, no fact is added, and all 31 stay as they are.**

## The typical numbers

| | Middle value | From | Of these, estimates themselves |
| --- | ---: | --- | ---: |
| A year's rent, of what homes are worth | 3.886% | 32 places | 5 |
| A year's upkeep | 0.426% | 31 places | 12 |
| Upkeep without Poland, whose 3.053% is far above the rest | 0.402% | 30 places | 12 |

- Australia keeps its own rent of 2.446%. Only its upkeep is guessed.
- A typical rent misses by 1.2 percentage points in the usual case, upkeep by 0.2 ([how that was checked](../research/housing_inputs.md)). That was among places that publish, mostly rich and European. How far off it is elsewhere nobody knows.
- Where upkeep would take the whole rent, there is no result. With upkeep as in Poland that is so for Australia.
- No tax per unit of worth is made up, since this rule never reads one.

## What comes out

House prices at the end of the same story of machines taking over work, against its start. All 180 places were run on 2 January 2027.

| | Lowest of the 148 | Middle | Highest |
| --- | ---: | ---: | ---: |
| By employment, as now | −29.8% | −12.9% | −8.8% |
| By a typical rent and upkeep | −5.4% | −0.9% | 239.2% |
| The same without Poland in the upkeep | −5.4% | −0.9% | 238.3% |
| With upkeep as high as in Poland | −7.4% | −0.9% | 362.1% |

| | By employment | Typical | Without Poland | Upkeep as in Poland |
| --- | ---: | ---: | ---: | ---: |
| Australia | −24.4% | 13.1% | 13.1% | no result |
| South Korea | −14.6% | 8.8% | 8.8% | 9.3% |
| Norway | −25.1% | 13.3% | 13.3% | 14.1% |
| India | −11.3% | 13.9% | 13.9% | 14.7% |

- **The choice of the rule decides, not the choice of the number.** By rents, prices end higher in all 149 places. Leaving Poland out moves nobody by more than one percentage point, and all but 7 by less than a tenth of one.
- **Interest rates drive it.** In the story real rates fall, and a home that yields 3.5% after upkeep is then worth more. In South Korea rents take 0.4% off the price and rates add 9%. In Georgia rents take 5% and rates add 244%. In 20 places prices end over a quarter higher, in Georgia, Moldova and Ukraine about three times as high. A yield from mostly richer countries is unlikely to fit there, so those results mean little.
- How much 1% of rent for good moves the price: rent over what is left after upkeep. That is 1.12 for the typical numbers and 4.67 with upkeep as in Poland.

So we don't fill these gaps. What would help is the rent and the upkeep of more places, above all outside Europe.

## Why three estimates rise so far

These are sensitivity tests with borrowed returns. They do not support a price forecast. The assumed annual yield after upkeep is 3.4593%. In these runs the expected decline in the real rate is larger over most or all of the horizon. That makes the discount rate negative. A payment expected many years from now then carries more weight than the same payment today.

| Country | Months valued | Months with negative discount rate | Average change in real rate | Rent contribution | Further change from rates | Combined |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Georgia | 365 | 365 | −5.52 points | −5.15% | +244.32% | +239.17% |
| Moldova | 326 | 326 | −5.97 points | −6.45% | +239.41% | +232.96% |
| Ukraine | 360 | 312 | −4.82 points | −3.35% | +188.50% | +185.16% |

The experiment lets the change in rent fade out. At the end it assumes a home is again worth its initial price. Keeping rent flat throughout would give changes of +250.79%, +247.28% and +191.82%. The [check](../../src/engine/proofs/typicalReturns.test.ts) works forward through each payment and the final sale, dividing the annual rate by twelve. It reproduces the backward calculation. All monthly divisors remain positive. No permanent rent increase or extra home tax explains these changes. With no local yield, keep the ordinary employment rule.

## In the code

[`typicalReturns`](../../src/engine/model/typicalReturns.ts) takes the middle values and [`withTypicalReturns`](../../src/engine/model/typicalReturns.ts) makes a copy of a country with them, each marked as estimated. What homes are worth comes from [`homesOf`](../../src/engine/model/homeWorth.ts), which is unchanged. [A trial](../../src/engine/proofs/typicalReturnsTrial.test.ts) makes the table for the 148 again.
