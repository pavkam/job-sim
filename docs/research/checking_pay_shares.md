# A second look at pay shares and capital by kind of business

Two groups of the [register](check_register.md) were left without a second look. Somebody who didn't enter them worked them out again from the saved originals, with code of their own. No value was changed.

## Pay as a share of what a kind of business adds (140)

[This calculation](../../scripts/data/check_pay_shares.mjs) divides the pay of employees by value added, both in money of the same year. 90 come from the OECD's supply and use tables and 50 from Eurostat's accounts, in 14 places. All 140 agree to four digits, 70 measured and 70 estimated. It works out which published industries hold a kind of business, and that only those with other kinds in them are marked as estimates.

- **It checks our reading and not the accounts.** Both readings use the same tables. It is pay, never a count of workers.
- **Law and management are published together.** For "other professional work" half of that code counts, since one of its two industries belongs there. The method didn't say so. The half is a count of industries and not of money.
- **Where more could be known.** In Peru (banks) and Brazil (logistics, shops) some industries of the group are published alone. The rest can't be told apart: one industry has no row, and the others already add up to the whole. So it must sit in one of them, and the share of the group stays.

## Capital (88)

[This calculation](../../scripts/data/check_capital_parts.mjs) takes another road. The record is all assets less homes. The check adds up what isn't a home: other buildings, machines, animals and plants, software and research. 87 of 88 agree, 13 of them within 0.05%, since each part is rounded to 0.1 million.

- **Cyprus, Malta and Norway (85).** Homes are published for each industry there, so none was missed. Value added and GDP are those read for the records.
- **Australia and Canada.** All building in property is building other than homes, so no homes had to be taken out.
- **Korean property stays open.** All Korean homes are taken out of property. The industries do hold the homes, since together they are as large as the whole economy. But no row says that all of them stand in property. If some belong elsewhere, such as to the state, the ratio of 2.93 is too low.
