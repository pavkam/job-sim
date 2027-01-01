# What each country makes: where the industry shares come from

**The fault.** For about 140 places without full accounts we spread the total of all industry by the number of workers. An oil well has hardly any workers, so the oil went to builders: mining made 6% of Kuwait's GDP and building 25%. A bank adds more per worker in the Cayman Islands than anywhere else, so its banks were too small.

**What stands there now** (`scripts/data/economy_sectors_un.mjs`), in this order
1. *Full accounts* of the OECD or Eurostat.
2. *The country's own accounts by section*, as it reports them to the UN (101 places): mining, power, building, banks, homes, the state, schools and others each on their own. Only what shares a section is split by workers, such as wholesale and shops. A section that is empty although people work there is joined with its neighbours. Venezuela's accounts aren't used: they put farms at 0.3% and the state at 0.1% of GDP, where a sixth of all people work.
3. *The seven branches that the UN gives for every country* (49 places). Inside a branch the kinds of business share by their workers times what one worker adds elsewhere. Mining is told from power by what the ground earns (World Bank). Tried on 78 countries with accounts by section, the middle one is 0.5 points of GDP off in mining, 1.6 in banks and insurers and 2.4 in real estate.

Jobs by industry didn't change. They come from the surveys.

| % of GDP | Mining at first | now | | Banks and insurers at first | now |
| --- | --- | --- | --- | --- | --- |
| Kuwait | 6.3 | 39.4 | Cayman Islands | 8.2 | 28.4 |
| Iraq | 1.9 | 35.2 | Bahrain | 4.0 | 16.5 |
| Qatar | 4.2 | 37.2 | Bermuda | 9.0 | 15.2 |
| Azerbaijan | 3.6 | 28.3 | Mauritius | 6.7 | 10.7 |
| Algeria | 3.1 | 11.4 | Luxembourg | 24.1 | 24.9 |

**Where the OECD's trade tables disagree with the UN.** They stay where both agree roughly, and give way to the country's own accounts where over a tenth of GDP stands in another branch in the same year, or where mining and power have moved by over 5 points since.
- *Emirates*: both are right. The OECD's last year is 2022, with the highest oil price (mining and power 36%, the UN 33%). The country's accounts have 22% for 2025.
- *Angola*: the OECD's kinds of business add up to 109% of GDP, with 48% for mining and power. The country's accounts have 30% for the same year.
- *Nigeria*: the UN repeats the country's new accounts, 4% for mining in 2024. Customs of the world show oil and gas worth 21% of GDP sold abroad that year. So these accounts are too low, and the check stays open.
- *Hong Kong* keeps the OECD's figures. Its own accounts have more for banks and insurers (26% against 18%), but only 3% for real estate, too little to hold the homes that people own. Open.

**Who buys what is mined** (`scripts/data/economy_mining_exports.mjs`). For 58 places it is what trade records show for coal, crude oil, gas, ores, stone, gold and rough gems (BACI), over what mining sells. Tried on 18 countries that the OECD follows, this is 14 points off in the middle, against 19 by countries where the ground earns as much and 28 by income. Where the records show less than half of all exports (Iran, Venezuela and others), the likes stand in.

It is done where oil, gas, coal and ores earn 1% of GDP or more, or where mining makes 2% of GDP or more. The second part is for diamonds, which the World Bank's figure of what the ground earns leaves out. Before it, four places had the middle value of similar countries: Botswana 35% (now 95%), Sierra Leone 23% (95%), Lesotho 19% (95%) and Serbia 24% (56%). In the first three, trade records show 1.2 to 1.7 times what mining sells by its value added, so they stand at the most, 95%.

**Which lines can be separated?** A [review of 19 national accounts](industry_footnotes.md) checks section totals, missing lines and footnotes against the current data. Paraguay reports electricity together with water and mining together with agriculture. Treating all four industries alike would lose information. In the Cook Islands, setting a loss to zero changes the total.

**What it can't say**
- Kuwait, Iraq, Libya, Algeria and Azerbaijan report no complete set of sections, so their banks and homes are still a guess.
- In Nigeria, Laos, Kyrgyzstan, Suriname, Armenia and others, more is sold abroad than mining can make by its value added. The share stands at 95% there, so the model shows too little of what these countries lose when the world buys less.
- Where the UN's branch is smaller than what the ground earns and utilities usually add, both are cut and the check stays open, as for Iraq and Saudi Arabia.
- For 17 countries, such as Kenya, Egypt and Malaysia, value added comes from the trade tables of the OECD, which are a model. Somebody else worked it out again and held it against the accounts of the UN (`scripts/data/check_trade_debt.mjs`). Of 80 branches 67 are within 2 points of GDP. The largest gaps are transport and communication in Tunisia (13% against 8%) and in São Tomé (17% against 11%). We don't know which is right. The UN has no figures for Taiwan, so nobody else has checked its numbers.
