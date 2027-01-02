# The second look at what each kind of business adds, where the United Nations is the source

Run `node scripts/data/check_un_industries.mjs --verify`. It needs these files in `data/raw/un_review`, as they were read for the records:
- `table24_2015.zip` to `table24_2025.zip`: UNdata, National Accounts Official Country Data, table 2.4.
- `undata_101_USD.zip` and `undata_201_USD.zip`: UNdata, main aggregates in current US dollars.
- `rent_PETR.json`, `rent_NGAS.json`, `rent_COAL.json`, `rent_MINR.json`: World Bank, what oil, gas, coal and ores earn, since 2005.
- `NV.MNF.FBTO.ZS.UN.json`: the part of food in factories, UNIDO at the World Bank.
- `valu.csv` and `weo_twn.xml`: OECD trade in value added, and GDP of Taiwan at the IMF.

## What was done
The line that a record names was read again from the UN's file and divided by GDP of the same account. Where a line holds several kinds of business, it was split anew from the words of the method. The worker counts and what a worker adds elsewhere are records of ours. So a split that agrees shows that the method was followed. It does not show that the split is true.

## What came out
Of 1,830 open shares, 1,812 were worked out again: 1,761 agree, 47 are explained and 4 are open differences.
- **Last digits, 41 shares.** They come apart only by rounding.
- **Montenegro, 6 shares.** What a worker adds in cars and electronics has moved by 2% since the split, and that moves every kind on the line.
- **Congo (Kinshasa), mining and utilities.** The split used workers of a survey of 2012. With the survey of 2024 that the records hold now, mining is 25.7% of GDP and not 25.5%, utilities 0.62% and not 0.83%.
- **Luxembourg, mining and utilities.** The split used an older count of residents. With the count by place of work of 2025, mining is 0.035% of GDP and not 0.16%, utilities 0.83% and not 0.70%.

The 2 January update split these two published sums again using the latest employment records. In Congo the four mining rents averaged 13.240% of GDP in 2019–2021. In Luxembourg the last three positive years were 2012–2014, with a mean of 0.069%. Mining jobs at typical productivity give 0.084%, which is more, so the split starts from that. Utility output at typical productivity and the mining estimate would together exceed Luxembourg's reported branch. We reduced both in the same proportion. Both countries keep the sum recorded before the split. These estimates depend on production per worker elsewhere.

Run `node scripts/data/economy_shared_again.mjs` and then the GDP and spending calculations with `--refresh`. Six GDP shares and six investment shares for Luxembourg changed. The original source comparisons are retained against the older figures. `node scripts/data/stale.mjs economy_shared_again` tests the split with the current worker counts.

## What to know
- In some places the seven branches of the UN add up to more than GDP or than the value added. Each branch is then cut by the same part, in Kuwait to 88%. The method now explains the common reduction to fit both the national total and GDP. The checks name the cut and the uncut size.
- In Mauritania the sum for mining, factories and utilities is smaller than its parts. The printed line for water stands, as in the record.
- **Taiwan, 18 shares, stays open.** The saved file of the IMF has GDP of 2024 only, and the shares are of 2022. The value added fits: every share implies the same GDP, 765.6 billion dollars. Nobody has checked that number yet. Missing: `weo_twn.csv`, series NGDPD, 2022.
