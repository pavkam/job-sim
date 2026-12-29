# Evidence checks (reviewer)

Scripts that compare the facts in `data/facts/` with a second read of the sources. They write `data/checks/<topic>_review_*.csv`. Written independently of `scripts/data/`.

| Script | What it does |
| --- | --- |
| `labour_reread.mjs DIR` | Every labour fact against a fresh ILOSTAT download (`DIR` holds the filtered indicator files) |
| `labour_wdi.mjs` | Labour facts against World Bank WDI read through Data360 |
| `labour_groups.mjs DIR` | Recomputes the eight labour groups for countries with their own survey |
| `labour_internal.mjs` | Sums, ranges, group shares, world against sum of countries, provenance gaps |
