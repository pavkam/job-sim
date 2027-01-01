# Who has no choice when their job goes, outside the United States

The [US survey](no_choice.md) counts workers without another earner or enough savings. Germany, Brazil and India have different evidence. The [comparison across Europe](sole_earners_europe.md) checks how far the German method can travel. Updated 1 January 2027.

## Germany

No survey that we may read asks the same Germans what they have at the bank and who else at home earns. So this is an estimate: the American count, moved by the two things that we know about Germany. Script: `scripts/data/no_choice_germany.mjs`.

| If the job went today | 1 month | 3 | 6 | 12 | 24 | Nobody else earns at all |
| --- | --- | --- | --- | --- | --- | --- |
| **All, about** | 8% | 12% | 17% | 21% | 25% | 35% |
| Simple work | 15% | 20% | 24% | 28% | 30% | 35% |
| Some training | 10% | 16% | 20% | 24% | 28% | 35% |
| Diploma | 6% | 11% | 15% | 20% | 25% | 34% |
| Degree | 3% | 6% | 11% | 16% | 21% | 34% |

**The range is wide.** After three months it is about 10 to 22% of all, against 15% in the United States. So Germany is probably a little lower, but that isn't certain.

- **Who else earns** (Eurostat, labour force survey 2025): of 42 million who work, 24% live alone and 8% are the only one of a couple who works. For homes of several other adults the table doesn't say how many earn. That makes 32 to 42%, with 35% if they are homes of three.
- **Who is short of money** (OECD, wealth database): 34.5% of Germans had less within reach in 2021 than three months at the line of poverty, 46.8% less than six. In the United States in 2022 it was 46.3% and 57.3%.
- **The other months:** each country's 6 months can be guessed from its 3 by one step on a bell curve. For 30 countries half the guesses are off by less than about 2 points, the worst by 9. For Germany it gives 45.1% in place of 46.8%.

### What it borrows from the United States

- How often the same people are alone and short of money.
- How far the four kinds of work are apart. We found no German table of it.
- What a home needs. The OECD takes half the middle income of each country, the American count the official line of poverty.

### What it leaves out

Benefits. By the OECD's reckoning somebody alone with an average wage gets 60% of it for 12 months in Germany, and with basic support 31% after that (`benefit_replacement`, `benefit_months`, `assistance_replacement`). About 59 insurance benefits are paid for each 100 people out of work. Whoever gets support has something to live on. The numbers say who would have nothing without it.

## Where several adults share a home

Recalculated on 1 January 2027 using [employment by household type](https://ec.europa.eu/eurostat/databrowser/view/lfst_hhindws/default/table) at ages 18 and up and [employment within the home](https://ec.europa.eu/eurostat/databrowser/view/lfst_hhwhnpt/default/table), Eurostat 2025. All counts are thousands of people. The last three columns are the share of workers who could be the only earner.

| Country | Employed | Known sole earners | Workers in other mixed homes | Non-workers there | Lower | Three adults | Upper |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Germany | 42186.7 | 13621.0 | 4912.5 | 3880.9 | 32.3% | 34.5% | 41.5% |
| Greece | 4333.7 | 751.3 | 1570.4 | 1490.4 | 17.3% | 28.2% | 51.7% |
| Spain | 22190.1 | 4409.9 | 7983.4 | 7310.5 | 19.9% | 29.8% | 52.8% |
| Croatia | 1700.9 | 219.0 | 743.8 | 635.7 | 12.9% | 23.2% | 50.3% |
| Netherlands | 9483.2 | 2883.5 | 745.5 | 508.6 | 30.4% | 31.4% | 35.8% |

A worker living without another adult counts as a sole earner. So does one of each pair of adults in a couple with exactly one working. Counting both earners in couples where both work and half the adults in mixed couples reproduces the separate count of employed partners within 100 people in each country in both 2024 and 2025.

For other mixed homes the lower bound adds nobody. The upper adds at most one worker for each non-worker, capped by the number working. If those homes have three adults each, the number to add is twice the non-workers less the workers, divided by three, with a floor at zero. This assumption drives much of the result for Greece, Spain and Croatia. These are bounds on missing household detail. They say nothing about sampling error.

**The Dutch nine-point miss concerns savings.** In the [OECD wealth database](https://data-explorer.oecd.org/vis?df%5Bds%5D=dsDisseminateFinalDMZ&df%5Bid%5D=DSD_WEALTH%40DF_WEALTH&df%5Bag%5D=OECD.WISE.INE), SH_LFA_B at PL_25 and PL_50 gives 11% and 26% in 2023. Moving 11% by the US 2022 step from 46.3% to 57.3% on the normal curve gives 17.1%. That misses the six-month figure by 8.9 points.

[UWV](https://www.uwv.nl/en/individuals/unemployment-benefit/about) gives three to 24 months of unemployment benefit depending on work history. The model's 16 months is the last month at or above 90% of the second month's replacement rate for a single average earner in the OECD's 2024 case. Neither the benefit period nor the liquid savings test changes who else at home works.

## Brazil and India

Here people were asked directly. In 2024 the World Bank asked how long their home could pay its expenses if its main income went (Global Findex). Script: `scripts/data/no_choice_findex.mjs`.

| Of those who work or look for work | Less than two weeks | About one month | About two | More |
| --- | --- | --- | --- | --- |
| Brazil | 10% | 24% | 16% | 43% |
| India | 27% | 33% | 17% | 22% |

| If the job went today, after | Brazil, 1 month | 3 | India, 1 month | 3 |
| --- | --- | --- | --- | --- |
| Simple work | 20% (11 to 26) | 28% (24 to 35) | 29% (15 to 36) | 36% (23 to 40) |
| Some training | 15% (7 to 21) | 25% (22 to 33) | 25% (11 to 32) | 34% (22 to 39) |
| Diploma | 10% (4 to 16) | 20% (17 to 29) | 19% (8 to 27) | 30% (19 to 37) |
| Degree | 6% (2 to 10) | 15% (13 to 25) | 13% (5 to 21) | 26% (17 to 34) |

- **Don't lay them beside the United States or Germany.** People counted loans and help from family too. There only their own money counts.
- **Nobody else earns** for about 34% in Brazil (29 to 37) and 38% in India (24 to 41). It comes from the ILO's count of homes, less a twelfth, because the same guess is that much too high in the United States, where we can count, and in Germany.
- **After three months nobody was asked,** so 6, 12 and 24 months stay empty.
- How often being alone and being short meet, and how far the four kinds of work are apart, is borrowed from the United States.
- Brazil's own survey could say who else earns, but its publisher keeps all rights and its site refuses programs. A person would have to read the terms.

## A table that misleads

Eurostat also publishes "households at risk of asset-based vulnerability" (`icw_pov_02`), with 17.5% for Germany after three months. It counts net wealth, with the home and less debts. Who owns a flat but has an empty account isn't short there. In Hungary it has 6%, while 66% there say that their savings would last less than three months. Over 20 countries the order of the two runs the other way (-0.31). The OECD's numbers, which count only money within reach, fit what people say (0.67 over 18 countries). So we don't use the first.
