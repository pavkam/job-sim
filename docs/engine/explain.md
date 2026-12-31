# How the (i) gets its explanation

## In plain words

Every number on screen has a small (i). One click shows what the number is, the records it rests on with their source, year, quality and checks, how it was calculated step by step, and for simulated numbers the effects that drove it with their ranges. The app doesn't write these texts. It asks the simulator, which builds them from the run itself, so the explanation always fits the number.

## Two kinds of questions

**A fact**, such as the workforce of a country. The explanation lists the record and, where we calculated or estimated it, the method in plain words and its formula. The quality shown is the worst of the records behind it: estimated before modelled before measured.

**A simulated number**, such as GDP in month 60. The explanation has:

1. **Steps.** The value before the shock, then each cause that moved it, then the value in this month. Causes come from the run: every series is kept as its start plus parts named after what pushed them, and the parts add up (see [The month](../model/month.md#causes)). For people in a place that starts empty, such as those who died early, the steps are the number added in each year.
2. **Facts.** The facts the series starts from, kept in one list for each series, and for a place the facts that decide who ends up there.
3. **Effects.** Every effect behind the causes that are at work in this month, followed up the whole chain: GDP falls because spending falls, which falls because people lost pay, so the wage curve is among the effects of GDP. Each effect shows its range and sources, and is marked where the evidence comes from other places. Causes measured together, the groups in `model/effects/ties.ts`, are varied together in the band; how strongly is our judgement.
4. **Limits.** What someone may take for a mistake, in plain words: that a simulation isn't a forecast, that the world adds up countries, what the chosen policy answer leaves out.

The chain is found like this: start with the series asked for; for each cause at work this month, add its effects, and if the cause comes from another series, look at that series too, until no new series turns up.

**Why.** Three lists are kept by hand: which causes a series has (with their words and effects), which facts each series starts from, and which effects decide each place. Tests fail when a run reads a fact that no list names, or when an effect that moves a run is named by no cause and in no page of the model. So adding a mechanism means adding it to these lists, and the (i) can't silently miss it. [ARCHITECTURE.md](../ARCHITECTURE.md) plans to let each block declare its own.

## In the code

- Facts: [`explainFacts`](../../src/engine/explain.ts). Simulated numbers: [`explainRun`](../../src/engine/explain.ts), with the chain of effects in [`effectsBehind`](../../src/engine/explain.ts).
- The causes of each series, in plain words: [`CAUSES`](../../src/engine/model/causes.ts), put together from one file for each part in [`series`](../../src/engine/model/series), and what decides each place: [`PLACE_EFFECTS`](../../src/engine/model/series/places.ts).
- The facts behind each series: [`FACTS`](../../src/engine/explain.ts), from the same files.
- Effects from other places: [`markBorrowed`](../../src/engine/model/effects.ts).
- What the app gets: [`Question`](../../src/contract/simulator.ts) and [`Explanation`](../../src/contract/simulator.ts).
