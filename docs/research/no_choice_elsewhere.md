# Who has no choice when their job goes, outside the United States

2026-12-31. The United States were [counted](no_choice.md). Here is what we can say about others. Germany so far.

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

## A table that misleads

Eurostat also publishes "households at risk of asset-based vulnerability" (`icw_pov_02`), with 17.5% for Germany after three months. It counts net wealth, with the home and less debts. Who owns a flat but has an empty account isn't short there. In Hungary it has 6%, while 66% there say that their savings would last less than three months. Over 20 countries the order of the two runs the other way (-0.31). The OECD's numbers, which count only money within reach, fit what people say (0.67 over 18 countries). So we don't use the first.
