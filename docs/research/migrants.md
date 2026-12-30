# Workers from abroad

What the engine can know about the people who work in a country but were born elsewhere: how many, in which kinds of work, with or without citizenship, from where, and how many arrive in a normal year. Script: `scripts/data/migrants.mjs`. Facts: `data/facts/labour_migrants.csv`.

## What was found

- **Born abroad and without citizenship, by kind of work.** Labour force surveys ask both questions. ILOSTAT publishes the answers by the ten large groups of occupations: EMP_TEMP_SEX_OCU_CBR_NB_A by place of birth, EMP_TEMP_SEX_OCU_CCT_NB_A by citizenship. We use the newest year of each country. A few countries, Qatar among them, publish only skill levels; those are used where the large groups are missing. That covers 124 countries by birth and 117 by citizenship.
- **Saudi Arabia, Kuwait, Oman, Bahrain and Singapore** count these workers themselves; we read the offices' own files. Saudi Arabia: registers of social insurance, civil service and homes, second quarter of 2026. Kuwait: the labour market site of the statistics office, 31 March 2026. Oman: the monthly bulletin, November 2026. Bahrain: the labour market regulator, second quarter of 2023, when it stopped the table. Singapore: work passes. Saudi Arabia and Oman also publish occupations, workers in homes included.
- **The Emirates are empty.** Their office doesn't let programs open its site, and by all accounts we read it has published no split by citizenship since 2020. The ILO's figure swings too much to use, and an estimate from the UN stock gives about half of what Bahrain and Qatar count. There is no row for the world either: without the Emirates it would come out too low.
- **Our eight kinds of work** are cut differently from the ten large groups. Each kind is a mix of two-digit occupations, and the country's own employment in those (EMP_TEMP_SEX_OC2_NB_A) weighs the share of its large groups. Weighted by employment, the kinds give back the share of all workers within 10% in 90 of 110 countries by birth and 81 of 102 by citizenship. Where they don't, the tables are from different years or have large groups without a split.
- **Origins** come from UN DESA International Migrant Stock 2024, Table 1, mid-2024: for 229 destinations, the share of the people born abroad who come from each country. Origins under 0.1% are left out, and the check says how much of the stock the named ones cover.
- **The normal yearly flow** is the World Bank's SM.POP.NETM, from the UN's World Population Prospects, over the population, a mean of 2015 to 2024. Single years swing too much: Germany shows +1.4% of its people in 2015 and −0.4% in 2025. It is a net number, arrivals less departures.
- **Money sent home and sent out** is already held as remittances_in_share_gdp and remittances_out_share_gdp (`data/facts/flows.csv`).

- **Where the survey misses them.** Everybody from outside the EU needs a permit for work, and Eurostat counts the valid ones (migr_resvalid). In nine countries there are more of these permits than the survey finds workers without citizenship, though that number also holds people from the EU: Bulgaria, Croatia, Greece, Hungary, Lithuania, Poland, Portugal, Romania and Slovakia. There we take the permits and add the missing people to those born abroad (m_migrants_permits, `estimated`). Romania: 146,568 permits at the end of 2025, 19,313 people in the survey, so 1.9% instead of 0.3%. The survey keeps its split by kind of work, and the missing people are spread as in similar countries. Workers from the EU, refugees and families come on top; some permits belong to people who have left. The check is Eurostat's count of all residents born abroad (migr_pop3ctb): within 25% in Greece, Croatia, Lithuania, Portugal and Slovakia. In Bulgaria, Hungary, Poland and Romania it is further off. Romania has 1,171,823 residents born abroad, 6.2% of all, a third of them born in Moldova. How many of them work isn't published, so its 1.9% may still be too low. The rule leaves the other 20 countries with permits as they are, though their surveys may miss people too.

## Some countries

| | born abroad | not citizens | net flow a year | largest origins |
| --- | --- | --- | --- | --- |
| Germany | 21.6% | 14.8% | +0.60% | Poland, Türkiye, Ukraine |
| USA | 20.1% | 9.5% | +0.42% | Mexico, India, China |
| Romania | 1.9%, estimated | 1.9%, estimated | −0.08% | Ukraine, Italy, Spain |
| Qatar | 94.3%, estimated | 94.3% | +1.81% | India, Bangladesh, Nepal |
| Saudi Arabia | 78.1%, estimated | 78.1% | −0.01% | Bangladesh, Yemen, India |
| Singapore | 48.7%, estimated | 40.0% | +0.25% | Malaysia, China, India |
| Philippines | 0.07%, estimated | 0.06%, estimated | −0.16% | China, India, USA |

In Germany and the USA many people born abroad are citizens. They lose jobs by where they were born, and stay like everybody else.

## What was left out, and how gaps were filled

Two rules for the ILO tables, the same for every country. A table is left out if those born here and abroad (citizens and not) add up to less than 95% of all workers: Burkina Faso, Barbados, the Maldives, Nepal and Tokelau by birth, Kyrgyzstan, Mongolia, São Tomé and Tokelau by citizenship, Lesotho in both. It is also left out if the share typically moves by more than ten points from one survey to the next: the Emirates by birth (92, 45, 1, 30, 43%), Kenya by birth and Niue by citizenship.

Elsewhere we start from the UN's count for the country itself, the share of its people born abroad (SM.POP.TOTL.ZS), times the middle value of the ratio between workers and population in countries that have both, of the same income level when there are at least five. The kinds of work follow the odds of the same region and income level, moved by one common factor until they give back the share of all workers. Born abroad is never below a counted share without citizenship. All of this is `estimated`, method m_migrants_fill.

## What the numbers can't say

- **Oman's bulletin has its own nine groups of occupations.** We count its engineering occupations, which hold most labourers, as trades and simple work. Foreigners in the state (2%) have no occupation there. In Saudi Arabia civil servants have none.
- **Within a large group the share from abroad is taken as the same.** Among professionals it is not told apart for doctors and engineers.
- **Singapore** counts work passes. Permanent residents aren't citizens either, but may stay when a job ends, so they aren't in its share.
- **The UN counts differently**: all people, not only workers. In 25 of the 124 countries the two are too far apart to explain by that, and the check says `differs_open`. South Africa, Türkiye, Russia and Ukraine are among them.
- **More without citizenship than born abroad** in Estonia, Latvia, Brunei and Côte d'Ivoire: people born there without the citizenship, or different survey years. Recorded as `differs_explained`.
- **How long people have stayed** and **the law on staying after a job loss** are not in this file yet. The US rule (8 CFR 214.1(l)(2), up to 60 days) and the EU rule (Directive 2004/38 Art. 7(3), at least six months) are read. The Gulf and Singapore come next, with the cost of moving.
- **The net flow is not a forecast.** The engine keeps a country still without a shock and counts only the change from it.

**Not used.** The Gulf Labour Markets and Migration programme copies the registers of the Gulf states, but its terms say that improving a website with information from its site isn't fair use. No figure in this file comes from it.
