# The month

## In plain words

The simulation runs one month at a time, from January of the first year to December of the last. In each month the same steps happen in the same order: jobs are lost and opened, people look for work and find it or not, some leave, pay moves, and then the money follows: spending, sales, output, taxes, debts. Most steps react to what happened in the month before, so a change takes a few months to travel around the loop.

Without a shock, nothing moves. The model compares a country with itself without the shock: no growth, no change in inflation, no ageing and no change of policy. So every movement on screen is caused by what was drawn.

## The order

| Step | What happens | Reads from |
| --- | --- | --- |
| 1. Answer | The policy answer chosen, if any, acts. | last month's books |
| 2. Jobs lost and opened | Jobs drawn as lost end. Companies cut jobs or call people back because of sales. Jobs open because pay fell, and the new jobs drawn open. | last month's sales and pay |
| 3. Openings filled | Who applies where, and how many openings each side fills. | this month |
| 4. Finding work | People out of work take jobs, or trade places with someone in normal turnover. | this month |
| 5. Leaving or waiting | Some stop looking, retire, fall back on informal work, fall ill, turn to crime or die early. Benefits run out for some. The rest wait one more month. | this month |
| 6. Whole people | The fractions of people worked out so far become whole people. | this month |
| 7. Pay | Pay in each group moves toward where crowding pushes it. | this month |
| 8. Work in figures | Jobs, unemployment and labour income are counted. | this month |
| 9. Worry | How much people fear for their jobs, how much less they get done, and what those in work save because unemployment rises. | this month, a year ago and five years ago |
| 10. Money | Prices and the central bank's rate, where the country's money is known. Elsewhere both stay as they were. | this month |
| 11. Debts and homes | House prices, office vacancy, bad loans and bank losses. Once too many loans have gone bad, the state rescues the banks. | this month |
| 12. Society | Inequality, resentment and the chance of unrest. | last month's profits |
| 13. What is asked for | Spending of households by reason, and investment. | last month's GDP, this month's rate and worry |
| 14. Output | Sales and output of each kind of business, and GDP. | this month |
| 15. The state | Taxes, benefits, health, police, interest, balance and debt. | this month |

```mermaid
flowchart LR
  A[Jobs lost and opened] --> B[People find work or not]
  B --> C[Leaving or waiting]
  C --> D[Pay]
  D --> W[Worry and money]
  W --> E[Debts, homes, society]
  E --> F[Spending and investment]
  F --> G[Sales and output]
  G --> H[The state]
  G -. next month .-> A
  D -. next month .-> A
```

The dotted arrows are the lag of one month. Companies decide how many people they need from last month's sales, and investment follows last month's GDP. That lag is why the order of the steps inside a month doesn't change the result much, and why the world run can take all countries one month at a time.

## Whole people

The model calculates with fractions: 0.3 of a person can find work in a month. The screen shows whole people. Each route between two places, such as from office work to benefits, keeps a running total of how many people should have moved so far, with fractions, and moves the rounded running total:

$$
\text{moved}_m = \operatorname{round}\Big(\sum_{k \le m} \text{due}_k\Big) - \sum_{k < m} \text{moved}_k
$$

- $\text{due}_k$: the fraction of people the model sends along this route in month $k$ (`due` in the code).
- $\text{moved}_k$: whole people who really went (`moved`).

So while the place a route starts from has people, the route is never more than half a person off, and the error doesn't grow over the years. Nobody leaves a place that is empty: the route falls behind and catches up once people arrive there, because a route moves at most the people that its place holds (`close`). The ledger closes each month twice, because someone may arrive on one route and leave on another in the same month.

**Why.** Rounding each month by itself would lose or invent people: a route with 0.4 people a month would never move anyone. A running total keeps people conserved exactly, which a test checks every month and in every place.

## Money is a yearly rate

Every amount of money is a rate in US dollars a year: GDP in month 30 is what the economy would make in a year at that month's pace. Debt is the exception. It is a share of the GDP at the start, not dollars, and each month adds a twelfth of the yearly balance, divided by that GDP (`publicDebt`).

## Causes

Every series, such as GDP or household spending, is kept as its starting value plus a sum of parts, each named after what pushed it: "people out of work spend less", "pay fell", "owners got more". The parts always add up to the change. That is what the (i) in the app shows. Where a limit cuts the total, all parts are cut in proportion. Demand passes through the network of businesses in a straight line, so each source's share of GDP is exact. The one exception is a country whose exports are larger than what a kind of business makes (`exportsOversold`): that kind loses at most all its sales.

## Example

<!-- example:month -->
The United States, 10% of office jobs drawn as lost in 2027, spread evenly over the year, 80% of output kept. In the first month 117,081 office jobs end: 10% of 14,049,721, divided by 12. Nobody yet loses a job because of lower sales, because sales only fall at the end of the first month. By month 6 companies have cut 36,010 more jobs because customers spend less, by month 12 152,553, and by month 24 303,305. That slow build-up is the lag at work.
<!-- /example -->

## What it leaves out

- Nothing happens between the steps of a month. A month is the shortest time in which anything reacts.
- The order is fixed. In reality companies, people and the state act at the same time.

## In the code

- The order of a month: [`runMonth`](../../src/engine/model/month.ts), with the stages it calls in [`Stages`](../../src/engine/model/month.ts). [`beginRun`](../../src/engine/model/run.ts) puts the parts of a country in order, each of which begins in [`parts`](../../src/engine/model/parts) from blocks of its own, such as [`beginLabour`](../../src/engine/model/labour.ts), [`beginOutput`](../../src/engine/model/output.ts), [`beginState`](../../src/engine/model/state.ts) and [`beginHousing`](../../src/engine/model/housing.ts), [`beginWorry`](../../src/engine/model/worry.ts) and [`beginMoney`](../../src/engine/model/money.ts).
- Whole people: [`Ledger`](../../src/engine/model/ledger.ts).
- Series and their causes: [`Book`](../../src/engine/model/book.ts).
