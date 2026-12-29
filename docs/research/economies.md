# Kinds of economy: which differences change the rules

2026-12-29. Literature only, no new country figures yet. Sources: `data/sources/economies.csv`; thresholds and findings with their places: `data/effects/economies.csv`. Downloads: `data/raw/research/` (not in Git).

## The short answer
The user asked whether a base `CountryEconomy` with subclasses such as `ServicesOrientedEconomy` fits. The evidence says: **one set of rules for every country, plus a few traits that a country can have several of**. Most of what makes economies different (which kinds of business, what households and companies buy, benefits, taxes, informality, imports) is already a number per country in our data, and the model's loop turns those numbers into different reactions. A services subclass would only repeat them. Only a handful of differences change a rule: its sign, its size or its speed. Those should be traits whose strength follows a measured number. A threshold only gives the trait its name in the app (agreed with the architect: mechanisms scale with the fact, they don't switch on).

## Differences that change a rule
| Trait | Measured by | Line used in the literature | What changes | How sure |
| --- | --- | --- | --- | --- |
| **The state spends less in a slump** | income level, quality of institutions; could be measured per country as the correlation of state spending with GDP | none; sign of the correlation | Our model keeps state spending as before. That fits rich countries: about 80% (17 of 21) spent the same or more in bad times, 1960-2009. More than 90% of developing countries (67 of 73) spent *less*, so the state deepens the slump. Since 2000 about a third (26 of 73) have changed, mostly those with better institutions (Frankel, Végh, Vuletin 2013, pp. 2 and 5; Kaminsky, Reinhart, Végh 2004) | high on the direction, no size |
| **High public debt** | `public_debt` (we have it) | 60% of GDP (Ilzetzki, Mendoza, Végh; Nickell, Tudyka) | Extra state spending lifts GDP less: over two years about nothing above 92% of debt, 0.6 below 17% (Huidrom et al. 2019, p. 13). Ilzetzki et al. find -3 in the long run above 60%, read only through Huidrom et al.'s Table 2. Auerbach and Gorodnichenko (2017) disagree that it turns negative | medium |
| **Fixed exchange rate** | IMF or Ilzetzki-Reinhart-Rogoff classification | peg or narrow band | Shocks from world prices hit output harder under a peg, and bad shocks more than good ones (Edwards, Levy Yeyati 2005; Céspedes, Velasco 2012). State spending lifts GDP under a peg and not under a float (Ilzetzki et al. 2013) | medium; abstracts only |
| **Commodity exporter** | commodity share of goods exports | more than 60% (UNCTAD 2023, p. 8 of the PDF; 101 of 191 countries in 2019-2021) | The big shock comes from world prices, not from home spending. Profits from oil or ore don't depend on home customers. Investment falls more where banks and markets are shallow (Céspedes, Velasco) | high for the definition |
| **Tourism-dependent** | travel and tourism share of GDP | direct share above 5% of GDP, or total above 14-15%, or net income from foreign visitors above 4-5% (Milesi-Ferretti 2021, p. 10) | A new way in: households of *other* countries cut travel. In 2020 the tourism share was "the single most important predictor" of the shortfall in growth: median more than 11 points against 6 for others (p. 8) | high for 2020; see tourism.md |
| **Emerging market** | income level, foreign-currency debt | none | Money from abroad comes in good times and leaves in bad ones, and central banks there often raise interest in bad times (Kaminsky et al. 2004). Sudden stops are likelier with debt in dollars and few goods to sell abroad (Calvo et al. 2008). Household spending swings *more* than income (Aguiar, Gopinath 2007) | medium |
| **Much informal work** | `informal_share` (we have it) | none found | Informal work grows in a slump, a safety net, but *less where it is already large* (Loayza, Rigolini 2011, abstract). Our own rule `informal_work_from` does the opposite: it starts only above 50%. See the question below | medium on the direction |
| **Remittances** | remittances received, share of GDP | none found | In sudden stops capital fell 14.8% in the first year while remittances rose 6.6% (World Bank GEP 2015, ch. 4, PDF page 3). They are steadier than other money from abroad but don't move against the cycle (De et al. 2016) | medium; see flows.md |

Institutions of single countries (how housing loans, support, pensions or foreign workers work there) are in the country dossiers of task 440; this page keeps what holds across countries.

## Differences that only change numbers we already have
- **Services, industry, farming.** Construction and factories swing most in usual slumps, but in our model that follows from what households and investment buy from each kind of business, already measured per country (input tables, `sector_household_share`).
- **Safety net.** Taxes and benefits absorbed 47% of an unemployment shock in the EU against 34% in the United States, from 25% in Estonia to 56% in Denmark for an income shock (Dolls, Fuest, Peichl 2012, abstract; IZA DP 4917, p. 6). Our benefit facts carry this.
- **Openness.** Smaller multipliers in open economies (Ilzetzki et al.) are what our import shares already do.
- **How much unemployment follows output (Okun).** It differs a lot between countries, partly for reasons in each labour market, and not by job protection law (Ball, Leigh, Loungani 2017, abstract). A review of 1,213 estimates finds that how it is estimated matters as much (Porras-Arena, Martín-Román 2022). In our model it is a result, never an input.

## What we should not model
- **A switch at a threshold.** Thailand at 11.9% and 12.1% must not run differently.
- **Exchange rates and central banks.** The model has no prices or interest rates. The fixed-rate trait can only be shown, not simulated.
- **"Too much finance."** Above private credit of 100% of GDP more finance stops helping growth (Arcand, Berkes, Panizza 2015). That is long-run growth, not how a slump spreads: a label at most.
- **A size for procyclical state spending.** The studies give correlations, not how much a state cuts per point of GDP. A rule would be ours and marked so.

## Open question for the architect
`informal_work_from` (0.5, our judgement) lets people fall back on informal work only where it is already more than half of all work. Loayza and Rigolini find the move strongest where informality is *small*; the model's own note cites Bosch and Maloney (2008), who find no extra move in Brazil and Mexico. I'd keep the rule but let it scale with `informal_share` instead of starting at 0.5, and keep its confidence low.

## What I could not open
Publisher PDFs of NBER, the IMF, the IADB and UNCTAD's own site refuse programs (HTTP 403). I read the full text of Huidrom et al., Frankel et al., Kaminsky et al. (MPRA copy), Dolls et al. (IZA copy), Milesi-Ferretti, UNCTAD (UN digital library copy), the World Bank GEP chapter and Loayza-Rigolini's working paper. Only the **abstracts** of Ilzetzki-Mendoza-Végh, Ball-Leigh-Loungani, Edwards-Levy Yeyati, Céspedes-Velasco, Aguiar-Gopinath, Calvo et al., Ilzetzki-Reinhart-Rogoff, Arcand et al. and Porras-Arena et al. The World Bank book *The Long Shadow of Informality* (whether informal and formal output move together) and the IMF exchange rate report (AREAER) were not opened.

## How to repeat
Each source's URL is in `data/sources/economies.csv`. Abstracts: the NBER paper pages (`https://www.nber.org/papers/w16479` and so on) and IDEAS/EconPapers pages open with any generic program; PDFs from the repository copies named in the licence column. `pdftotext -layout`, then the quoted words in each locator find the passage; pages are the printed page numbers unless "PDF page" is said.
