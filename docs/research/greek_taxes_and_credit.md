# Greece from 2009 to 2013

The [crisis comparison](../../src/engine/compare.ts) accepts annual changes **relative to the starting tax rate** on consumption, customs, pay or profits. It also accepts the **share of desired spending that can get finance** for companies or homes. Here is what can be checked against those inputs as of 1 January 2027.

## What was adopted and what it was expected to raise

- **2009.** The [IMF's update on Greece](https://www.elibrary.imf.org/view/journals/002/2009/244/article-A003-en.xml) puts the gross yield of an extra package at 0.8% of GDP, including 0.5 points in one-off measures. The package covered several instruments. Its gross yield cannot be applied permanently to wages.
- **2010.** The [Commission, August, p. 4](https://ec.europa.eu/economy_finance/economic_governance/sgp/pdf/30_edps/communication_to_the_council/2010-08-19_el_communication_en.pdf#page=4) estimates €1.25 billion in additional revenue from the **6 May** package alone, including VAT and excise changes. It also includes expenditure cuts and has an effect in the following year. This was one of several packages.
- **2011.** The [Commission's earlier budget review, table 6](https://ec.europa.eu/economy_finance/publications/occasional_paper/2010/pdf/ocp72_en.pdf#page=20) projected €7.98 billion of revenue measures for 2011 including €1.30 billion carried over from prior decisions. Later packages changed the plan. Adding every review together would count earlier decisions repeatedly.
- **2011–12.** [The March 2012 review, table 9](https://ec.europa.eu/economy_finance/publications/occasional_paper/2012/pdf/ocp94_en.pdf#page=33) reassesses the June and October 2011 agreements. Its February estimate for **tax policy** is €3.207 billion for 2011 and €11.895 billion for 2012. The latter is the year's projected yield, including the continuing effect of those agreements. The table excludes the measures adopted in February 2012. Its larger totals also include public pay and investment.
- **2013.** [The December 2012 programme, p. 37](https://ec.europa.eu/economy_finance/publications/occasional_paper/2012/pdf/ocp123_en.pdf#page=37) targeted €1.668 billion from tax and administration changes in 2013. [The later review](https://ec.europa.eu/economy_finance/publications/occasional_paper/2014/pdf/ocp192_en.pdf#page=40) confirms income tax reform early in 2013 and code changes that July. An adoption date alone cannot establish that year's yield.

## Recorded outcomes

Millions of euros at current prices. [Eurostat government tax receipts](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_taxag?lang=en&freq=A&geo=EL&unit=MIO_EUR&sector=S13&sinceTimePeriod=2008&untilTimePeriod=2014), general government, D2 + D5 + D91, exclude social contributions. Each year's sum equals the reported total and the sum of the corresponding receipts in [the main accounts](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_main?lang=en&freq=A&geo=EL&unit=MIO_EUR&sector=S13&sinceTimePeriod=2008&untilTimePeriod=2014). These are two presentations of the same national accounts. They record accrued taxes, which can differ from cash collected.

| Year | Production and import taxes | Current income and wealth taxes | Capital taxes | Total tax | Government consumption |
| --- | ---: | ---: | ---: | ---: | ---: |
| 2008 | 30413 | 19640 | 614 | 50667 | 50189 |
| 2009 | 27826 | 20292 | 524 | 48642 | 55563 |
| 2010 | 28454 | 18682 | 250 | 47386 | 50342 |
| 2011 | 27971 | 19102 | 250 | 47323 | 45008 |
| 2012 | 27203 | 20680 | 161 | 48044 | 42009 |
| 2013 | 26615 | 18934 | 162 | 45711 | 37366 |

From 2011 to 2012 receipts rose by €721 million. Neither that change nor its difference from the projected yield identifies the effect of policy. The tax base was shrinking. Changing compliance and payment dates also affect the result. The existing [purchases series](../../model/past/crisisStateBuys.ts) includes government consumption and investment in volume terms. Exclude these from any tax shock.

## How much lending changed

[ECB BSI, end-December outstanding amounts](https://data-api.ecb.europa.eu/service/data/BSI/M.GR.N.A.A20+A22.A.1.U6.2240+2250.Z01.E?startPeriod=2007-12&endPeriod=2014-12&format=csvdata) and [transactions summed over twelve months](https://data-api.ecb.europa.eu/service/data/BSI/M.GR.N.A.A20+A22.A.4+5+6+7.U6.2240+2250.Z01.E?startPeriod=2007-12&endPeriod=2014-12&format=csvdata), millions of euros rounded after summing. The series cover domestic loans to non-financial corporations (A20, 2240) and household loans for house purchase (A22, 2250). They exclude the central bank.

| Year | Company balance | Company net flow | Housing balance | Housing net flow |
| --- | ---: | ---: | ---: | ---: |
| 2008 | 100295 | 13492 | 65132 | 1473 |
| 2009 | 91534 | −7710 | 67583 | 2551 |
| 2010 | 116077 | 4446 | 79400 | 3254 |
| 2011 | 112773 | −3595 | 77321 | −2267 |
| 2012 | 100669 | −10209 | 74268 | −3752 |
| 2013 | 96574 | −2476 | 70685 | −3178 |

In 2010 company balances rose €24.543 billion but transactions amounted to €4.446 billion. The [Bank of Greece's statistical notes](https://www.bankofgreece.gr/BogEkdoseis/sdos201407-08.pdf#page=12) explain the June change in accounting for securitised loans. [The December release](https://www.bankofgreece.gr/en/news-and-media/press-office/news-list/news?announcement=70edf1e2-d9cf-4e24-b17e-fe07122363f6) also records sector reclassifications. Its broader credit totals need not match these loans.

Net lending subtracts repayments and depends on both demand and supply. Even a negative net flow is compatible with every new application being funded. Leave the financing shares empty. Use applications, requested amounts and approvals for the relevant borrowers if those become available. A housing financing path would replace the observed building path in this test. Counting both would duplicate part of the contraction.
