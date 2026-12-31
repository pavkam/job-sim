# Kinds of business in which a survey finds nobody

2026-12-31. Many countries publish value added only by section, such as manufacturing or finance. We share a section between our kinds of business by how many people work in each, times what one of them adds in countries that tell the kinds apart.

**What was wrong.** Where the labour survey of a country found nobody in a kind of business, it got the usual share of GDP in rich countries instead. Uganda, Tajikistan and Brunei got 4 to 5% of GDP from electronics and vehicles, without one worker.

**Now** such a kind gets few people instead of a rich country’s share, by the first of these that applies:

1. **The older surveys of the country,** where they found somebody. We take the middle of its five newest surveys, or their average where the middle one is zero. Years that found nobody count too.
2. **Countries with a similar income,** where there is only one survey and nine of ten such countries have people there. Then it is more likely that the survey sorted them elsewhere. We take the part of the section that these people have in the middle country.
3. **Half of the smallest kind of business that the survey does count,** at most. A survey asks some thousands of people. What it misses is small.

Each published section keeps its size, so what one kind loses the others in its section get. This changes 73 kinds of business in 41 countries. Made by `scripts/data/economy_few_people.mjs`.

| Share of GDP | Before | Now | From |
| --- | --- | --- | --- |
| Uganda, electronics and vehicles | 4.75% | 0.05% | smallest |
| Brunei, electronics and vehicles | 4.08% | 0.13% | older surveys |
| Tajikistan, electronics and vehicles | 3.96% | 0.12% | smallest |
| Burundi, care homes and social work | 6.54% | 0.02% | smallest |
| Eswatini, fuels, chemicals and building materials | 5.00% | 0.27% | smallest |
| Madagascar, insurance and pensions | 2.74% | 0.05% | older surveys |
| Gabon, fuels, chemicals and building materials | 1.79% | 1.24% | similar countries |

## What to know
- **Every one of these is an estimate** and marked as one.
- **The people themselves still stand at zero** in our figures of jobs. They come next, with the same numbers.
- **DR Congo is left out.** Its survey of 2012 has 0.7% of the workers in trade and 3 million people in warehouses, probably its traders. Nothing can be split by such counts.
- **Luxembourg was shared by those who live there.** Half of its workers come from abroad every day, and later they were counted where they work. Every sum is shared again by those (`economy_shared_again.mjs`).
- **Laos keeps its factories.** There the trade tables of the OECD say how manufacturing divides.
- **A factory that closed** looks like one that the survey missed. In Samoa the surveys of 2012 and 2017 found makers of vehicles or electrical goods and the one of 2022 found none. We still count some.
- **A large plant with few workers,** such as a refinery, can add far more than this says.
