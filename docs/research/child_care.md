# Child care: how much of social care it is, and who pays

2026-12-31. Our kind of business `social_care` (ISIC 87 and 88) holds care homes, help for old and disabled people, and child care. They live by different rules. Who needs a place for a child depends on whether the parents work ([the rule](../model/need.md)), and [in the American slump of 2008](care_work.md) child care stood still while care for the old grew.

**In short.** In the United States one in five people in social care looks after children. They bring in 12% of what social care sells. The state pays about 23% of child care, or about 41% if Head Start counts. A third of those who look after children work alone. No other country is worked out yet. The others borrow the American figures, marked as estimates, except for what the state pays: there we have no number, because the American one would be far too low for Europe.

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

## Europe: a first look, not entered
Eurostat has what the state spends on child day care (ESSPROS) and how much of their budget households spend on it (weights of consumer prices). Together they put the part of the state at 80% in the European Union in 2024, 83% in Germany, 84% in France, 58% in the Netherlands and 33% in Italy.

We didn't enter them, for three reasons:
- **Preschool may be in it.** Child day care is "shelter and board provided to pre-school children during the day", with an age limit by the law of each country ([ESSPROS manual 2019](https://ec.europa.eu/eurostat/web/products-manuals-and-guidelines/-/ks-gq-19-014), paragraph 58). For Germany in 2021 the OECD has 0.20% of GDP for child care and 0.63% for preschool. Eurostat has 1.04% for child day care alone.
- **Compared with what social care makes, it comes out too large in some countries,** in Romania at several times all of it. So the money goes to businesses that are counted elsewhere.
- **Zeros look like gaps.** Spain, Malta and Estonia show no spending by households.
