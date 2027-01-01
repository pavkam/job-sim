# The score of the crises

Made by npm run bench:score on 2027-01-01, engine of commit 0980bed93. The column of our 95% range needs 200 draws and more than ten minutes: BENCH_DRAWS=1 npm run bench:score, while nobody waits for the computer.

By the rules in [score.md](score.md), fixed before the first result. A miss of 100% is as poor as saying that nothing changes.

> In seven real crises, the model got the direction right for 38 of 41 numbers. Its typical miss is 54% of the usual size of the change. Saying that nothing changes misses by 100%, saying that everything falls as jobs fall by 66%. So far that is no better than a simple guess. Its ranges are too narrow: they hold 8 of 43 real numbers.

| Figures | Numbers | Right direction | Typical miss | Falls as jobs fall | Miss with output kept | Real one in our 95% range | Width of the range | Interval score |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| not fitted | 43 | 38 of 41 | 54% | 66% | 59% | 8 of 43 | 0.37 | 15.8 |
| fitted | 3 | 3 of 3 | 26% | 70% | 8% | 3 of 3 | 1.13 | 1.1 |
| longUnemployment | 3 | 2 of 3 | 24% | 100% | 24% | 2 of 3 | 0.20 | 7.1 |
| gdp | 7 | 6 of 7 | 56% | 55% | 67% | 0 of 7 | 0.20 | 18.5 |
| consumption | 7 | 7 of 7 | 50% | 55% | 61% | 1 of 7 | 0.31 | 15.1 |
| investment | 3 | 3 of 3 | 43% | 65% | 74% | 0 of 3 | 0.26 | 14.0 |
| tax | 5 | 5 of 5 | 46% | 41% | 38% | 0 of 5 | 0.29 | 14.3 |
| publicDebt | 7 | 6 of 7 | 60% | 100% | 62% | 1 of 7 | 0.17 | 21.7 |
| badLoans | 4 | 3 of 3 | 72% | 100% | 71% | 3 of 4 | 0.42 | 19.2 |
| unemployment | 6 | 6 of 6 | 33% | 25% | 33% | 0 of 6 | 0.06 | 12.4 |
| gini | 1 | 0 of 0 | 236% | 100% | 258% | 1 of 1 | 6.40 | 6.4 |
| GRC | 7 | 7 of 7 | 30% | 59% | 44% | 3 of 7 | 0.30 | 8.2 |
| ESP | 7 | 7 of 7 | 50% | 84% | 29% | 1 of 7 | 0.38 | 15.1 |
| USA | 8 | 6 of 7 | 117% | 97% | 104% | 1 of 8 | 1.04 | 33.2 |
| DEU | 6 | 5 of 5 | 81% | 82% | 83% | 1 of 6 | 0.41 | 26.0 |
| BRA | 6 | 6 of 6 | 56% | 71% | 62% | 1 of 6 | 0.21 | 18.9 |
| THA | 4 | 4 of 4 | 70% | 71% | 75% | 0 of 4 | 0.08 | 25.5 |
| SAU | 5 | 3 of 5 | 83% | 93% | 82% | 0 of 5 | 0.14 | 29.0 |

In the lines of one crisis or one kind of figure the usual size is that of these numbers alone.

| Against | Model less guess | 95% range | Poorest without one crisis | Better |
| --- | --- | --- | --- | --- |
| nothing changes | -46% | -94% to -4% | -34% | yes |
| everything falls as jobs fall | -12% | -31% to 6% | -7% | no |
