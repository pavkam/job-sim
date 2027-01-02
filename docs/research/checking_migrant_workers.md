# The second look at workers from abroad

Run `node scripts/data/check_migrant_workers.mjs --verify`. It needs `pdftotext` and these files in `data/raw/group8/migrants`, as they were read for the records: three ILO tables (`EMP_TEMP_SEX_OC2_NB_A`, `EMP_TEMP_SEX_OCU_CBR_NB_A`, `EMP_TEMP_SEX_OCU_CCT_NB_A`, each `.csv.gz`), `wb_SM.POP.TOTL.ZS.json`, `eurostat_permits.json`, `saudi_registers.xlsx`, `oman_bulletin.xlsx`, `kuwait_front.html` and `lmra_a.pdf`.

Born abroad and without citizenship are two counts and were read from two tables. Nothing was carried from one to the other, except where the method says that one limits the other.

| Where the number comes from | Numbers | Result |
| --- | --- | --- |
| ILO surveys, all workers | 221 | all agree |
| ILO surveys, by kind of work | 1,768 | all agree |
| Permits for work and the survey, nine countries | 162 | all agree |
| Registers of Saudi Arabia, Oman, Kuwait and Bahrain | 20 | all agree |
| Our own fills | 1,707 | 1,681 agree, 26 differ in the last digit |
| Singapore, all workers | 1 | agrees, read later |

The 26 come from a limit that was rounded before it was used.

Singapore: the foreign workforce of December 2025, 1,635,700, stands in the saved page. The resident labour force, 2,456,400, does not. It was read later in the ministry's own table, see [the open cases](job_choices.md). The split by kind of work for Singapore was worked out from the recorded share.

## What this can't say
Nearly half of these numbers are fills of ours. They follow the method exactly, and no source says whether they are right. The same holds for the mix within a large group of occupations: the surveys don't tell engineers from teachers. In the register of Oman we put its nine groups of work beside the large groups of ISCO-08 by their names, as the record does.
