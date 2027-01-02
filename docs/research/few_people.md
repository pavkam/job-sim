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

## Which zeros are real

On 1 January 2027 we matched all 78 zero employment shares in 44 countries to the recorded survey, year and both-sex total in [ILOSTAT](https://ilostat.ilo.org/data/bulk/) (EMP_TEMP_SEX_EC2_NB_A). All 78 totals exist. **No division behind these zeros has a published numeric count, including an explicit zero.** A blank or an absent row tells us neither that nobody answered nor that nobody works there.

Of the **73** estimates above, 59 have at least one division with a blank value flagged U. For the other 14, none of the relevant divisions has a row in that survey.

| Country | Kinds without a row |
| --- | --- |
| Afghanistan | Insurance, law and accounting, logistics |
| Bahamas, Gabon, Guinea-Bissau, Mozambique, Togo | Electronics and vehicles |
| Laos | Social care |
| Papua New Guinea | Insurance |
| Timor-Leste | Hotels, insurance, logistics, chemicals and building materials |

For value added, 32 of the 73 use older surveys, nine use similar countries and 32 use the smallest group as a limit. The division rows are also blank with U in the five cases outside this adjustment. Estonia reports output in insurance and Iceland in electronics and vehicles. Laos and Côte d’Ivoire use trade data for those manufactures. In Ivorian social care the recorded output share is also zero. That leaves **77** with positive value added.

[Japan's census](japan_kinds.md) separates three industries that had been grouped with others. None of those three is among the 78.

## What to know
- **Every one of these is an estimate** and marked as one.
- **Employment now uses those same estimates.** On 2 January 2027 the [employment importer](../../scripts/data/labour_missing_jobs.mjs) reproduced all 73 allocations and checked 59 unreliable blanks and 14 absent rows separately. It reserves the estimates, then assigns the remaining workers in proportion to the recorded counts. All 75 affected section totals in 44 countries stay fixed. The 240 shares include 78 estimates for missing industries and 162 other shares adjusted to keep those totals. The endpoints shown for a missing industry cover every possible allocation of the section.
- **Five more counts are missing.** The same rule draws on older surveys for Estonian insurance, Icelandic and Lao electrical and vehicle factories, and Ivorian social care. The Ivorian factory estimate uses the smallest recorded industry as a limit. The separately published output shares remain in place. We used the employment split for Côte d’Ivoire’s combined health and social care output, keeping their total at 0.86812% of GDP.
- **DR Congo keeps its 2024 survey branches.** Its 14 comparison countries use the original ILO-based inputs described in [the check](checking_jobs.md). Its survey of 2012 has 0.7% of the workers in trade and 3 million people in warehouses, probably its traders. Nothing can be split by such counts.
- **Luxembourg was shared by those who live there.** Half of its workers come from abroad every day, and later they were counted where they work. Every sum is shared again by those (`economy_shared_again.mjs`).
- **Laos keeps its factories.** There the trade tables of the OECD say how manufacturing divides.
- **A factory that closed** looks like one that the survey missed. In Samoa the surveys of 2012 and 2017 found makers of vehicles or electrical goods and the one of 2022 found none. We still count some.
- **A large plant with few workers,** such as a refinery, can add far more than this says.
