# What central banks are told to aim for

The IMF sorts central banks by what they do with their rate and their money. That leaves open what the law tells them, who has the last word, and
what a bank says about itself. We read that in the laws and on the banks' own pages. Written on 31 December 2026. No run reads these facts yet.

| Fact | For | Script |
| --- | --- | --- |
| `bank_aim_by_law`: prices first, prices, the worth of the money, or several aims at once | 15 countries | `bank_laws.mjs` |
| `bank_price_target`: the rise in prices that a bank itself names as its goal, where the IMF's list has none | Tajikistan, Kyrgyz Republic, Gambia | `bank_laws.mjs` |
| `price_goal`: the rise in prices that the government or parliament wants | China, Vietnam, Belarus, Laos | `bank_laws.mjs` |
| `bank_decided_by` and `bank_moves`: who has the last word, and whether the bank moves a rate, an amount of money or both | 3 and 4 countries | `bank_laws.mjs` |
| `money_aim`: whether the exchange rate is held by law, by a promise, steered, or left to the market | 86 places | `money_aim.mjs` |
| `money_may_leave`: whether people and companies may take money out: [only with a yes, up to a sum, for lack of dollars hardly, or freely](money_leaving.md) | 22 countries | `money_may_leave.mjs` |
| `basket_weight`: which currencies a basket is made of | Morocco, Botswana | `currency_mixes.mjs` |

## What we found

- **Three banks name a goal for prices though the IMF doesn't count them among those that have one.** Tajikistan 5%, the Kyrgyz Republic 5 to 7%
  (we take the middle), and Gambia 5%. We keep the IMF's kind and the bank's own word as two records and don't overwrite one with the other.
- **In China the government has to agree** to the amount of money, the rate and the exchange rate. The law of 2003 names the worth of the money as
  the aim, and growth through it. A changed law comes into force on 1 April 2027. We haven't read its text.
- **A government's goal is not the bank's.** Belarus and Laos want prices to rise by no more than 7%, Vietnam's parliament by about 4.5%, China's
  government by about 2%. What people expect is a third thing. None of these stands in `inflation_target`, which a run reads as what people expect.
- **Morocco holds its money to 60% euro and 40% dollar**, Botswana to half rand and half the drawing rights of the IMF, which are a basket themselves.

- [Iceland's central bank](https://cb.is/monetary-policy/inflation-target/) aims for a 2.5% annual rise in consumer prices on average. [Kazakhstan's](https://nationalbank.kz/en/page/policy_framework) has aimed for inflation close to 5% over the medium term since 2023.
- [Banco de México's report for January–March 2026](https://www.banxico.org.mx/TablasWeb/informes-trimestrales/enero-marzo-2026/CF98BFC7-DA76-4F79-B57F-D306709E18E7.html) includes informal employment. The seasonally adjusted three-month average for March was 54.96%, with a trend value of 54.95%. This shows the bank can see the aggregate. It does not identify which informal workers lost a formal job.

[Which informal workers can a central bank count?](informal_workers_at_banks.md) compares what the statistics offices publish and what the banks use in Mexico, Brazil, India, Thailand and Korea.

## When a bank acts and when borrowers feel it

Take the [WHO declaration of 30 January 2020](https://www.who.int/Europe/emergencies/situations/covid-19) as a common starting date. The [UK](https://www.bankofengland.co.uk/news/2020/march/boe-measures-to-respond-to-the-economic-shock-from-covid-19) cut its rate by 0.50 percentage points at a meeting ending 10 March, [Kenya](https://www.centralbank.go.ke/uploads/weekly_bulletin/1937066587_Weekly%20Report%20March%2027%2C%202020.pdf#page=1) by one point on 23 March and [India](https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=49581) by 0.75 points on 27 March. These decisions came 40, 53 and 57 days after that date. Local conditions differed, and the health emergency was an unusual shock. These intervals cannot establish a typical response time.

The [Bank of England](https://www.bankofengland.co.uk/monetary-policy) puts the full effect of a decision at around 18 to 24 months. That describes how policy reaches the economy. The [model's 18 months](../model/bench/new-rules.md) describe the period over which the bank tries to close a gap. A bank may decide today even if it expects prices to take two years to respond.

### What the largest economies say

Checked on 1 January 2027 for the ten largest economies by 2025 dollar GDP in our country files, plus Kenya. Germany, France and Italy share the euro area's rate decision.

| Economy and source | What the clock measures |
| --- | --- |
| [United States](https://www.federalreserve.gov/monetarypolicy/files/FOMC_LongerRunGoals_202508.pdf#page=2) | Policy affects activity and prices with a lag. The strategy weighs the medium-term outlook and risks. There is no single number of months for closing every gap. |
| [China](https://xining.pbc.gov.cn/en/3688229/3688353/3688356/5624504/2025120609594943547/2025061614254988376.pdf#page=56) | The report balances shorter and longer horizons and discusses transmission. It gives no common deadline for closing an inflation gap. |
| [Germany, France and Italy](https://www.ecb.europa.eu/mopo/strategy/strategy-review/ecb.strategyreview202506_strategy_statement.en.html) | The ECB aims at 2% over the medium term. The response depends on the shock. Three country observations here would count one decision three times. |
| [Japan](https://www.boj.or.jp/en/about/press/koen_2026/ko260827a.htm) | The discussion distinguishes transmission from exchange rates to import, producer and consumer prices. A peak in one channel cannot time the whole policy response. |
| [United Kingdom](https://www.bankofengland.co.uk/monetary-policy) | Around 18–24 months for the full effect of a policy change. |
| [India](https://rbi.org.in/scripts/PublicationReportDetails.aspx?ID=748) | The RBI review describes 2–3 quarters to affect output and 3–4 quarters for wholesale price inflation. This is older WPI evidence. It does not time the current response to consumer prices. |
| [Russia](https://www.cbr.ru/eng/dkp/how_dec/) | The central bank describes three to six quarters for the effect on inflation. |
| [Canada](https://www.bankofcanada.ca/core-functions/monetary-policy/) | Six to eight quarters is the forward horizon used when judging inflation for a rate decision. |
| [Kenya](https://www.centralbank.go.ke/uploads/working_papers/577672004_Monetary%20Policy%20Transmission%20Mechanism%20in%20Kenya%20-%20By%20Benjamin%20Maturu%20and%20Lydia%20Ndirangu.pdf#page=32) | A central bank working paper finds the largest fall in output after three quarters and the largest fall in headline CPI after six. The estimates describe the response after a rate shock. |

A shorter wait before a decision and slower transmission can occur together. Neither the three-month alternative nor the model's 18-month adjustment period is established by these comparisons. In particular, India's and Kenya's simulated growth paths cannot decide the timing parameter.

## What the facts can't say

- A law says what a bank is told, not what it does. For that we have `currency_arrangement` and `policy_steers`, see
  [managed_money.md](managed_money.md).
- Laws are of very different age. Mozambique's is of 1992, China's of 2003, and several have been changed since. The year stands with each record.
- Most of the aims rest on one source, the law itself or the bank's own page. There is no second one to hold them against.
- Some laws and pages refuse programs or didn't answer, among them those of Pakistan, Azerbaijan, Rwanda, Sierra Leone, Zimbabwe, Malawi and
  Bangladesh. A person has to read them. Until then these countries have no record here.
