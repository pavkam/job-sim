# Worry about jobs

People who keep their job also spend less when they fear for it. This file defines a measured index of that worry, shows what drives it, and turns it into the extra saving of `spending.md`.
- **Records:** start values in `data/facts/labour_worry.csv`, checks in `data/checks/labour_worry.csv`, effects in `data/effects/labour_worry.csv`.
- **Script:** `scripts/data/labour_worry.mjs`.

## The index

**What it is.** Each month the European Commission asks people in every EU country whether unemployment will rise or fall over the next 12 months. The balance is those who say it will rise less those who say it will fall, of 100 (Eurostat `ei_bsco_m`, adjusted for the season).

**Start values.** `unemployment_worry` is the mean of December 2025 to November 2026, for 27 countries. All 27 agree with the Commission's own file.

**Range.** The balance ran from about −30 in good years to 73-93 at the worst:

| Country | Peak | When |
|---|---|---|
| Greece | 92.9 | December 2011 |
| Portugal | 85.6 | February 2009 |
| Ireland | 80.9 | March 2009 |
| Germany | 78.3 | May 2009 |
| Spain | 73.2 | April 2020 |

**Not found:** an open measure for countries outside the EU. The University of Michigan survey and Gallup have their own terms, and the OECD's confidence index doesn't ask about jobs. Outside the EU the index can start at 0 and show only the change.

## What drives it

**Our calculation:** 8,468 country months since 2000, within each country.

> worry = 7.7 × the rise of unemployment over the last 12 months + 0.70 × the level of unemployment

- **The speed counts most.** A rise of 1 point in a year adds 7.7 (the middle half of the 27 countries: 6.6 to 11.2). The same level 1 point higher adds only 0.7, and countries differ even in its sign (−0.5 to 2.2): people get used to a high level.
- **So worry rises at first and then turns around** once unemployment stops rising, even while it stays high. That is the pattern we expected.
- **Not tested:** the effect of benefits and debts on worry. Sverke and others (below) find that job insecurity hurts work less in welfare states with strong protection, but that is about work, not worry.

## From worry to spending

1. **Worry foretells unemployment.** One point of worry comes with 0.024 points more unemployment a year later (0.011 to 0.039 across countries).
2. **The unemployment people expect** is therefore about unemployment now + 0.024 × the change of worry. That is the measure on which Carroll, Slacalek and Sommer find 0.20 points more saving per point, with wealth and credit held apart (Table 3; 0.03 to 0.35 across their models). It is `precautionary_saving`, at most `precautionary_saving_ceiling` 5 points.
3. **In the model,** people in work save by the worry index itself (`docs/model/spending.md`), so `expected_unemployment_per_worry` is evidence for the size of that rule, not a step of it. As a check: if unemployment rises 10 points in a year, people expect about 12 points, and 0.20 × 12 gives about 2.4 points more saving, half the ceiling. This is our arithmetic, not a run.
4. **Nothing counted twice.** Worry acts only on people still in work. Job losers' cuts are in `consumption_drop_*`, and lost home values in `housing_wealth_effect`. In the model, worry is not a second cause besides unemployment: it is how unemployment reaches those in work.

## Do people with low pay cut back too?

Yes. The Commission's survey by income quarter (questions 7 and 9, within each country, 11,100 country months each) shows planned large purchases fall just as much in every quarter:

| Income quarter | Planned large purchases | Planned saving |
|---|---|---|
| Lowest | −0.22 | −0.11 |
| Second | −0.22 | −0.15 |
| Third | −0.21 | −0.17 |
| Highest | −0.21 | −0.15 |

Both columns are points of the balance per point of worry.
- **What this means:** people plan to save less, not more, when worry rises, because they expect less income. But all of them put off cars, furniture and large purchases. The lowest quarter plans to save almost never (mean balance −38).
- **Other studies:**
  - Carroll, Dynan and Krane (abstract) find precautionary wealth only for middle and higher incomes.
  - Harmenberg and Öberg (abstract, Italian households) find that durables respond strongly to unemployment risk and other spending hardly.
- **So:** the extra saving applies to everyone in work, and it falls mostly on large purchases. That fits the split by kind of goods in item A.

## Worry and what people make at work

**Sverke and others (2019)** pooled 53 studies with 21,461 workers (Table 2, PDF p. 11). Job insecurity goes with lower task performance:
- correlation −0.14, or −0.17 corrected for measurement;
- −0.04 in the 10 studies that followed people over time, where the range includes zero;
- weakest in Scandinavia (−0.04), strongest in southern Europe (−0.20).

**Not found:** a measured size, such as output per worker per point of worry. A correlation can't be turned into one. A small loss would be our own judgement, and the evidence that follows people over time doesn't rule out zero. **Decision:** the user asked for a slight loss, so `worry_output` is our own guess, marked as such. People in work make 1% less at the highest worry (100), in proportion below it, from 0 to 2%. The low end of 0 is what the studies that follow people over time allow.
