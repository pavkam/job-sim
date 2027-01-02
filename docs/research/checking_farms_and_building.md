# The second look at farms and at who pays for building

Run `node scripts/data/check_farms_and_building.mjs --verify`. It needs `pdftotext` and these files, as they were read for the records:
- `data/raw/group8/farming`: `CS.zip`, `OEA.zip` and `RLIS.zip` of the FAO, `ilo_status.csv.gz`, `plfs_2025.pdf`, `ef_m_farmleg.json`, `eib317.pdf`, `ibge_familiar.pdf`
- `data/raw/group8/building`: `privtime.xlsx`, `pubtime.xlsx`, `ons_output.xlsx`, `p5.json`. These four were read again on 2 January 2027 from the addresses in `scripts/data/labour_building.mjs`.

| Numbers | How many | Result |
| --- | --- | --- |
| Capital behind each farm worker | 175 | all agree |
| Crops that farm households eat themselves | 29 | all agree |
| Output of family farms | 32 | all agree |
| Who works on farms, where a survey had many without a status | 24 | all agree |
| Who works on farms, India | 4 | all agree |
| Who pays for building: 33 countries of Europe, the United States, Great Britain | 74 | all agree |

## Do the two halves cover the same people?
- **Farm capital:** the stock and the workers are both of farming, forestry and fishing. For China both are mainland China. The FAO's own "China" holds Hong Kong, Macao and Taiwan too.
- **Eaten at home:** the share is about crops, not animals, and is an average of farm households. It must not be put on the whole harvest of a country.
- **Family farms:** Eurostat goes by legal form, the United States by who owns most of the business, Brazil by its law, where only small farms count. The three can't be compared.
- **Building:** in Europe, only investment is counted. In Great Britain repairs are in it. The United States leaves small repairs out. So the shares of repairs can't be compared between the three.

## What this can't say
The split of building on homes into new homes and repairs in Europe, 42.6% for repairs, is the mean of two other countries. It was worked out again and agrees. Whether it holds in Europe can't be seen in these tables. The same goes for infrastructure in Great Britain, half of which was given to the state.
