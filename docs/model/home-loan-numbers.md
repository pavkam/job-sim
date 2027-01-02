# What our numbers about home loans measure

## In plain words

Two numbers can sound alike and answer different questions. *Two thirds of buyers have a loan* says nothing about how large it is. *A bank lends up to the whole price* says nothing about what people take. So the engine accepts one kind of number as the loan over the price: the average of each buyer's own home loan over the price that they paid.

## Japan: who pays in cash

The housing ministry asks people who bought a home whether they have a home loan (fiscal 2025):

| Home | Asked where | With a loan | Without | No answer | Years of the loan |
| --- | --- | ---: | ---: | ---: | ---: |
| Built to order | whole country | 74.1% | 18.6% | 7.3% | 34.4 |
| New house from a developer | three city regions | 66.8% | 10.6% | 22.6% | 34.2 |
| New flat | three city regions | 55.9% | 16.3% | 27.8% | 32.4 |
| Used house | three city regions | 48.6% | 22.9% | 28.5% | 29.0 |
| Used flat | three city regions | 49.5% | 24.9% | 25.6% | 28.5 |

- **44.1% buy without a loan** is the middle of these five, with everyone who gave no answer counted as cash. Of those who answered, the middle is 22.6%. So 44.1% is the upper end, not the likeliest value. The model still uses it, marked as our estimate.
- **32.4 years** is the middle of the five average lengths. It is no average of all buyers.
- The five groups are of different places, and nobody weighs them by how many homes they stand for.

## Japan: how much they borrow

We have no number for it, and the page says so. What doesn't count, and why:

| Published | Counts | Why it isn't the loan over the price |
| --- | --- | --- |
| Borrowed part of the money for a purchase | all borrowed money, also from employers and family | buyers without a loan are in it, and dear homes weigh more |
| That part over the share of households with a loan | two groups of people | for new houses it gives 110% |
| So many borrowers between 90% and 100% | home loans | where in the band each one is, and the others, stays open |
| The average loan of one product | one product | other loans can come on top |
| The most that a lender offers | nothing that was borrowed | buyers can take less |

So seven countries have a loan over the price, fewer than the ten that we want before filling gaps. The [research note](../research/japan_home_loans.md) has the sources and the terms of use.

## Loans against what homes are worth, side by side

| Place | Number | Divided by | What it is |
| --- | ---: | --- | --- |
| Spain, end of 2025 | 80.4% | price | average, large loans weigh more |
| Spain, end of 2025 | 69.7% | appraisal | the same loans |
| Portugal, 2024 | 69% | the lower of the two | weighted average, own homes |
| Norway, 2026 | 66% | a careful value, with other security | average of **all debts** on the home |
| Hungary, April to June 2026 | 66% | not said | average of new loans |
| United Kingdom, 2025 | 80.3% | not said | **median**; 85.6% for first buyers |
| Germany, April to June 2026 | 38% | | part of new lending **above 90%**, no average |
| Greece | 90% and 80% | | what the law allows, not what people borrow |

Spain shows why the base matters: the deposit is 19.6% of the price and 30.3% of the appraisal. The two numbers of 66% measure different things.

The model has seven countries: France, Ireland, Italy, Latvia, Portugal, Slovenia and the United States. Adding whatever is called an average, with Spain, Norway and Hungary, makes exactly ten, and ten is where we begin to fill gaps in others. It would put unlike numbers into the deposits of many countries. So these three are only compared. What fills gaps has to have the same base, the new loan alone and named buyers, and each country counts once, however many groups or years it has.

### Two Irish releases of one year

| Ireland, 2025 | First buyers | Buying again | All 43,498 loans |
| --- | ---: | ---: | ---: |
| Open tables, in the model | 79.8%, 30 years | 65.71%, 24 years | **75.58%, 28.20 years** |
| Workbook of the same bank | 79.84%, 29.73 years | 65.72%, 24.38 years | 75.61%, 28.13 years |

- Both count 30,472 first loans and 13,026 later ones. 871 loans for homes to let stay out.
- Rounding explains the years. It doesn't explain all of the ratio: the workbook's 65.717% would round to 65.72, and the tables say 65.71.
- The model takes **both** means from the open tables, since their licence allows passing them on, and never one from each. The workbook would move them by 0.03 points and 0.07 years. No filled number would change.
- We read the workbook again on 2 January 2027. The open tables now lead to a store whose rules can't be read, so their numbers rest on the [earlier reading](../research/mortgage_observations.md).

Worked out by us from data of the Central Bank of Ireland. [Contains Irish Public Sector Data licensed under a Creative Commons Attribution 4.0 International (CC BY 4.0) licence](https://opendata.centralbank.ie/about).

### One date for each number

- **Slovenia**, homes to live in: about 67% at the end of 2024, 65% from April to June 2025 and 63% from April to June 2026. The model has the last, as that quarter alone. Second homes stood at 58%, 57% and 54%. The years of a loan, around 18, are older and of all housing loans.
- **Portugal**: 69% is of all 2024, for homes to live in. The 31 years are of December 2024, for all new loans to buy a home. The terms of the bank's site don't open for programs, so we took nothing new from it.
- **France**: 79.9% and 22.41 years are of new loans in 2025, when they were granted. Loans that still run have another average.

### What the filled years rest on

Nobody publishes the years of a loan for 23 places that we need. 19 take 24.16, the middle of eight countries of Europe. Australia, Canada, Mexico and South Korea take 25, the middle of all ten. One of the ten is Japan, and that is an estimate of ours from five kinds of home. **Without Japan nine are left, too few, and all 23 would be empty.** The app says so at each of them.

Homes sold in a year are filled for 20 places with 2.558%, the middle of 14. Each is sales of 2025 over homes counted in 2021, so where much was built in between it is a little high.

## England and Wales: from the claim to the day the home is taken back

| Claims that ended in | Middle case | Months |
| --- | ---: | ---: |
| April to June 2026, used in the data | 49.1 weeks | 11.29 |
| July to September 2026 | 52.0 weeks | 11.96 |

All orders of the court are in it, also those put off at first. The 49.0 weeks of the later release are for outright orders alone, so we leave them out. It doesn't count the missed payments before the claim, nor the time up to the sale. Scotland and Northern Ireland aren't in it.

The rule for forced sales needs the months **from the first missed payment to the sale**. No country has that number, so no run takes another one for it. An experiment can name its own. Then

$$
\text{forced sales} = \frac{12\, \max(0, d_{m-1})\, w}{T\, s}
$$

- $d_{m-1}$: the rise in unpaid home loans up to the month before. $w$: homes with a loan. $T$: the months to the sale. $s$: homes sold in a year by people who don't buy another.
- It is a rate. It puts no single home on a date.

Without $T$, or without one of the others, there are no forced sales and the run names the gap. What the law asks of a lender on the way is in [When a home loan isn't paid](arrears.md).

## In the code

- What counts as a loan over the price: [`loanToPrice`](../../src/engine/model/loanEvidence.ts). Japan's five groups: [`JAPANESE_BUYERS`](../../model/homeSurveys.ts).
- Loans against the worth of homes: [`IN_THE_MODEL` and `ONLY_COMPARED`](../../model/loanRatios.ts), and who may fill gaps: [`donorsOf`](../../src/engine/model/loanEvidence.ts).
- Releases side by side: [`IRISH_RELEASES` and `SLOVENIAN_RATIOS`](../../model/loanReleases.ts), and the mean of two groups: [`averageOf`](../../src/engine/model/loanEvidence.ts).
- Forced sales: [`forcedSales`](../../src/engine/model/homeMoney.ts). Times between two steps: [`STEP_TIMES`](../../model/arrears.ts).
