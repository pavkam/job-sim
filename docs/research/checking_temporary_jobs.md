# The second look at jobs with an end date

Run `node scripts/data/check_temporary_jobs.mjs --verify`. It needs these files in `data/raw/group8/temporary`, as they were read for the records: `EMP_TEMP_SEX_OC2_NB_A`, `EMP_TEMP_SEX_OCU_NB_A`, `EES_TEES_SEX_OCU_NB_A`, `EES_TEES_SEX_IND_JBC_NB_A` and `EES_XTMP_SEX_RT_A` of the ILO (`.csv.gz`), `lfsa_etgais`, `lfsa_eegais` and `lfsa_egais` of Eurostat (`.json`), and `oecd_temporary.csv`.

| Numbers | How many | Agree | Explained |
| --- | --- | --- | --- |
| Share of all employees | 145 | 145 | 0 |
| By kind of work, Europe | 280 | 278 | 2 |
| By kind of work, from branches or spread | 840 | 551 | 289 |

## Why 291 estimates changed
These numbers were worked out on 30 December 2026 from our own shares of jobs by kind of business. Those shares were corrected later for some 45 countries, and this was not worked out again. Tokelau also joined the list of countries, which moves the usual mix of occupations for countries without a survey of it. That is all there is behind the two of Malta.

With the shares of that day and without Tokelau all 1,265 agree. To see it, put the lines of `employment_by_sector` and `group_by_sector` from `data/facts/*.csv` in commit 7612374e, in the order of the files, into one file and run the script with `--then FILE`.

Most move in the third or fourth decimal. Four move by more than a point: factory work in Gabon (35.1% to 32.7%) and Congo (6.6% to 8.4%), and office work in Timor-Leste (8.5% to 10.5%) and Laos (19.3% to 20.9%). On 2 January we updated all 291 estimates, including the two for Malta. A fresh calculation reproduced all 1,120 occupation shares and the 145 survey totals. Another 43 country totals are estimates and remain separate. The five countries with no employee split still have none. Tokelau enters the pool only where its survey supplies weights.

Use `node scripts/data/temporary_refresh.mjs` to refresh after an employment revision. It uses only the archived files listed above, in `data/raw/temporary_jobs`. It stops if the survey coverage, date, method or total changes. Add `--verify` to compare without writing. The offline check `node scripts/data/stale.mjs temporary_refresh` detects changes to the job counts, occupation mapping, pool of countries, totals and estimated shares. The earlier comparisons retain the values seen before the revision.

## What this can't say
What occupations add within a branch comes from 13 European countries. Whether it holds elsewhere can't be seen in these tables. The ILO takes what each survey calls temporary, and surveys don't ask alike.
