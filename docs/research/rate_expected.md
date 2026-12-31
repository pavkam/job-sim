# What was expected of the rate, and what came

31 December 2026. Test data only: no number here feeds the engine. The rule that it tests ([how people learn that a rate stays](../model/expected-path.md#how-people-learn-that-a-rate-stays)) was written before. All years: `node scripts/data/rate_expected.mjs`.

## In short
- **In Japan the rate was expected back for twenty years, and it didn't come.** Every single year from 1987 to 2015, the rate that bonds promised for five years later was too high.
- **The error got smaller the longer it lasted,** from 4.5 points in 1995 to 2.2 in 2000, 1.5 in 2005, 1.2 in 2010 and 0.4 in 2015.
- **It didn't shrink evenly.** From 2003 to 2007, when the economy recovered and the central bank raised its rate, people expected more of a rise again.
- **In the euro area it went the same way, and faster.** Five years ahead bonds were 4.2 points too high in 2009, 2.1 in 2014 and 0.9 in 2016.
- **At the end people had learned too much.** In 2020 and 2021 almost nobody expected the rates of 2022 and 2023.

So the rule is right in its direction: wrong the same way each year, and less so with time. Whether its speed is right, only a run beside these numbers can say.

## Japan: the rate for one year, in percent
| Year | Rate then | Expected for 2 years later | Came | Expected for 5 years later | Came | Rise expected within 5 years |
| --- | --- | --- | --- | --- | --- | --- |
| 1991 | 6.54 | 6.35 | 2.67 | 6.91 | 0.52 | 0.4 |
| 1993 | 2.67 | 3.51 | 1.04 | 5.20 | 0.42 | 2.5 |
| 1995 | 1.04 | 2.63 | 0.48 | 4.83 | 0.33 | 3.8 |
| 1998 | 0.42 | 1.02 | 0.33 | 1.93 | 0.02 | 1.5 |
| 2000 | 0.33 | 0.98 | 0.02 | 2.21 | 0.03 | 1.9 |
| 2003 | 0.02 | 0.42 | 0.03 | 1.12 | 0.60 | 1.1 |
| 2005 | 0.03 | 0.60 | 0.69 | 1.60 | 0.13 | 1.6 |
| 2010 | 0.13 | 0.32 | 0.11 | 1.18 | 0.00 | 1.0 |
| 2013 | 0.09 | 0.17 | 0.00 | 0.68 | -0.14 | 0.6 |
| 2015 | 0.00 | 0.04 | -0.19 | 0.19 | -0.16 | 0.2 |
| 2020 | -0.16 | -0.16 | -0.10 | -0.15 | 0.65 | 0.0 |

## Euro area: the rate for three months, in percent
| Year | Rate then | Expected for 2 years later | Came | Expected for 5 years later | Came | Rise expected within 5 years |
| --- | --- | --- | --- | --- | --- | --- |
| 2009 | 0.68 | 2.61 | 0.68 | 4.30 | 0.06 | 3.6 |
| 2012 | 0.05 | 0.62 | 0.06 | 2.50 | -0.76 | 2.5 |
| 2014 | 0.06 | 0.19 | -0.62 | 1.46 | -0.62 | 1.4 |
| 2016 | -0.62 | -0.57 | -0.65 | 0.17 | -0.68 | 0.8 |
| 2018 | -0.65 | -0.37 | -0.63 | 0.70 | 3.19 | 1.4 |
| 2020 | -0.63 | -0.75 | 0.02 | -0.49 | 2.04 | 0.1 |

**Forecasters**, asked by the ECB in the first quarter for its mean rate of the next year:

| Year forecast | 2012 | 2013 | 2014 | 2015 | 2016 | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Expected | 1.72 | 1.05 | 0.78 | 0.43 | 0.11 | 0.11 | 0.00 | 0.24 | 0.35 | -0.01 | 0.01 | 0.11 |
| Came | 0.88 | 0.55 | 0.16 | 0.05 | 0.01 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.57 | 3.80 |

## What the numbers can't say
- **A bond's rate isn't a pure forecast.** It also pays for the risk that rates change, more so for later years. Part of the error is that pay, and part of its fall may be the central banks' own buying of bonds. We didn't take it off, since every way to do so is a model of its own. The survey has no such part, and it says the same for the euro area one year ahead.
- **For Japan we found no survey that we may read.** Such surveys are sold.
- **Two moneys are two cases.** They give a direction, not a speed that could be measured. So no number of the rule may be set by them.
- The two tables use two kinds of rate (one year, three months). Compare each with itself.

## Sources
Read on 31 December 2026.
- Created by us by editing “Interest Rate”, yields of state bonds since 1974 (Ministry of Finance, Japan, https://www.mof.go.jp/english/policy/jgbs/reference/interest_rate/historical/jgbcme_all.csv), PDL1.0 (https://www.digital.go.jp/en/resources/open_data/public_data_license_v1.0). The means of years and the rates for later years are our own calculation.
- ECB Data Portal: yield curve of the safest state bonds (`YC`, `G_N_A`, `IF_1Y` to `IF_10Y`, `SR_3M`), Survey of Professional Forecasters (`SPF`, `ASSU.IR`), rate of the main loans to banks (`FM`, `MRR_FR`, and `MRR_MBR` for 2000 to 2008).
