# What informal work pays

The lead's question, 2026-12-30: how much less do people earn when they fall back on informal work? The model took 42%, our own rule. It is now two parts, since they are different things.

## Two parts

1. **`informal_pay_gap`, 0.07 (0 to 0.3).** What informal work pays the same person, against formal work. Bargain and Kwenda (IZA DP 4711) follow the same people in panels with person fixed effects. Their Table 3 gives log hourly earnings, at the mean and at the 0.2 quantile:
   - Brazil (PME 2002-07): informal employees −0.052 (−0.078), self-employed −0.002 (−0.060).
   - Mexico (ENOE 2005-08): −0.038 (−0.082) and +0.161 (+0.017).
   - South Africa (LFS 2001-07): −0.213 (−0.322) and −0.151 (−0.407).

   Without fixed effects the gaps are far larger (South Africa −0.63), so most of the raw gap is who works informally. Badaoui, Strobl and Walsh (DP 3151) find that the gap for South African men disappears once pay is net of taxes and fixed effects are used.
2. **`lasting_pay_loss`, 0.2.** What losing a job costs whatever comes next. The engine has it already, and it falls on those who fall back on informal work. It must not be counted again for the same people. It agrees with Hoek (IZA DP 2291): displaced Brazilian manufacturing workers earned 0.20 to 0.26 less a year later, by difference in differences. In Mexico, plant closings cost 4.7% to 7.5% an hour (Arias and Lederman, PRWP 10536).

## Crowding

`informal_pay_crowding` is now −0.5 (0 to −0.85), fading with a mean time of 60 months. The study's −0.85 (Dix-Carneiro and Kovak) is an upper bound: regions hit harder also lost demand. The fall was there by 2000 and had gone by 2010, after tariff cuts in 1990-95.

The effect is per 1% of the pool, so a larger pool already thins it, and nothing shows the elasticity itself changes with the pool's size. It is meant for informal work outside farming, `informal_share_nonfarm`: ILOSTAT SDG 8.3.1 by economic activity, ECO_SECTOR_NAG, 147 countries, India 0.79 in 2025. `informal_entry_added_output` mirrors it, now 0.5 (0.15 to 1).

## What the numbers can't say

No study I could open follows laid-off formal workers into informal jobs on their own. The pay gaps are hourly: in the first months fewer hours cut monthly pay further, and in Brazil hours recover within a year. The evidence covers three middle-income countries. Poorer countries move towards the high end only by a stated rule.
