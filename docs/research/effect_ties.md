# Effects that are likely wrong together

For proofs (the lead, 2026-12-30). Every effect is drawn within its range on its own. Some come from the same study, the same crises or the same channel, so their errors are unlikely to be independent. `data/ties/effects.csv` lists 17 groups, made by `scripts/data/effect_ties.mjs`. The script checks every id against `data/effects` and skips effects with no range.

**Form.** `direction` +1 means the effect moves towards its high when the group's common cause is up, −1 towards its low. `rho` is its loading on that cause: two members correlate by ρᵢ ρⱼ dᵢ dⱼ. `rho_low` and `rho_high` give the range. `basis` says where the number comes from:
- formula: one follows from the other (`informal_crowding`, ρ = 1).
- study: the same estimate or regression (jobs per sales, worry, world-demand prices, training programmes, infant deaths).
- judgement: shared literature or crises.

**Largest groups.**
- `slumps_hit_luxuries`: 44 spending elasticities from the same downturns. Goods above 1 go to their high and the rest to their low.
- `spending_cut_after_job_loss`: the spending drops after job loss and, more loosely (ρ 0.5), the deciles of `mpc_by_band`, which already move together in a draw.
- `retired_or_disabled`: the same survey answer split two ways, so the two kinds go opposite ways.
- `harm_after_job_loss` and `banking_crisis_depth`: the same studies, and above all the same crisis of 2008.

**Evidence.** Published posterior correlation matrices are rare. Smets and Wouters (2003) and Leeper, Traum and Walker (NBER w21433) report posterior means and intervals, not correlations. Leeper and others do show that the long-run multiplier depends on the monetary-fiscal regime (1.9 against 0.7), which supports tying the multipliers. Ball, Leigh and Loungani find that Okun coefficients correlate 0.49 across two periods, about persistence, which we don't use here. So most ρ are our judgement, and are marked so.

**Left untied on purpose.**
- The 250 cohort multipliers: different people in each, and a shared denominator of thousands, so the sampling errors are nearly independent.
- The team's own rules in `model.csv`: no shared evidence.
- Policy settings without a range.
- `informal_absorption_share`: weakly tied to crowding through the same coefficient, but it can't sit in two groups.

**How much it changes.** With these groups the 90% bands of GDP and jobs in 2045 move by −15% to +18% of their width (USA, Germany, India and Brazil, three stories). An upper bound, every effect tied toward harm, makes them about twice as wide; nobody measured such a tie, so we don't use it.
