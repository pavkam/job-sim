# Child care: how much of social care it is, and who pays

2026-12-31. Our kind of business `social_care` (ISIC 87 and 88) holds care homes, help for old and disabled people, and child care. They live by different rules. Who needs a place for a child depends on whether the parents work ([the rule](../model/need.md)), and [in the American slump of 2008](care_work.md) child care stood still while care for the old grew.

**In short.** In the United States one in five people in social care looks after children. They bring in 12% of what social care sells. The state pays about 23% of child care, or about 41% if Head Start counts. A third of those who look after children work alone. Other countries borrow the American figures, marked as estimates, except for what the state pays. That is worked out for thirteen countries of Europe, from 38% in Italy to 96% in Iceland. Elsewhere we have no number.

Made by `scripts/data/child_care.mjs`.

| Fact | USA | Year | From |
| --- | --- | --- | --- |
| `child_care_part_of_care_jobs` | 20.0% | 2023 | Census: 1,045,052 employees and 533,596 businesses without employees, of 7,898,686 |
| `child_care_part_alone` | 33.8% | 2023 | Census: 533,596 of 1,578,648 |
| `child_care_part_of_care_sales` | 11.8% | 2022 | Census: 69.1 of 584.0 billion dollars |
| `child_care_paid_by_state` | 23.3% | 2021 | OECD: 0.0596% of GDP on child care, against 60.9 billion dollars sold |

## What to know
- **Working alone matters.** Among employees child care is only 14.9%. A third of those who look after children for pay have no employees and no employer. In all of social care it is about a tenth. A place with staff can close and let people go, who works alone earns less instead. Each such business counts as one person, though for some it is a job on the side.
- **Schools are not in it.** Preschool classes in schools are education (ISIC 85.1). Day care centres that also teach are child care in the American list.
- **Two sources agree on the size.** The national accounts have 71.0 billion dollars for child care, day care and nursery schools in 2022, we have 69.1. In 2021 it is 62.6 against 60.9.
- **Who pays is the weaker figure.** The OECD says that it may miss what single states and towns spend. Lower taxes for parents aren't in it. And 2021 was a year of the pandemic, with extra money for child care.
- **Head Start** had a budget of 10.6 billion dollars in 2022 ([Administration for Children and Families](https://acf.gov/sites/default/files/documents/olab/fy-2024-congressional-justification.pdf), PDF p. 148). The OECD counts it as preschool. Many of its centres are child care in the list of industries. So 23% is the low end and 41% the high one.

- **Which workers are counted.** [Eurostat's business survey](https://ec.europa.eu/eurostat/databrowser/view/sbs_ovw_act/default/table) reports people employed in residential care (Q87), non-residential assistance for older and disabled people (Q881) and child day care (Q8891). For Germany in 2023 it found 1,026,976, 595,737 and 46,418 respectively. The corresponding child day-care counts for Spain, France and Sweden were 8,132, 80,418 and 2,505. The [coverage](https://ec.europa.eu/eurostat/cache/metadata/en/sbs_esms.htm) is market activity. Public non-market providers, care classified as education and unpaid care at home fall outside those three rows. The split among these businesses cannot stand for the split of all care, its cost or who pays.

## Europe: who pays
Made by `scripts/data/child_care_europe.mjs`. The state’s part is what it pays, over what it and the parents pay. The OECD has the state’s spending on child care, apart from preschool. What parents pay follows from the weight of child care in Eurostat’s price index, times all that households spend. All for 2021.

| Country | State pays | With preschool | By Eurostat’s own count of day care |
| --- | --- | --- | --- |
| Iceland | 96% | 98% | 96% |
| France | 87% | 93% | 87% |
| Lithuania | 85% | 97% | 84% |
| Sweden | 80% | 87% | 81% |
| Latvia | 79% | 96% | 81% |
| Hungary | 78% | 94% | 78% |
| Finland | 73% | 83% | 82% |
| Slovakia | 66% | 92% | 16% |
| Belgium | 65% | 92% | 65% |
| Netherlands | 62% | 76% | 61% |
| Germany | 57% | 84% | 87% |
| Denmark | 53% | 65% | 65% |
| Italy | 38% | 79% | 40% |

- **We use the first column, the low end.** Parents’ part can hold fees for kindergartens that the OECD counts as preschool. The state’s part doesn’t hold that money. The second column is the high end.
- **Eurostat agrees within a tenth in nine of thirteen.** Its count (ESSPROS, child day care) holds preschool in some countries, so it is higher in Germany, Denmark and Finland. In Slovakia it is far lower, and we did not find out why.
- **No figure** for Spain and Greece, where one of the two sides is empty or nearly so, for Norway and Switzerland, whose households’ part is missing, and for those where the OECD doesn’t tell child care from preschool, such as Austria, Poland and Portugal.
