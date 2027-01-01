# Households: who else at home earns when a job is lost

Asked for by the model architect, for the budget of a household: when one loses the job, spending falls by the lost pay, less benefits, less what others at home still earn, less what savings carry. No rule reads it yet. Script: `scripts/data/households.mjs`.

| Fact | Countries | Quality |
| --- | --- | --- |
| `household_kind`: alone, couple, couple with children, alone with children, wider household | 142 | Measured (ILO, aged 25 to 54) |
| `at_work_by_household_kind`: women and men in each kind who work | 142 | Measured (ILO) |
| `other_earner_share`: of people at work, how many live with another who works | 142, and about 70 filled | Estimated |

## What we found
- In couples with children 90 to 97% of the men work nearly everywhere. The women make the difference: 80% in Germany, 73% in the USA and in Nigeria, 68% in Romania, 64% in Brazil, 43% in India, 26% in Egypt, 5% in Yemen.
- So another wage remains at home for about 7 in 10 workers in Nigeria and Romania, 6 in 10 in Brazil, Germany, India and the USA, 4 in 10 in Egypt and 2 in 10 in Yemen.
- Germany isn't ahead of Brazil here, though more of its women work: 23% of Germans of that age live alone, against 8% in Brazil.

## How the guess is made, and how good it is
Nobody publishes for all countries who lives with whom. We take the shares of women and men at work in each kind of household and let the one have nothing to do with the other. In a wider household we count one more grown-up.

Eurostat counts the couples with children in which one or both work. In 27 countries we can compare: the guess is 1.6 points too low in the middle case, and too low in 20 of them. The worst are Montenegro (12 points), North Macedonia and Italy (5 to 6). Czechia is 4.5 points the other way. Nothing was changed after the test.

## How gaps were filled
Where there is no survey we take the middle one of at least five places of the same income level in the same part of the world, else of the same income level. That holds for China, Japan, Russia, Norway and Finland too. It is a weak guess for a single country.

Places where more than half of the workers come from abroad, such as Qatar, Kuwait and the Emirates, stay empty where they have no survey: most of these workers live without their family, and no other country tells about them.

### A check on four countries

In [Eurostat's household labour table](https://ec.europa.eu/eurostat/databrowser/view/lfst_hhindws/default/table), take people aged 25–54 in a couple with resident children (`A_CPL_CH`). Divide employment by population within the same sex and household type. Our estimates from the published thousands for 2025 are below.

| Country | Women employed | Men employed |
| --- | ---: | ---: |
| Denmark | 87.0% | 95.2% |
| Finland | 80.9% | 90.3% |
| Norway | 87.5% | 93.8% |
| Sweden | 85.2% | 94.0% |

These are shares of adults. They cannot tell us how often both adults in the same home work. Check lone parents and the shares in each household type separately before replacing any estimate.

## What the numbers can't say
- They count people aged 25 to 54, not the young and the old.
- Wider households can have three or four who earn. We count two.
- They say nothing of how much the other one earns.
- Thirty countries have no survey since 2018. The year stands with each record.
