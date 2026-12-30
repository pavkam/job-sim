# Which central banks kept their money from rising with their rate near zero

Asked for by the model architect, for the rule on exchange rates. Script: `scripts/data/money_held_down.mjs`.

When a central bank's rate is near zero it can hardly make its money less attractive by cutting further. It can still sell its own money, which it can print without end, and buy that of others. The rule lets a country's money rise then, unless its bank has shown that it doesn't.

| Country | When | Highest rate in that time | Bought a year, share of GDP | Its own words |
| --- | --- | --- | --- | --- |
| Switzerland | March 2009 to June 2022 | 0.375% | 10.8% (IMF's estimate) | "to prevent any further appreciation of the Swiss franc" (2009), "in unlimited quantities" (2011) |
| Czechia | November 2013 to April 2017 | 0.05% | 11.8% | "to weaken the koruna" |
| Israel | July 2014 to January 2022 | 0.5% | 3.2% | "moderating the trend of shekel appreciation" |
| Japan | September 2010 to November 2011 | 0.1% | 3.0% | "causing the yen to appreciate unilaterally, so the exchange intervention was conducted" |

**No:** the dollar, the euro, the pound, the Swedish krona, the dollars of Australia, Canada and New Zealand, the won and the baht. Their rates were near zero for a year or longer, and they bought less than 1% of GDP a year. Sweden took the decision that would have let it buy, in January 2016. The euro's bank intervened in 2000 and 2011 only.

**No answer:** everyone else. Four of them had low rates and bought more than 1%, but we couldn't read why: Poland (4.1% a year in 2020 and 2021, and its bank's pages refuse programs), Peru (4.1%), Chile (2.9%) and Norway (1.9%).

## What we chose ourselves
- Near zero means at most 0.5%, a year or longer.
- "No" means less than 1% of GDP a year. The nearest are Australia, Canada and New Zealand, all below 0.6%, and the least of the four that did it bought 3.0%.

## What the numbers can't say
- **It is the past, not a promise.** Switzerland had stopped holding a fixed line in 2015, bought on until 2022, and then sold. In 2025, with its rate back at zero, it bought again, but little.
- **Japan** did far more from January 2003 to March 2004: 6.6% of GDP in 15 months. The list of rates we use has none for those years, because the bank then steered the amount of money and not a rate, so the shorter time is the record. There the finance ministry decides, and on a few days only.
- The IMF's estimates count all that changed the reserves but prices. For Czechia they are higher than what the bank published, since it also changed the money from the European Union.
- Denmark and Hong Kong aren't here. They tie their money to another and buy and sell to keep the tie, which `currency_arrangement` says.

## Checks
Japan: the ministry's own list, day by day, gives 2.4% a year against the IMF's 3.0%. Switzerland: the bank publishes its purchases since 2020, and for 2020 to the middle of 2022 they are 7.2% a year against the IMF's 9.0%. Israel: 2.5% estimated against 3.2% published.
