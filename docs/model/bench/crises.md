# The score of the crises

Made by npm run bench:score on 2026-12-30, engine of commit 27af1b29. The column of our 95% range needs 200 draws and more than ten minutes: BENCH_DRAWS=1 npm run bench:score, while nobody waits for the computer.

By the rules in [score.md](score.md), fixed before the first result. A miss of 100% is as poor as saying that nothing changes.

> In seven real crises, the model got the direction right for 39 of 41 numbers. Its typical miss is 53% of the usual size of the change. Saying that nothing changes misses by 100%, saying that everything falls as jobs fall by 66%. So far that is no better than a simple guess.

| Figures | Numbers | Right direction | Typical miss | Falls as jobs fall | Miss with output kept | Real one in our 95% range | Width of the range | Interval score |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| not fitted | 43 | 39 of 41 | 53% | 66% | 56% | not run | |  |
| fitted | 3 | 3 of 3 | 23% | 70% | 11% | not run | |  |
| longUnemployment | 3 | 2 of 3 | 23% | 100% | 23% | not run | |  |
| gdp | 7 | 6 of 7 | 56% | 55% | 61% | not run | |  |
| consumption | 7 | 7 of 7 | 53% | 55% | 60% | not run | |  |
| investment | 3 | 3 of 3 | 31% | 65% | 51% | not run | |  |
| tax | 5 | 5 of 5 | 47% | 41% | 34% | not run | |  |
| publicDebt | 7 | 7 of 7 | 58% | 100% | 60% | not run | |  |
| badLoans | 4 | 3 of 3 | 73% | 100% | 73% | not run | |  |
| unemployment | 6 | 6 of 6 | 33% | 25% | 33% | not run | |  |
| gini | 1 | 0 of 0 | 234% | 100% | 251% | not run | |  |
| GRC | 7 | 7 of 7 | 32% | 59% | 39% | not run | |  |
| ESP | 7 | 7 of 7 | 45% | 84% | 23% | not run | |  |
| USA | 8 | 6 of 7 | 114% | 97% | 103% | not run | |  |
| DEU | 6 | 5 of 5 | 81% | 82% | 83% | not run | |  |
| BRA | 6 | 6 of 6 | 61% | 71% | 67% | not run | |  |
| THA | 4 | 4 of 4 | 72% | 71% | 77% | not run | |  |
| SAU | 5 | 4 of 5 | 83% | 93% | 83% | not run | |  |

In the lines of one crisis or one kind of figure the usual size is that of these numbers alone.

| Against | Model less guess | 95% range | Poorest without one crisis | Better |
| --- | --- | --- | --- | --- |
| nothing changes | -47% | -93% to -4% | -35% | yes |
| everything falls as jobs fall | -12% | -33% to 6% | -6% | no |
