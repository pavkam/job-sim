# Job and industry shares that changed on 2 January 2027, read a second time

`node scripts/data/review_jobs_and_industries.mjs` reads the saved originals and compares. It asks nothing of the network. `--write` records the checks, `--verify` compares them with what stands, `--detail` prints the sums. They are in `scripts/data/lib/jobs-and-industries.mjs`, written without the code that made the numbers. All 79 records agree.

| Records | Compared |
| --- | --- |
| Who works for themselves in public administration, Finland and Estonia | 2 |
| What four groups of workers in Guam add, and invest | 8 |
| Factories in nine countries and hotels in Vanuatu | 30 |
| Factories and services in DR Congo and Luxembourg | 22 |
| The world's workers by kind of business | 17 |

This says that the sums are right. Most of these records stay estimates.

## Finland and Estonia

Two counts exist and they ask different people. Eurostat's accounts (nama_10_a64_e, section O, 2025) count who works in the country. The labour force survey at the ILO asks who lives there. Both leave the self-employed blank, so each share is what remains.

| 2025, thousands | At work | Employees | Left |
| --- | ---: | ---: | ---: |
| Finland, accounts (our record) | 152.7 | 152.7 | 0 |
| Finland, survey | 118.234 | 118.122 | 0.09473% |
| Estonia, accounts | 42.7 | 42.66 | 0.09368% |
| Estonia, survey (our record) | 39.064 | 39.022 | 0.1075% |

Finland stands on the accounts and Estonia on the survey. We left that as it is. In Estonia the two differ by between one and two people in every ten thousand. The accounts are rounded to ten or a hundred people, so a remainder of 40 is hardly more than rounding.

## Guam

We fitted the table of who works where in 40 rounds. Jobs by business come out exactly and jobs by group to eleven digits. Farmers get 1.60% of what is added and farming adds 2.51% of it, so the limit on farmers changes nothing. No account says what each industry in Guam adds. All 28 sizes are our estimates, each the middle of other countries, and together they make 92.0% of GDP. So these eight shares say how a typical mix would fall on Guam’s workers. The four investment shares repeat the GDP shares. That is an assumption that no source can test.

## Nine rebuilt accounts and Vanuatu

Line C of the UN's table 2.4 over GDP gives the same total as our five kinds of factory in all nine countries. In Israel it includes mining, which we took out first. Food follows the mean of UNIDO's last three years, which are old in Algeria (2015 to 2017) and Zimbabwe (2016 to 2018). In the Marshall Islands UNIDO gives food 98% of all factories. Bermuda and the Marshall Islands have no count of workers, so the other four follow their usual size elsewhere. Vanuatu's hotels are their part of line I.

## DR Congo and Luxembourg

Each group was shared out again by the workers counted now. With the sum of our own records every share comes out the same to the last digit. The sums themselves differ a little from the account, because earlier editions were rounded to five digits:

| Share of GDP | Account | Our records now | Edition before |
| --- | ---: | ---: | ---: |
| DR Congo, factories but food | 3.781976% | 3.781853% | 3.781853% |
| DR Congo, UN branch J to P | 17.795453% | 17.795459% | 17.795472% |
| Luxembourg, factories but food | 3.398097% | 3.398080% | 3.398080% |
| Luxembourg, banks and insurers | 24.923482% | 24.922600% | 24.923100% |

The largest gap is one part in 28,000. No record was changed for it.

## The world

Both editions of the 17 means come out as recorded, from 180 economies each counted by its workers. Between them 209 shares in 41 economies changed. Twelve means moved and five did not: mining, wholesale, information, education, and arts and sport.
