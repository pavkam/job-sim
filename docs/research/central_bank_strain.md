# The central bank when banks are in trouble

2026-12-29. Made by `scripts/data/central_bank_strain.mjs` from downloads in `data/raw/lending/` (not in Git). Effects in `data/effects/central_bank_strain.csv`.

## Does the central bank cut more when banks are in trouble?
Yes, as far as one careful study finds a rule. Baxa, Horváth and Vašíček (Journal of Financial Stability, 2013) estimate the rate rules of the Federal Reserve, the Bank of England and the central banks of Australia, Canada and Sweden from 1975, with an IMF index of financial stress. Abstract: central banks "often change policy rates, mainly decreasing them in the face of high financial stress". In 2008-2009 all but the Bank of England held their rate "approximately 50–100 basis points lower" than with no reaction to stress, the Bank of England about 250. That was 10-30% of their cuts, half in the United Kingdom.

`rate_cut_bank_strain`: 0.75 points below the usual rule (0.5 to 2.5) while banks hold back, only where the central bank targets inflation. The model has no stress index; banks holding back (bad loans past `credit_threshold`) stands for it. Bond buying (`qe_points`) and the floor (`rate_floor`) are as they were. Emergency loans to banks keep banks open but change no number the model shows, so they have no effect of their own.

## Does what people pay drift away from the central bank's rate?
Not because of a country's own bad loans, for home loans in the euro area. Over 2010-2025 in 11 euro countries the gap between the cost of a new home loan and the ECB's main rate rose 0.004 points per point of bad loans (95% of country draws below 0.033), once the common movement of each year is taken out. Greece with bad loans above 30% paid about the same gap as Germany. The gap did widen everywhere in 2009, by about 2 points, because loan rates follow cuts slowly. That is `loan_rate_pass_through` already, so `loan_spread_bad_loans` is close to zero and nothing is counted twice. It is what weakens cuts in a crisis.

## What the numbers cannot say
- The rule comes from five rich countries with their own currency. For others it is a guess.
- Spreads of loans to companies across the euro area differed more in 2011-2013; they are not measured here.
- Before 2010 the ECB's cost of borrowing for home loans was compiled differently, so those years are left out.
