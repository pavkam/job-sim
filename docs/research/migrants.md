# Workers from abroad

What the engine can know about the people who work in a country but were born elsewhere: how many, in which kinds of work, with or without citizenship, from where, and how many arrive in a normal year. Script: `scripts/data/migrants.mjs`. Facts: `data/facts/labour_migrants.csv`.

## What was found

- **Born abroad and without citizenship, by kind of work.** Labour force surveys ask both questions. ILOSTAT publishes the answers by the ten large groups of occupations: EMP_TEMP_SEX_OCU_CBR_NB_A by place of birth, EMP_TEMP_SEX_OCU_CCT_NB_A by citizenship. We use the newest year of each country. A few countries, Qatar among them, publish only skill levels; those are used where the large groups are missing. That covers 124 countries by birth and 117 by citizenship.
- **Bahrain and Singapore** count these workers themselves: the labour market regulator (state, companies and homes, second quarter of 2023) and the work passes.
- **Saudi Arabia, Kuwait, Oman and the Emirates are empty: to be read at their statistics offices.** They aren't estimated, because the UN stock gives about half of what Bahrain and Qatar count. The ILO's figure for the Emirates swings too much to use. There is no row for the world either: without these four it would come out clearly too low.
- **Our eight kinds of work** are cut differently from the ten large groups. Each kind is a mix of two-digit occupations, and the country's own employment in those (EMP_TEMP_SEX_OC2_NB_A) weighs the share of its large groups. Weighted by employment, the kinds give back the share of all workers within 10% in 90 of 110 countries by birth and 81 of 102 by citizenship. Where they don't, the tables are from different years or have large groups without a split.
- **Origins** come from UN DESA International Migrant Stock 2024, Table 1, mid-2024: for 229 destinations, the share of the people born abroad who come from each country. Origins under 0.1% are left out, and the check says how much of the stock the named ones cover.
- **The normal yearly flow** is the World Bank's SM.POP.NETM, from the UN's World Population Prospects, over the population, a mean of 2015 to 2024. Single years swing too much: Germany shows +1.4% of its people in 2015 and −0.4% in 2025. It is a net number, arrivals less departures.
- **Money sent home and sent out** is already held as remittances_in_share_gdp and remittances_out_share_gdp (`data/facts/flows.csv`).

## Some countries

| | born abroad | not citizens | net flow a year | largest origins |
| --- | --- | --- | --- | --- |
| Germany | 21.6% | 14.8% | +0.60% | Poland, Türkiye, Ukraine |
| USA | 20.1% | 9.5% | +0.42% | Mexico, India, China |
| Romania | 0.3% | 0.3% | −0.08% | Ukraine, Italy, Spain |
| Qatar | 94.3%, estimated | 94.3% | +1.81% | India, Bangladesh, Nepal |
| Singapore | 48.7%, estimated | 40.0% | +0.25% | Malaysia, China, India |
| Philippines | 0.07%, estimated | 0.06%, estimated | −0.16% | China, India, USA |

In Germany and the USA many people born abroad are citizens. They lose jobs by where they were born, and stay like everybody else.

## What was left out, and how gaps were filled

Two rules for the ILO tables, the same for every country. A table is left out if those born here and abroad (citizens and not) add up to less than 95% of all workers: Burkina Faso, Barbados, the Maldives, Nepal and Tokelau by birth, Kyrgyzstan, Mongolia, São Tomé and Tokelau by citizenship, Lesotho in both. It is also left out if the share typically moves by more than ten points from one survey to the next: the Emirates by birth (92, 45, 1, 30, 43%), Kenya by birth and Niue by citizenship.

Elsewhere we start from the UN's count for the country itself, the share of its people born abroad (SM.POP.TOTL.ZS), times the middle value of the ratio between workers and population in countries that have both, of the same income level when there are at least five. The kinds of work follow the odds of the same region and income level, moved by one common factor until they give back the share of all workers. Born abroad is never below a counted share without citizenship. All of this is `estimated`, method m_migrants_fill.

## What the numbers can't say

- **Within a large group the share from abroad is taken as the same.** Among professionals it is not told apart for doctors and engineers.
- **Singapore** counts work passes. Permanent residents aren't citizens either, but may stay when a job ends, so they aren't in its share.
- **The UN counts differently**: all people, not only workers. In 28 of the 124 countries the two are too far apart to explain by that, and the check says `differs_open`. South Africa, Türkiye, Russia, Ukraine and Romania are among them.
- **Romania's 0.3% is too low.** Eurostat counts 368,670 people without citizenship on 1 January 2025, 1.9% of all (migr_pop1ctz), 1,171,823 born abroad, 6.2% (migr_pop3ctb), a third of them in Moldova, and 146,568 valid permits for work at the end of 2025 (migr_resvalid). The labour force survey finds only a small part of these workers. A rule for all countries with such permits comes next; until then don't rest anything on the Romanian value.
- **More without citizenship than born abroad** in Estonia, Latvia, Brunei and Côte d'Ivoire: people born there without the citizenship, or different survey years. Recorded as `differs_explained`.
- **How long people have stayed** and **the law on staying after a job loss** are not in this file yet. The US rule (8 CFR 214.1(l)(2), up to 60 days) and the EU rule (Directive 2004/38 Art. 7(3), at least six months) are read. The Gulf and Singapore come next, with the cost of moving.
- **The net flow is not a forecast.** The engine keeps a country still without a shock and counts only the change from it.

**Not used.** The Gulf Labour Markets and Migration programme copies the registers of the Gulf states, but its terms say that improving a website with information from its site isn't fair use. No figure in this file comes from it.
