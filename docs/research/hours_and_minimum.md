# How long each kind of work takes, and the lowest pay by law

Pay is published for a month. A cleaner who works half the week earns half of a full month, and that isn't low pay for an hour. The lowest pay by law is set for an hour or for a full-time month. Holding one against the other without the hours made it look as if the law were broken in whole kinds of work: in 32 of 117 countries the lowest legal pay stood above the average of at least one kind.

## What we added
- **Hours by occupation** (`hours_by_occupation`): the week of an occupation against the average week of all employees. 1 is the average, 0.8 is a fifth shorter. For 139 of 180 countries it comes from their own labour force survey, collected by the ILO, for 118 of them by single occupation. The other 41 take the middle of similar countries and are marked as a guess.
- **A full-time week** (`full_time_hours`): against the average week. For 36 European countries Eurostat asks people whether they work full time. For 118 others it follows from how many work how long. The rest is a guess.

Pay for an hour is then pay for a month over the hours, and the legal minimum is held against that.

## What it changes
The minimum lies above a whole kind of work in 28 countries, down from 32. In France, the United Kingdom, Mexico, Mauritius and Trinidad and Tobago it no longer does. Moldova is new. So hours explain only a small part. The rest is mostly **informal work**, see below.

## Whom the minimum reaches
**Informal employees by kind of work** (`informal_employees_by_isco`): the part of the employees whose job is informal, for 105 countries, from their own surveys, collected by the ILO. In most countries that means the employer pays nothing into social insurance (46 of 54, says [the ILO](https://unstats.un.org/unsd/statcom/53rd-session/documents/BG-3t-InformalEconomyStats-E.pdf)). Countries without a survey stay empty.

Of the 28 countries in which the minimum lies above a whole kind of work, 24 have such a survey. In nearly all of these kinds more than half of the jobs are informal: 98% on farms in Egypt, 97% among helpers in Lesotho, 86% in crafts in Pakistan, 74% in factories in Egypt. Exceptions are farm labourers in Moldova (18%), Egypt’s offices, health staff, professionals and managers (11 to 25%), offices in Pakistan (35%), and some work in Fiji, Costa Rica and Jamaica (38 to 42%). There the pay or the minimum is probably wrong in our records.

That employers of informal workers pay less than the minimum is our reading. The surveys don't say it.

## 15 more countries with a minimum
`minimum_wage_to_middle_pay` now has 139 countries. For Albania, Azerbaijan, Bosnia and Herzegovina, China, Kazakhstan, Kyrgyzstan, Montenegro, Nicaragua, North Macedonia, Qatar, Russia, Rwanda, Tajikistan, Uzbekistan and Zambia the ILO has the minimum and average pay, but not the pay in the middle. We take that from average pay and our own ratio of the two (script `scripts/data/minimum_from_average.mjs`). Tried on 29 countries whose answer the OECD publishes, half are off by less than 15%, nine in ten by less than 44%. So these are rough.

From 4% of average pay in Rwanda and 8% in Kyrgyzstan and Qatar to 60% in Montenegro, the only one where it lies above single occupations (five, with pay of 2014). China has no single minimum, the ILO gives that of one region. Rwanda and Kyrgyzstan look odd but are what the ILO has: 2,600 francs a month in Rwanda, where average pay is about 40,000. For 48 countries nothing usable was found: no minimum or no average pay, other money, one branch only, a ratio that jumps from year to year, or no word on whom it holds for (Malaysia). Saudi Arabia’s is for its own citizens only.

## Where the law has many minimums
The ILO gives one amount for each country, and for two large ones it is a high one. We take the lowest that the law knows instead (script `scripts/data/minimum_lowest.mjs`), as for the Philippines, where the ILO itself gives a low one.

- **Indonesia, 0.88 in 2024.** Each province sets its own. The ILO has Jakarta's, 5,067,381 rupiah a month. The lowest is that of [Central Java](https://jatengprov.go.id/publik/ump-jawa-tengah-2024-naik-402-persen), 2,036,947, against 2,302,539 for the employee in the middle.
- **Kenya, 1.12 in 2019.** The law has rates by kind of work and place. The lowest is that of unskilled work on farms, 6,736 shillings a month ([statistics office](https://www.knbs.or.ke/reports/2023-economic-survey/), table 3.12), against 6,000 for the employee in the middle. So the law did not reach more than half of them. 2019 is the newest year with a survey of pay.

In seven of the 41 countries with every fact that [pay by kind of work](../model/pay-by-kind.md) asks for, this minimum stands above the average pay of at least one kind, most often helpers on farms: France, the United Kingdom, Luxembourg, Mexico, Nigeria, Indonesia and Kenya. The rule stops there so far. Part of the reason is the hours, as said above, and part is work that the law doesn't reach.

Many live where the minimum is higher. For them the law asks more than these numbers say.

## How it was checked
- **Informal jobs:** informal and formal employees add up to all of them, and so do the groups, in every country. No second source was read.
- **Against Eurostat**, which asks for usual hours, not for those of one week: 308 of 313 broad groups in Europe lie within 5% of the ILO, the middle gap is 0.8%. The other five are mostly farm workers, few of whom are employees.
- **The way for countries that don't ask who works full time** was tried on the European ones, where the answer is known. It came out 6.8% too high in the middle, since somebody who took two days off looks like part time in it. We take that off everywhere.
- Belarus and Algeria are left out: their tables hold a tenth of the hours and of the people.

## What is weak
- The hours are those of one week, with holidays and sick leave in it. Teachers look shorter where the survey fell into the school holidays.
- The correction of 6.8% comes from Europe. Nobody can say whether it holds for poorer countries.
- Doctors and nurses share the hours of all health professionals.
- Second jobs aren't in it.
