# Labour research: who works in what

Status 2026-12-29.

## What is in
- **Taxonomy** (`data/taxonomy/`): 8 labour groups, 39 occupations (+12 details), 28 sectors, `countries.csv`. Occupations are sets of ISCO-08 two-digit codes, sectors are sets of ISIC rev. 4 divisions, so each code lands in exactly one place (`node scripts/data/check_taxonomy.mjs`). Police, fire fighters and the armed forces sit in *Care, health and teaching* to keep eight groups.
- **Facts** for 180 countries and the world (`data/facts/labour.csv`, `labour_more.csv`, `labour_source.csv`): workforce, employment, participation, unemployment rate, employment by group, occupation and sector, group by sector, pay by group, average pay, informal, public sector, self-employed and long-term unemployed shares. **Episodes** (`data/episodes/labour.csv`): USA 2007-2013, ESP and GRC 2007-2015.
- Methods, sources and our own checks are in `data/methods`, `data/sources`, `data/checks/labour_researcher*.csv`. Scripts in `scripts/data/labour*.mjs` rebuild everything from `data/raw/` (not in Git; `labour_download.mjs` fetches it).

## Where it comes from
ILOSTAT: the ILO modelled estimates of November 2026 (headcounts, ISCO major groups, ISIC sections, status in employment), national labour-force surveys held by ILOSTAT (two-digit occupations and industries, occupation by industry, informality, public sector, unemployment duration, earnings). Country groups: World Bank income level and ILO region from the ILOSTAT country table.

## How gaps were filled (all marked `estimated`, with a method)
- Splitting ISCO major groups over our groups, occupations and sectors: the country's own survey (about 128 countries) or the median of surveyed countries of the same income level and region.
- Farming inside the joint ILO group of farm and elementary workers: median ratio to agriculture employment.
- Group by sector: survey cells (major group x industry), care workers placed first in health, care, education and government, builders and drivers in building and transport, factory workers in manufacturing: an assumption, because the survey has no two-digit occupations by industry.
- Missing informal, public-sector, long-term-unemployed shares: cluster median.
- Average pay: ILO earnings of employees where they are 0.5 to 1.0 times the labour cost per worker (labour income share x GDP / workers); elsewhere labour cost times the median accepted ratio.

## Checks done
Totals (majors, sections, groups, occupations, sectors) agree. Rates in range. ILO model employment against national survey totals: 88 of 174 agree within 5%; 17 differ with a coverage reason in the survey notes; 69 are open. Earnings: 96 agree with the accounts-based labour cost (0.5 to 1.0), 44 differ and are recorded as explained by survey partiality (cause not checked per country).

## What it can't say yet
- 54 areas have no ILO modelled estimate at all (South Sudan, Syria, Eritrea, Central African Republic, North Korea, small territories). Five (Afghanistan, Lebanon, Palestine, Sudan, Ukraine) are read at their latest earlier year.
- Employment by sector is only as good as the section-to-sector split; group by sector is partly our ordering assumption.
- Pay is of employees only and is the same for all parts of an ISCO major group. Pay by occupation, automation exposure and the detailed US (BLS) and EU (Eurostat) tables are not done.
- The licence of ILOSTAT data is not verified (their terms page refused our request).
- Episode pay is nominal local currency: no open price index could be read.

## Detailed jobs against published counts (2026-12-29)
Doctors and nurses (World Bank WDI density times population, from WHO and OECD; WHO's own terms limit its table to public health use, so we take the CC BY 4.0 World Bank copy; nurses scaled to ISCO professionals by the US ratio), and primary/early-years teachers (World Bank SE.PRM.TCHR and SE.PRE.TCHR, from UNESCO, CC BY 4.0) now use published head counts in 171, 171 and 157 countries. Against those counts the old US split of the parent occupation was off by a median of 54% (doctors), 34% (nurses) and 29% (teachers); the within-50% rate was 78 of 171, 108 of 171 and 123 of 157. The other detailed jobs (software, accountants, lawyers, shop assistants, cashiers, fast food, lorry drivers, call centres, delivery) have no published count and still use the US split, so expect errors of this size or more outside rich countries.

## Pay by kind of work in rich countries without a figure

Until 2026-12-31 nine rich places in Asia and the Pacific took the middle of Brunei, Hong Kong and Singapore. There many who do simple work come from abroad and earn little. So trades earned 0.39 of the average in Australia. Bahrain, Kuwait, Oman and the Emirates took all rich countries, which is wrong the other way round. Now (`scripts/data/pay_of_rich_countries.mjs`):

- **Korea** has its own survey (ILO, 2022). The old rule left it out, since it doesn't show technicians apart from professionals. **The Emirates** have one of 2009.
- **Japan** has a survey of companies by its Ministry of Health, Labour and Welfare (2024), with pay in 144 jobs for full-time and part-time staff. We placed each job in one of our occupations.
- **Taiwan** has one by its Ministry of Labor (pay of the whole year 2024, full-time staff, seven groups of occupations).
- **Australia, New Zealand, Macao, New Caledonia, French Polynesia and Guam** take the middle of all rich countries with a survey.
- **Bahrain, Kuwait and Oman** take the middle of Qatar, Saudi Arabia and the Emirates, where trades earn 0.34 to 0.41 of the average.

**How good the loan is:** Korea can tell. For trades it would have said 0.80 of the average, and the survey says 0.79. For managers it would have said about 1.9, and the survey says 3.0.

**What it changes:** a tenth of all service jobs goes in one year, with 80% of output kept. After five years GDP is lower by 0.24% in Australia (0.15% before), 0.15% in Korea (0.09%) and 1.18% in Oman (1.56%). In Japan the loan from other rich countries gave 0.70%, and its own survey gives 0.38%, since a worker in shops and restaurants there earns 0.49 of the average and not 0.71: most of them work part-time. With a tenth of office jobs it is 0.96% instead of 0.80%. Taiwan moves by 0.1 points or less. People at work move by 0.3 points or less.

**What is weak:** the loans are guesses. Australia publishes its own figures, but its office refuses programs, and New Zealand's table needs an account: a person can fetch both (docs/LATER.md). In Japan companies with fewer than 10 workers and public servants aren't in the survey. Which of our occupations each of the 144 jobs belongs to is our judgement, and nobody else has looked at it yet. Taiwan's survey of households (May 2023, pay for a month without bonuses) gives trades 0.84 instead of 0.71, since it has one number for craft, machine and simple work.
