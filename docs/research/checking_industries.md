# Which year's workforce divided the industry total?

All 448 changed industry values in the [1 January 2027 check](checking_amounts.md) reproduce to five significant digits. Using the newest employment figures to repeat an earlier calculation gives misleading differences. We used the weights available at the time of each change and retained each branch total. A new estimate using later evidence needs a new check.

## Food factories, 337 shares

We recovered the five manufacturing shares in each of 73 places before the [food adjustment](food_factories.md). We compared the recorded national ratios in six places and the mean of up to three available values since 2010 from [UNIDO through the World Bank](https://data.worldbank.org/indicator/NV.MNF.FBTO.ZS.UN) elsewhere. Assign that part of the old sum to food and divide the rest among the other four kinds of factory in their original proportions.

Of 365 cells examined, 337 had an expired check. The initial calculation accounted for 329. The other eight were the four non-food industries in each of DR Congo and Luxembourg. Later calculations redistributed the remaining total using [the Congolese survey](congo_workers.md) and Luxembourg's domestic employment including commuters. Those weights reproduce the eight. Over all 73 places the largest absolute gap in the five-industry total after rounding was below 0.000005 of GDP.

## Law and accounting, 60 shares

For 27 places use the ratio of M69 to M69 plus M70 from [Eurostat business statistics](https://ec.europa.eu/eurostat/databrowser/view/sbs_ovw_act/default/table), AV_MEUR. For Georgia, Türkiye and the United Kingdom use the two ILO employment counts. First reconstruct the sum that was originally shared between the two industries. The OECD calculation gave one sixth of the wider group of other professionals' employment to the comparison. The Eurostat calculation used all of it. Keep the unrelated professional services in the residual. This reproduced both entries in all 30 cases. An employment split is a weaker basis for output than the [reported value added](law_firms.md).

## Other changes, 51 shares

- **35** more entries in DR Congo and Luxembourg use revised employment. For each original joint line, weight each part by workers times the median relative output per worker from countries reporting the part. For law and accounting, include the 27 additional business surveys and exclude the three employment splits.
- **Six** shares of services in Ethiopia, Honduras, Libya, New Caledonia, Nicaragua and Somalia changed when the professional services weights changed. We scaled the two affected weights in the earlier accounts by the ratio of the new to the previous median, then restored the original group sum. Replacing the whole set of workers with a newer vintage did not reproduce this revision.
- **Six** shares in Barbados, Ethiopia, Kuwait, Liberia, Vanuatu and Yemen follow the published totals for accommodation, transport or trade. We used [UN Table 2.4](https://data.un.org/Data.aspx?d=SNA&f=group_code%3a204), series 1100 for Barbados and 1000 for Liberia, and [the 2024 UN branches](https://data.un.org/Data.aspx?d=SNAAMA&f=grID%3a201) for the other four.
- **Four** entries in Russia and Saudi Arabia divide mining and utilities. The 2019–21 mean of oil, gas, coal and mineral rents and an earlier utilities output weight of 1.847973 times employment together exceed the available total. Scaling both down proportionately reproduces the recorded shares. The total is the 2024 UN mining, manufacturing and utilities branch less manufacturing.

Keep the year of the division weights alongside the total. The 95% limit on [mining exports](checking_amounts.md) is a separate constraint and cannot validate the amount mined.

## Replaying the January register

Use `node scripts/data/renew_industries.mjs --verify` with the archived UN, Eurostat, ILO and World Bank releases. The [reader](../../scripts/data/lib/industry-checks.mjs) computes **448** historical shares, including every industry in the groups needed to reconcile them. The 73 manufacturing totals changed by at most 0.00000497 of GDP after rounding. For Kuwait the sum of the UN branches exceeds GDP. The original calculation scaled every branch down in the same proportion before assigning output to hotels.

The [starting values](../../scripts/sources/industry-bases.json) preserve the earlier accounts. Each vector follows the industry names alongside it. They come from the editions immediately before the food adjustment, before the split of M69 and M70 and before the enlargement of the professional services sample. For each industry the output weight is the median of value added as a share of GDP divided by the employment share across reporting countries in Eurostat and OECD. The professional weights distinguish the six initial observations from the 33 with business statistics. The later January register supplies revised employment in DR Congo and Luxembourg. Archived results serve only as comparisons.

Of the 337 factory shares, 300 still have the same value and method. Of 111 business services and other shares, 96 still do. The other **52** have been replaced. Thirty come from the [new accounts](industry_footnotes.md) and 22 from balancing the entire employment split in DR Congo and Luxembourg. These newer estimates need a different reader. The historical comparison cannot count for them.
