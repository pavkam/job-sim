# Industries that work in different ways: mining first

2026-12-29. Sources: `data/sources/industries.csv`; settings with their places: `data/effects/industries.csv`. Downloads in `data/raw/research/` (not in Git). The engine uses none of it yet.

## Mining: two implementations, not one
Our own data already shows the gap. Value added for each mining worker (`sector_value_added` x GDP / (`employment_by_sector` x `employment`), recomputed today): Canada $809,000, Australia $681,000, South Africa $69,000, Zambia $40,000, DR Congo $22,000, Ghana $22,000, Burkina Faso $8,000. For Ghana, DR Congo and Burkina Faso the value added of mining is our own estimate, so those three are rough.

The reason is two ways of mining that react differently:

| Setting | Large company mine | Digging by hand and small mines (ASM) | Source, place | How sure |
| --- | --- | --- | --- | --- |
| Workers for the same output | 1 | about 218 times as many (199 to 495), Ghana gold 2016 | Delve 2019, Ghana profile pp. 30-31; our calculation, `mining_workers_per_output_small` | low: one country, one mineral, rough head counts |
| Share of output | Ghana gold 70% | Ghana gold 30% (5% in the 1990s); DR Congo cobalt 20-30% of the country's output | Delve 2019 p. 30; Delve 2020 p. 277 | medium |
| Workers | Ghana 10,503 (2017, 12 member companies) | Ghana about 1.1 million (estimates up to 1.5 million); DR Congo 0.5 to 2 million; Burkina Faso 100,000-200,000 (old estimate); 44.75 million in 80 countries | Delve 2019 pp. 16, 26, 31; Delve DRC profile, PDF page 5; Delve 2020 p. 9 | low: no country has counted them |
| Formal or not | formal | 70-80% informal in Ghana | Delve 2019 p. 26 | low |
| What the state gets | 40-60% of profits above normal returns over a mine's life is achievable; one-third or more is common; oil 65-85% | little: mostly informal; no measured share found | IMF 2012 pp. 6, 29, `mining_state_take` | medium for large mines |
| When the price falls | sheds jobs; other local jobs follow: 3 of every 10 mining jobs in the US coal bust, 0.2 to 0.95 in booms | keeps going on low costs; laid-off mine workers may start digging | Marchand 2012 pp. 2, 7, `mining_local_job_multiplier`; Bannock 2005 p. 3 | medium; the multiplier is from rich countries |
| When the price rises | slow: new mines take years | fast: people come within months ("an elastic margin of mineral supply"); gold up about 530% in 2000-2020 while hand-dug gold jobs more than tripled | Couttenier 2026, abstract; Ghazarian, Khan 2025 p. 3 | medium on direction, no elasticity |
| People who lose other work | — | start digging when farm income falls, where the ground allows it; moving spreads them out | Couttenier 2026, abstract | medium on direction |
| Machines | the Ghana mines employed 10% fewer in one year after moving to contractors and mechanised underground work | — | Delve 2019 p. 31 | low |
| Around a new mine | men move from farming to skilled manual work, women to services or out of work; stronger when world prices are high; partly reversed when it closes | — | Kotsadam, Tolonen 2016, abstract | medium |
| Who owns it, where profit goes | not opened: the foreign share needs IMF direct-investment data | the miners and local buyers | — | open |

**What the engine could do.** Split `mining` into two parts per country. Large mines: few workers, high pay, profits partly to the state (`mining_state_take`) and partly abroad; the shock comes from world prices. Hand-dug mining behaves like informal work: it takes in people from farming and from other lost jobs, earns little, pays almost no tax, and follows the price fast. For it to scale continuously (no switch), the setting is the share of mineral output from small mines: 30% in Ghana; near 0 in Canada and Australia (our judgement: no source opened).

**A trap in our data.** Labour surveys count 231,000 miners in Ghana (1.6% of 14.2 million workers), against 1.1 million hand diggers in Delve. Most of them are part-time or seasonal and are counted under farming, or not at all. So the small-mining part must not be built from `employment_by_sector` alone. In Burkina Faso the survey count (412,000, 2023) is *above* Delve's old 100,000-200,000. Both need a stated method and the `estimated` mark.

**Where the mix is known.** Output shares: Ghana (gold) and DR Congo (cobalt), from what I opened. Delve's database has more countries, but its data pages are behind a browser check that a program can't pass, and its other country profiles return 404. Elsewhere: estimate the share from Delve's head count where a page gives it, otherwise mark it unknown. A guess from "similar countries" would be weak here: geology, not region, decides.

## Other industries: does each need a second implementation?
| Industry | Second implementation? | Why |
| --- | --- | --- |
| Farming | **yes, own food against farms that sell** | In the East Asian and Mexican crises total employment fell much less than output, with a lot of movement between sectors and kinds of work, and rural households were hit as well (Fallon, Lucas 2002, abstract). Food grown to eat doesn't depend on buyers, and that work takes in people from towns. No measured size; the rule would be ours |
| Oil and gas | **yes, a variant of the large mine** | Few jobs, and the state takes 65-85% of profits above normal returns (IMF 2012 p. 6), so a price fall hits the state budget more than jobs |
| Shops, street trade | no | Street trade is informal work in the shop group; the informal rule covers it |
| Factories (sewing for export, robots) | no | Buyers abroad are already `exports_to`. Machines are a long trend, not a reaction to a slump |
| Hotels and tourism | no new industry | A new buyer (foreign households) is needed, not a new way of working: see tourism.md |
| Building, transport | no | We found no study where they react by different rules, only by different sizes |
| Government | the rule differs by country, not by industry | Spending is cut in slumps in most developing countries: economies.md |

## Not opened, and weak
- Delve's country data (browser check), Delve profiles other than DR Congo (404), CEPR's own page (blocked): Couttenier's abstract read on IDEAS.
- Black, McKinnish and Sanders (2005, US coal) read only through Marchand.
- Foreign ownership of mines and how much profit leaves the country: not found yet.
- South Africa's informal miners: no figure opened.
- Nobody has checked these numbers a second time yet.

## How to repeat
URLs in `data/sources/industries.csv`; `pdftotext -layout`, then the quoted words in each locator. The workers-per-output ratio: (ASM workers / ASM ounces) / (large-mine workers / large-mine ounces), with the 2016 figures of Delve 2019 pp. 30-31; low and high as in the note of `mining_workers_per_output_small`. Value added per worker: the formula above from `data/facts`.
