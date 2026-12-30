# What each country makes: the industry shares from the UN's branches

**The fault.** For about 140 places without accounts of their own we spread the total of all industry by the number of workers. An oil well has hardly any workers, so the oil went to builders: mining made 6% of Kuwait's GDP and building 25%.

**What stands there now** (`scripts/data/economy_sectors_un.mjs`)
- The UN gives seven branches for every country. Each keeps the size that the UN gives it.
- Inside a branch the kinds of business share by their workers times what one worker adds in countries with accounts of their own.
- Mining is told from electricity and water by what oil, gas, coal and ores earn (World Bank). Utilities take what so many workers usually add there.
- Twelve countries have accounts that join mining and utilities. Only that pair was split anew there.
- Jobs by industry didn't change. They come from the surveys.

| | Mining, % of GDP before | now | Building before | now |
| --- | --- | --- | --- | --- |
| Kuwait | 6.3 | 39.4 | 25.3 | 3.0 |
| Iraq | 1.9 | 35.2 | 20.4 | 7.0 |
| Qatar | 4.2 | 35.2 | 35.1 | 10.8 |
| Libya | 6.7 | 37.5 | 17.8 | 3.1 |
| Azerbaijan | 3.6 | 28.3 | 15.6 | 6.7 |
| Algeria | 3.1 | 11.4 | 15.7 | 13.3 |
| Saudi Arabia | 11.0 | 20.1 | from its own accounts | the same |

**Who buys it** (`scripts/data/economy_mining_exports.mjs`). Kuwait's mining was said to sell a quarter abroad, the median of rich countries, which are mostly quarries. For 50 places the share now follows the eight countries where the ground earns the nearest to as much. Tried on 34 countries that the OECD follows, this is 13 points off in the middle, against 27 by income. Customs records set an upper limit where fuel is most of what is mined.

**How far off the other fills are**, against the UN's branches, as the share of GDP that stands in the wrong branch (middle country): own accounts 2%, OECD trade tables 6%, our old estimate 14%, pure medians 22%. Among the OECD trade tables Angola (29%), Nigeria (16%), Laos (15%) and the Emirates (14%) differ most. We kept those tables, and which side is right is open.

**What it can't say**
- Splits inside a branch (banks, homes, public offices in "all other services") are still a reasoned guess. A place that lives from banks shows too few of them, as no worker of a bank adds as much elsewhere.
- Where the UN's branch is smaller than what the ground earns and utilities usually add, both are cut and the check stays open: Iran, Turkmenistan, Uzbekistan, East Timor, Kyrgyzstan and others.
- Manufacturing at the UN and the World Bank differ by over 3 points in Brunei, Gabon, Equatorial Guinea, Haiti, Lebanon, New Caledonia, Sudan, Suriname and Venezuela.
