# States that cut back when debt rises

2026-12-29. Made by `scripts/data/fiscal_reaction.mjs` from downloads in `data/raw/fiscal/` (not in Git). Effects in `data/effects/fiscal_reaction.csv`, method `m_fiscal_reaction`.

## One rule, no threshold
States answer their own debt. For each point by which debt to GDP rises, the primary balance (taxes minus spending, without interest) rises by about 0.034 of a point of GDP the next year (`fiscal_debt_response`). The balance moves there gradually: 0.57 of last year's balance carries over (`fiscal_balance_persistence`).

- Euro area 1970-2013 (Checherita-Westphal and Žďárek, ECB WP 2036): "The primary balance improves by about 0.03–0.05 for every 1 percentage point increase in the debt-to-GDP ratio". Over the crisis the response almost doubled (0.029 + 0.022).
- 56 countries (Mendoza and Ostry 2008): 0.038 overall, 0.022 for low-debt industrial countries, 0.041 for low-debt emerging ones. The response is much weaker in emerging countries with debt above 50% of GDP.

High-debt states therefore cut in slumps because their debt is high, not because they cross a line. That is the pattern Égert (2012) describes for OECD states above 90% (cited in `state_spending_elasticity_rich`), without a switch.

## How it fits with what exists
`state_spending_elasticity_rich` (about 0) and `_developing` (0.5) stay as the reaction to the cycle. The ECB paper finds the output gap "not found statistically significant" too, so the cycle and the debt rule are two parts of one equation, not two rules for the same thing.

| Where | Value |
| --- | --- |
| default, all | 0.034 |
| lenders lose trust (euro crisis, IMF programmes) | 0.05 |
| rich states with their own currency and central bank | 0.02 |

## Taxes or spending
`fiscal_tax_share` 0.46 (0 to 0.9), from Eurostat government finance, 2014 against 2009, in ten EU states that consolidated. Revenue rose 2.75 points of GDP on average, and spending without interest fell 3.20. Greece and Portugal raised taxes most; Ireland, Latvia and Lithuania cut spending.

## What the numbers cannot say
- Fiscal fatigue: at very high debt the response weakens again (Ghosh et al.). This is not modelled, so for Japan the rule overstates the saving.
- The reaction to bond yields themselves: no estimate was found. The crisis value stands in for lost trust.
- No size for IMF programmes was opened: the IMF's evaluation pages refuse programs.
- Shares of a falling GDP understate the cuts in money.
- This is a rule from the past, not a forecast of what any government will do.
