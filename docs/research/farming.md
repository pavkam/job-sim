# Farming: who does the work, what is eaten at home, and the capital behind a worker

The [source review](collective_sources.md) identifies the files behind 204 farm figures and the limits on renewing them.

Asked for by the model architect, for two kinds of farming: the farm that hires hands and sells what it grows, and the farm household that works with its own hands and eats part of the harvest (Singh, Squire and Strauss 1986). Script: `scripts/data/farming.mjs`.

| Fact | Countries | Source | Who reads it |
| --- | --- | --- | --- |
| `farm_workers_by_status` (hired, employers, on their own, helping family) | 170 | ILO, for India its own survey | The split of farming into the two kinds |
| `farm_eaten_share` | 29 | FAO, from household surveys | How a rural household lives when prices or work change |
| `farm_capital_per_worker` | 175 | FAO, divided by the people who work there | Wanted for the kind that runs on machines. No rule reads it yet |
| `farm_family_output_share` | 32 | Eurostat, IBGE, USDA | A comparison returned by the farm rule |

## What we found

The [family labour check](farm_output.md) compares the model with farms using only family labour. Of 27 countries with a reported 2023 share above the survey threshold, 24 pass a second check of the output total. The model keeps its equal-output scenario unless another share is specified.

- **"Family farm" doesn't tell the two kinds apart.** In the USA families own the farms that grow 84% of the output, and these hire, sell everything and run on machines. In Brazil, where the law only counts small ones, it is 23%. So the split goes by who does the work.
- **India's day labourers are missing in the ILO's table.** It shows 1.5% of India's farm workers as employees. India's own report has 1.2% with regular pay and 17.9% day labourers, so 19.1% work for others. We take India's table. Whoever takes the ILO's number would think that nobody on India's farms can be laid off. In the [2025 labour force survey](https://www.mospi.gov.in/uploads/latestReleases/latest_release_1774607827733_3e8964a9-268b-4cc9-ad65-cfc8a9e32f08_Press_note_AR_PLFS_2025_23032025_V2.1_26032026_final.pdf), casual workers made up 20.2% of workers across industries and construction accounted for 12.0% of all employment. Neither total tells us how many casual workers were in construction. Check employment status within the industry before applying the same correction there.
- **Nine more countries may have the same trouble as India:** Angola, the Bahamas, Burkina Faso, Ghana, Liberia, Nigeria, Sierra Leone, Tanzania and Tonga. They have as many farm employers as people whom these employ, or more. Somebody must work for them, so day labourers may stand among those on their own. We found no table that tells, and their share of hired hands has an open check. It is rather too low: for Tanzania the ILO has 3%, a survey of households read by the FAO 18%.
- **Who works for others on farms:** 92% in South Africa, 72% in the USA, 60% in Germany, 46% in Brazil, 27% in Romania, 19% in India.

## How gaps were filled
- Seventeen countries have a large group without a clear status in their newest survey, up to two thirds. We take the latest survey since 2015 where it is at most 5%, and a labour force survey before any other. Where there is none, the group is spread like the rest and the shares are marked as estimated (eight countries, among them Nigeria).
- Twenty-two countries have no survey since 2018. The year stands with the record.
- China is missing: it publishes no such table to the ILO. Botswana has none that is clear.
- `farm_eaten_share` is not filled where it is missing. The architect decides whether the rule needs it everywhere.

## What the numbers can't say
- **The share eaten at home is an average over households.** A garden counts as much as a large farm. South Africa has 86%, though its large farms sell nearly all of its food. It says how a rural household lives. It must never be read as a part of the harvest.
- Some of these surveys are old: Kenya 2005, Timor-Leste 2008.
- For India the FAO gives only parts: 9% on the larger farms, 8% in households in towns (2012). There is no figure for all, so there is no record.
- The capital holds buildings, herds and planted trees besides machines, and not the land. For most countries it is the FAO's own estimate. Nobody publishes farm machines by country any more: the FAO stopped, and the USDA dropped them from its tables.
- **The share eaten at home jumps between surveys** in five of the countries that have two or more: Burkina Faso from 12% to 51%, Côte d'Ivoire from 44% to 17%, Ghana from 40% to 59%, Malawi from 67% to 56%, Sierra Leone from 54% to 44%. Take it as rough: under a fifth, about half, or most.
- The capital is 0.6 to 4.3 times what farming adds in a year for most countries. Ten are far outside, among them Austria, Denmark and Switzerland above and Armenia and Chad below. They have an open check.

## Open checks
The nine countries above, the five whose share eaten at home jumps, and the ten with odd capital. Bosnia, Niger and Senegal: a second table has another share of hired hands. For the last two it is another survey, of households and of another year.
