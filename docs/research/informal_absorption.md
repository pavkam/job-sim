# Where people who lose formal jobs go

2026-12-29. Made by `scripts/data/informal_absorption.mjs` from downloads in `data/raw/informal/` (not in Git). Effects in `data/effects/informal_absorption.csv`.

## The answer in short
Fewer than the model assumes, and slowly. About 0.4 of the people who lose formal jobs work informally some years later; the rest are out of work. Within the first year it can be close to none, and after two decades it can be almost all.

## What was measured
- **Brazil's tariff cuts of the early 1990s** (Dix-Carneiro and Kovak 2019, Table 5). By 2000, harder-hit regions had 0.301 points more people out of work and 0.213 points more in informal work per point of tariff cut, so 0.41 of the loss went to informal work. By 2010 it was 0.528 more informal and none more out of work: almost all. "Transitions to informal employment often occurred following a lengthy spell of non-employment."
- **The same reform, by labour inspection** (Ponczek and Ulyssea 2022). Where inspectors were rare, informality rose 10 points and joblessness hardly at all, so close to 1. Where inspection was strict, informality rose 3 points and joblessness 3.9, about 0.43.
- **The flows** (Bosch and Maloney 2008, Brazil and Mexico). In downturns fewer formal workers move to informal work, not more. The informal share rises because people out of work and in informal jobs cannot find formal jobs.
- **Downturns, net changes** (ILOSTAT labour force surveys).

| | formal | informal |
| --- | --- | --- |
| Mexico 2008Q3-2009Q2 | −0.61 m | +0.61 m |
| Brazil 2015Q4-2017Q1 | −2.95 m | −0.48 m |
| South Africa 2009Q2-2010Q1 | −0.52 m | −0.03 m |
| Colombia 2019Q4-2020Q4 | −0.57 m | −0.86 m |
| Mexico 2019Q4-2020Q4 | −0.51 m | −0.82 m |
| India 2019-20 to 2020-21 | −1.33 m | +8.20 m |

These are stocks, not people followed over time. India's informal growth is mostly people who entered or returned to work, not former salaried workers.
- **India 2020** (The India Forum 2022, CMIE panel). Only 48% of permanent salaried workers held or regained such a job a year and a half after April 2020. "The rest continued in informal work (largely men) or left the workforce (largely women)". The split was not published, so no number was found.

`informal_absorption_share`: 0.4 (0 to 1), after about five years. Use the low end in the first year and where inspection is strict or the informal sector is small (South Africa). Use the high end after a decade where inspection is weak.

## Informal pay
`informal_pay_crowding`: −0.85 (0 to −1). In Brazil, informal earnings fell 4.33% where informal work grew by about 5% (Dix-Carneiro and Kovak, Table 6), by 2000. By 2010 the fall had gone. It is an upper bound, since those regions also lost demand.

## What was not found
Measured shares for Mexico 1995, Brazil 2014-2017 and India's demonetisation by worker, Colombia, and pay in informal work by number of entrants outside Brazil. Loayza and Rigolini (2011) were not reopened here.
