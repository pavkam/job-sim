# Japan: people in wholesale, insurance and law firms

2026-12-31. Our table had nobody at work in Japan’s wholesale trade, insurance or law and accounting firms, though they add 5%, 0.6% and 1% to GDP. The engine then had nobody to pay or to let go there.

**In short.** The labour survey reaches us through the ILO with all of trade counted as shops and all of finance as banks. Japan’s census of businesses tells them apart. 4.3% of Japan’s workers are in wholesale, 0.7% in insurance and 0.3% in law and accounting firms.

Made by `scripts/data/labour_japan.mjs` from Table 9-2 of the [2021 Economic Census](https://www.e-stat.go.jp/en/stat-search/file-download?statInfId=000040067886&fileKind=0).

| Branch, its size from the ILO | People in the census | Part | Share of all workers, before and now |
| --- | --- | --- | --- |
| Wholesale, of all trade | 3.68 of 11.83 million | 31.1% | 0 and 4.3% |
| Insurance, of finance | 0.52 of 1.49 million | 34.5% | 0 and 0.7% |
| Law and accounting, of professional services | 0.32 of 2.22 million | 14.2% | 0 and 0.3% |

A second reading on 1 January 2027 used the national row group (00000_Japan) and the persons column of table 9-2. Wholesale excluding motor vehicles is 3,900,990 less 220,759, over 11,612,174 plus 220,145 in car maintenance. Insurance codes 671 to 673 give 515,921 of 1,494,577. Law and accounting codes 721, 72J, 723 and 724 give 315,816 of 2,218,223. All three ratios agree within 0.002 percentage points of the shares inside our branches. This checks the calculation using the same census.

## What to know
- **Shops, banks and consultants get smaller by the same number of people.** The size of trade, finance and professional services stays as the ILO has it.
- **The census has its own list of businesses.** We moved what the international list has elsewhere: wholesale and repair of cars go with shops, insurance agents and brokers with finance, land surveyors with engineering.
- **Is it usual?** In rich countries whose survey tells the kinds apart, eight of ten have 15% to 34% of trade in wholesale, 12% to 27% of finance in insurance, and 18% to 50% of professional services in law and accounting. Japan has more insurance and fewer lawyers and accountants than most.
- **Value added is split again.** Japan reports trade with transport, hotels and restaurants as one sum, and finance as another. They are shared by workers times what a worker adds elsewhere. Wholesale goes from 5.1% to 7.4% of GDP, shops from 8.0% to 5.6%, insurance from 0.6% to 1.2%.
- **Law and accounting firms** add 0.3% of GDP instead of 1.0%, now that their people are counted. Professional and support services are one sum in Japan’s accounts, shared the same way ([what a worker of a law firm adds](law_firms.md)).
- We found no second count to compare with. The census counts places of work, and people with two jobs twice.
