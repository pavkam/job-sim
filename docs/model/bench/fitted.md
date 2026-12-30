# Numbers chosen with a crisis in view

2026-12-30, after the rule "theory first": studies and crises test the engine and set none of its numbers. These numbers in `data/effects` were set so that the engine comes closer to a real crisis. Their crisis proves nothing about them, and the bench marks it as fitted. Found by reading the notes, locators and commit subjects, then checked by hand against each row.

| Effect | File | Default (low to high) | Chosen against | What says so | A study behind it too |
| --- | --- | --- | --- | --- | --- |
| `profits_in_inequality` | model.csv | 0.25 (0 to 1) | inequality, Greece 2008-13 and Spain 2007-13 | its note: "chosen so that the change in inequality comes closer to Greece and Spain after 2008" | no |
| `household_sharing` | model.csv | 0.15 (0.05 to 0.3) | inequality, Greece and Spain | its note: "chosen between what Greece (2008 to 2013) and Spain (2007 to 2013) show" | no |
| `return_to_workforce` | model.csv | 0.8 (0.4 to 1) | unemployment and workforce, Greece 2013 | its note: "fitted so that the model matches unemployment and the workforce in Greece in 2013" | no; Eurostat's average was set aside |
| `phillips_kink` | money.csv | 0.05 (0.0195 to 0.2) | prices, Greece and Spain 2009-16, the United States 2008-12 | its locator: "fitted to three crises" | the shape and the low end, Doser and others (2017); the 0.05 is the fit |
| `rate_unemployment_fade` | money.csv | 0.01 (0.005 to 0.02) | Brazil's policy rate 2015-17 | its locator: "fitted to Brazil 2015-2017" | no |

## Close, but not counted
- `nairu_follow_speed`: its size is from Ball (1999), Ball and Mazumder (2011) and Blanchard, Cerutti and Summers (2015). A commit says the crises "fit a little better" with it, so it was checked against them, not set by them.
- `precautionary_saving_ceiling`: measured by us from saving rates in crises (Eurostat). That is a measurement during crises, not a fit of the engine to them.
- `household_writeoff_rate_slump`: measured on the United States 2007-11.

## What follows
By the rule, each of the five needs a number from theory and the country's own facts, or a study, with the crisis kept as a test only. Until then, the bench marks Greece's unemployment and inequality, Spain's inequality, and the prices of Greece, Spain and the United States as fitted.
