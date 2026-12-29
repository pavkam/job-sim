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

## Detailed jobs against published counts (task 209, 2026-12-29)
Doctors and nurses (World Bank WDI density times population, from WHO and OECD; WHO's own terms limit its table to public health use, so we take the CC BY 4.0 World Bank copy; nurses scaled to ISCO professionals by the US ratio), and primary/early-years teachers (World Bank SE.PRM.TCHR and SE.PRE.TCHR, from UNESCO, CC BY 4.0) now use published head counts in 171, 171 and 157 countries. Against those counts the old US split of the parent occupation was off by a median of 54% (doctors), 34% (nurses) and 29% (teachers); the within-50% rate was 78 of 171, 108 of 171 and 123 of 157. The other detailed jobs (software, accountants, lawyers, shop assistants, cashiers, fast food, lorry drivers, call centres, delivery) have no published count and still use the US split, so expect errors of this size or more outside rich countries.
