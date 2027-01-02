# The second look at wage floors, the spread of pay and poverty lines

Run `node scripts/data/check_pay_floors.mjs --verify`. It needs these files in `data/raw/group8/pay`, as they were read for the records:
- ILO: `EAR_INEE_NOC_NB_A`, `EAR_EMTM_SEX_NB_A`, `EAR_EMTA_SEX_ECO_NB_A` and `ILR_CBCT_NOC_RT_A` (`.csv.gz`); `EAR_EMTM_SEX_NB_A`, `EAR_EMTA_SEX_NB_A`, `EAR_EMTG_SEX_NB_A`, `EAR_EHRG_SEX_OCU_NB_A` and `LAP_2LID_QTL_RT_A` (`.csv`); `ilo_how_many.html`
- OECD: `oecd_min2ave.csv`, `oecd_coverage.csv`, `oecd_dec.csv`; Eurostat: `eurostat_meta.html`
- World Bank and IMF: `pip83.csv`, `pip83_2025.csv`, `wdi_PA.NUS.FCRF.json`, `wdi_PA.NUS.PRVT.PP.json`, `wdi_NY.GDP.MKTP.PP.KD.json`, `wdi_NY.GDP.MKTP.CD.json`, `weo_pcpi.csv`, `weo_ngdp.csv`, `weo_ngdpd.csv`, `weo_pppgdp.csv`
- `idn_jateng.html` and `ken_employment.xlsx` from the two addresses in the records of Indonesia and Kenya

| Numbers | How many | Result |
| --- | --- | --- |
| Lowest legal pay over middle pay | 141 | all agree |
| Share with pay set by an agreement | 92 | all agree |
| Middle pay over average pay, without a survey | 38 | all agree |
| Where the best paid tenth begins | 179 | all agree |
| Spread of pay within an occupation | 41 | all agree, 13 of them lent |
| Poverty line | 44 | all agree |

The spread within an occupation was worked out in another way than the record: by adding up the distribution of pay itself.

## What a minimum wage is held against
- **The OECD** takes the middle pay of full-time employees, the ILO that of all employees. So the two kinds of record can't be compared with each other. Each record says which it is.
- **Both amounts of the ILO** are for a month, of the same year and in the same money.
- **Nine countries** have the rate for work outside farming only (SMIG in the words of the ILO), and farms have a lower one. The notes for Burkina Faso, Côte d’Ivoire, Mali, Mauritania, Senegal, Chad, Togo, Tunisia and Samoa now give that restriction and the ILO code `I19:6285`. The Philippines has a different code for the lowest provincial rate outside farming.
- **Ethiopia, Eritrea, Somalia, Brunei, Singapore and the Emirates** have a zero from a page of the ILO of 2015. The records now date that observation to 3 December 2015. A zero says nothing about more recent law or floors for particular occupations. Run `node scripts/data/pay_floor.mjs --scope --verify` against the original `data/raw/pay_floor` files to check all fifteen notes and values.

## What a poverty line is for
The World Bank divides the income of a household by its members, and children count like adults. Eurostat counts children for less. The line is in dollars of 2025, and for ten countries it was turned into dollars by way of GDP, because prices or the exchange rate there can't be used.

## What this can't say
For 13 countries the spread within an occupation is lent, because our own pay by occupation already lies as far apart as all pay does there, or nearly. That points to a fault in our pay by occupation in Bahrain, Kuwait, Oman, Qatar, Saudi Arabia, the Emirates, Singapore, Hong Kong, Japan, New Zealand, Greece, Portugal and Trinidad and Tobago. The check confirms the sum, not that pay.
