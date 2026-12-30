# A number knows where it comes from, and what it was made of

The user, 2026-12-30: "instead of using raw numeric values like "0.78" we should create a new interface and a few factory methods like statistic(0.78, error, "source_url", "description") and assumption(0.78, error, "description of assumption") […] that will allow for deterministic tracing of values - how they were calculated. you can even create a full math formula on the screen based on one number and also the error bands".

**Decision.** In `model/` a number is made by a function that asks for what belongs to it, and is worked with by its own methods:

```ts
const poor = belowLine.multiply(everyone).annotate('People below the poverty line');
poor.divide(all).error(); // one standard error, and which inputs state none
stepsOf(poor); // the formula, each step, each source
```

- **`statistic`** is somebody's published number: value with unit, error, place in a source, what it is. `measured`, `modelled` and `estimated` are the same for facts of countries, with the error not stated.
- **`assumption`** is ours. It needs its reason and how far off it may be.
- **`definition`** is right by definition, such as 12 months in a year. Only these have no error.
- **Nothing else makes a number.** An object put together by hand, a bare `0.5` in a calculation, or dollars plus people don't compile ([mistakes.test.ts](../../model/mistakes.test.ts)).
- **Units** come from one table, [units.ts](../../model/kit/units.ts). A pair that isn't there has no meaning yet.

**What the error is.** One standard error: about two times in three the truth lies no further away. An interval of 95% is divided by 2 × 1.96, also where one side is longer. A low and a high of ours, $a$ and $b$ around the value $c$, become $\sqrt{((b-a)^2 - (c-a)(b-c))/18}$, the spread of the triangle that the [ranges](independent-draws.md) are drawn from. Where one end is further from $c$ than the other, the middle of that triangle isn't $c$, so the ± then says how wide the range is and not that both sides are alike.

**How errors go through a calculation.** Each result knows how far it moves with every number that was given, $s_i$. Its error is $\sqrt{\sum_i (s_i e_i)^2}$. So the squares add up, and it is known which input adds how much. A number that is used twice counts once: a number less itself has no error.

**What follows.**

- Most publishers state no error. We don't guess one: the result then says which inputs lack it, and what the others make is the least it can be.
- Errors that a publisher does state are read by [errors.mjs](../../scripts/data/errors.mjs) into `data/errors/` and stand with their number: `modelled(share(0.0108), …).within({ low: 0.0092, high: 0.0128, covers: 0.9 }, …)`. The build checks that each stands around its number and ships it with the record, so the panel of the (i) says it, and a number worked out from records takes it into its own error. A range of another edition than our number is left out. The data of the ILO and of the World Bank's surveys of income carry none. Not found, though they come from surveys: the US share of tenants who move, and trust in the state in Germany. The US statistics on spending and on pay by occupation state errors for the numbers that we add up and divide, so those have to come in where the sums are made.
- The rule holds where inputs are wrong independently of each other and by little against their size. Dividing by a number that may be off by a quarter of itself makes the true spread more than a tenth wider than the rule says. Then the calculation can be run again with drawn inputs (`evaluate`).
- In the month loop of the engine numbers stay plain, because it works out millions of them. What goes in is to be traced: every fact, rule and figure worked out before a run.
- **Lint keeps it so** in `model/` ([traced-numbers.js](../../scripts/lint/traced-numbers.js)): no bare number, no calculation past the methods, no cast into a number of the world. Sources stand only in [sources.ts](../../model/sources.ts), each with the day it was read. Exact numbers stand only in [definitions.ts](../../model/definitions.ts). A page of ours can't be the source of a published number, only of an estimate.
- None of this proves that somebody opened the page and copied the right number. That stays the second check of every record (`data/checks/`).
- The (i) of a number that is worked out before a run can show its steps and its error from the number itself. The poverty line does ([traced.ts](../../src/engine/traced.ts)): it is made again from the records, and a test holds it to the number of the run in every country.
- The app can't show an assumption or a result of a calculation as a fact yet. Packing one fails with a message.

**Also considered.** Only a total error on each number: then a number used twice counts twice. Ranges with a low and a high through every step: they grow far too wide, as if everything went wrong at once.
