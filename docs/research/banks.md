# Loans to companies and bank rescues

2026-12-29. Made by `scripts/data/bank_rescues.mjs` from downloads in `data/raw/banks/` (not in Git).

## How much companies owe
`company_debt` in `data/facts/countries_company_debt.csv`: the loans and bonds of non-financial companies as a share of GDP.
- **Measured, 86 countries:** the IMF Global Debt Database (F3T4_S11_POGDP_PT), latest year from 2015. Examples: CHN 144% (2024), DEU 89% (2024), IDN 22% (2024), JPN 116% (2024), USA 74% (2024).
- **Second source:** the BIS total credit statistics for 43 of them (credit to non-financial corporations, market value, end of the same year). 42 agree within 15%. Indonesia differs by 29% (BIS 31%, IMF 22%). That is recorded as not yet explained: the BIS counts bonds at market value and the IMF at face value, and the two may count lenders differently.
- **Estimated, 151 countries:** what banks lend to people and companies there (World Bank FS.AST.PRVT.GD.ZS), times the median share of it that companies owe in measured countries of the same income level. Where the World Bank has no bank credit either, the income level's median company debt is used. Method `m_company_debt_fill`.

## How many loans go bad when output falls
`company_default_output` in `data/effects/bank_rescues.csv`: about 0.25 points more of all bank loans go bad for each 1% that output falls below its trend (middle half 0.05 to 0.75), with a lag of about a year.
- **Data:** World Bank bad loans (FB.AST.NPER.ZS) and real GDP for 42 slumps from 2000 to 2019 in which GDP fell at least 2%. We compare the rise in bad loans, from the last good year to their peak within four years, with how far GDP fell below its trend of the five years before. 2020 is left out, because loan holidays and state guarantees held defaults down.
- **Support:** Jacobson, Lindé and Roszbach (Riksbank, 2011) studied every Swedish company from 1990 to 2009. The output gap and the interest rate drive how many companies default, beyond the companies' own accounts.
- **Limits:** these are all bank loans, households included. The World Bank has bad loans from before 2008 for few rich countries, so Spain, the US and the Baltic slumps are missing. The spread is wide: Cyprus and Bulgaria saw 14-15 points, Turkey and Brazil hardly any. Confidence is low. The household rule `loan_default_unemployment` stays as it is.

## When states rescue banks, and what it costs
From Laeven and Valencia, *Systemic Banking Crises Revisited* (IMF WP 18/206). imf.org refuses programs, so the Internet Archive copy was read. Table 2 (PDF p. 35-38) lists 147 crises from 1970 to 2017 that we could place.
- **When:** `bank_rescue_threshold` is set at the typical peak of bad loans in past crises. That is 11% of loans in high-income countries (PDF p. 22; lower quarter 5%) and 30% in low- and middle-income countries. Their own definition counts a crisis as systemic above 20% (PDF p. 6). No state follows such a rule: rescues start when banks run out of capital or cash.
- **Cost:** `bank_rescue_cost_per_bad_loans` is the direct cost per point of peak bad loans (stored per 1 of bad loans as a share, so 0.56 means 0.56% of GDP per point). In high-income countries it is 0.56% of GDP (middle half 0.24 to 0.99); in others 0.49% (0.22 to 1.03). The paper's medians (PDF p. 20) are 6.7% of GDP in high-income and 10% in other countries, and 3.3% and 9.6% after what states later got back. Our recount of Table 2 by today's income levels gives 6.9% and 9.8%. The link between bad loans and cost is loose (correlation 0.3).
- **Public debt** rose a median 21.1 points of GDP in high-income crises and 16.4 in others over four years (PDF p. 21). Most of that is the slump itself (lost taxes, more benefits), which the simulation makes anyway. It is a check against real crises, not an effect, so nothing is counted twice.

## When loans are written off

The [historical comparison](../model/lost-loans.md) uses [Federal Reserve net charge-offs](https://www.federalreserve.gov/releases/chargeoff/chgallsa.htm), commercial and industrial loans at all US commercial banks. We average four seasonally adjusted annual rates and subtract the 2007 average. In 2009 the increase was 1.83 percentage points. The simulation gives about 0.03 points on its opening loan book. The difference is large even allowing for different denominators.

For Spain, [table 4.18](https://www.bde.es/webbe/es/estadisticas/compartido/datos/csv/be0418.csv) gives doubtful balances. The [Banco de España, November 2013, table 1](https://www.bde.es/f/webbde/SES/Secciones/Publicaciones/InformesBoletinesRevistas/BoletinEconomico/13/Nov/Files/be1311e.pdf#page=22) puts the fall in companies' debt relative to GDP at 5.5 points between 2010 Q2 and 2012 Q4. It includes bonds and transfers to Sareb. Neither measure tells us the net loss on bank loans. In Ireland, too, the [57% discount at which NAMA acquired loans](https://audit.gov.ie/media/omoh5sjx/special-report-111-nama-progress.pdf#page=25) is a transfer price. Final losses depend on later collections and costs.

### Can write-offs be recovered from Spanish bank accounts?

Checked 1 January 2027. [Banco de España, banking supervision report for 2013, p. 102, table A.2.6](https://www.bde.es/f/webbde/Secciones/Publicaciones/PublicacionesAnuales/MemoriaSupervisionBancaria/13/MSB2013.pdf#page=102) gives a useful accounting test. In 2012 the balance of assets written off rose from €57.404 billion to €63.757 billion. Additions of €53.345 billion less removals of €46.988 billion and a €4 million exchange loss reconcile the change. Removals do not identify how much cash lenders recovered. This account covers a much wider set of assets than loans to non-property companies.

For a separate check, [ECB balance sheet stocks](https://data-api.ecb.europa.eu/service/data/BSI/M.ES.N.A.A20+A22.A.1.U6.2240+2250.Z01.E?startPeriod=2007-12&endPeriod=2014-12&format=csvdata) put outstanding Spanish domestic company loans at €892.990 billion in December 2007. This includes property developers. In 2012 the balance fell by €132.459 billion. The [sum of monthly transactions](https://data-api.ecb.europa.eu/service/data/BSI/M.ES.N.A.A20+A22.A.4+5+6+7.U6.2240+2250.Z01.E?startPeriod=2007-12&endPeriod=2014-12&format=csvdata) in the same series (A20, 2240, U6) was −€93.556 billion. The remaining −€38.903 billion includes adjustments. The [ECB reporting guidance](https://www.ecb.europa.eu/pub/pdf/other/mfibalancesheetinterestratesstatisticscebsguidelines201002en.pdf#page=34) explains why changes in carrying value are taken out of transactions. That residual cannot be read as realised losses either.

The [comparison](../model/lost-loans.md#how-far-this-explains-200812) needs yearly write-offs less cash recovered, a matched average book, the same treatment of property throughout, and a 2007 starting rate. None of the three accounts separates all four. Keep the Spanish observation empty and the simulated path visible.

## How much lenders recover

The [European Banking Authority, tables 1 and 18](https://www.eba.europa.eu/sites/default/files/2025-10/9734d851-6f6e-4c52-a519-9524ca6b724d/EBA%20Report%20on%20Insolvency%20Benchmarks.pdf#page=32) follows loans in formal enforcement. Giving countries equal weight, recovery on business loans averaged 42.2% before costs and 37.6% after costs in 2023 Q3. The earlier net figure was 40.6% in 2018 Q4. Average time to recovery rose from 3.0 to 4.2 years. The implied net loss rose from 59.4% to 62.4%, just beyond the model's upper assumption of 60%.

[Tables 9–16](https://www.eba.europa.eu/sites/default/files/2025-10/9734d851-6f6e-4c52-a519-9524ca6b724d/EBA%20Report%20on%20Insolvency%20Benchmarks.pdf#page=23) separate corporate and small-business loans. In Spain's 2023 sample the simple average after costs was 8.5% for corporate loans and 11.8% for small businesses. Weight by the amount in default and the order flips, to 17.2% and 16.7%. They show how much results depend on which countries report cases and whether each loan, each euro or each country gets equal weight. The formal cases exclude many private arrangements. A recovery average tells us neither the order of creditors nor how much more comes back under a new owner. We keep this as a check on the model. [EBA terms](https://www.eba.europa.eu/find-out-about-us/legal-notice) allow use with attribution.

## What the numbers cannot say
- Income levels are today's, not those at the time of each crisis. The paper's medians use the income level at the time.
- Peak bad loans are defined differently from country to country.
- The cost of rescues depends on how much capital banks held, which these numbers do not know.
