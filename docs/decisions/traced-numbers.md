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
- In the month loop of the engine numbers stay plain, because it works out millions of them. What goes in is to be traced: every fact, rule and figure worked out before a run. A number of a run is traced when somebody clicks it, see below.
- **Lint keeps it so** in `model/` ([traced-numbers.js](../../scripts/lint/traced-numbers.js)): no bare number, no calculation past the methods, no cast into a number of the world. Sources stand only in [sources.ts](../../model/sources.ts), each with the day it was read. Exact numbers stand only in [definitions.ts](../../model/definitions.ts). A page of ours can't be the source of a published number, only of an estimate.
- None of this proves that somebody opened the page and copied the right number. That stays the second check of every record (`data/checks/`).
- The (i) of a number that is worked out before a run can show its steps and its error from the number itself. The poverty line does ([traced.ts](../../src/engine/traced.ts)): it is made again from the records, and a test holds it to the number of the run in every country.
- The app can't show an assumption or a result of a calculation as a fact yet. Packing one fails with a message.

**A number of a run.** The engine stays written in ordinary arithmetic, and the build makes a second copy of it from the same source. In that copy every `a * b` and `Math.max(a, b)` can note what it did. It is loaded when somebody clicks a number: it runs the country again up to the month before without noting anything, then notes one month. What came from the month before is shown as given, and a click on it does the same one month earlier.

Measured on 2026-12-30 for the United States over 15 years with 3% of jobs lost in each of five years, on a laptop with Node 24, as the median of 60 runs, four times in turn:

| What | Time | Memory |
| --- | --- | --- |
| A run today | 86 ms | |
| The second copy, noting nothing | 101 ms | |
| The first click on month 120, once the code is loaded | 201 to 219 ms, the next four 101 to 157 ms | 30 MB for 304,000 steps |
| Twelve months noted in a row | 365 ms | 148 MB |
| The start noted too, with its 3 million steps | 0.5 s | 262 MB |
| How far the clicked number moves with each step, in one pass backwards | 30 to 64 ms | |
| The number objects of `model/kit` for 311,000 steps with one input | 0.2 to 0.4 s | 264 MB |
| The same with 300 inputs, only 6,000 steps | 0.2 s | 127 MB |

- With a month noted, every series of the run up to that month is the same to the last bit as today: the United States and India, months 3, 13, 60, 120 and 180, up to 92,853 values. Each noted step gives its number when worked out again. **Both checks are needed.** At first each step was right by itself and the month still differed by a few people: a noted number is an object, so as the key of a map it was never found again. Keys, comparisons and conditions have to read the plain value.
- The second copy is 17% slower while it notes nothing (27% in India). So it doesn't replace the engine: ranges and the world keep today's. Its code is about 110 KB packed, fetched with the first click.
- Number objects in the month loop are out: each keeps a list of all inputs it depends on, and in a run these are hundreds.
- **The notes alone explain nothing.** Tax on pay in month 120 is 71,000 steps, and written out the tax of a single group fills 17,000 characters and more. Steps that mean something need a name in the engine's code, and a test that every shown number comes apart into few named steps. That is the real work, and it can go file by file.
- **The name of a step is the label of its equation** in [equations.md](../model/equations.md), such as W8, and no new word. So a step, its formula and its proof belong together, and a name without an equation fails the test.
- In the usual engine a name costs nothing: a function that gives back its number. If a run gets more than 1% slower with it, it goes out again.
- **A test holds the two copies together:** the same run in both gives the same bits, for some countries and one run of the world. Otherwise the (i) would in time explain a number that the page doesn't show.
- Numbers that the engine keeps as "start plus change" lead in a circle: tax = start + change, change = tax − start. There the formula of the number itself has to be named.
- The start stays traced by its own objects ([traced.ts](../../src/engine/traced.ts)), and a fact taken from the graph has to keep its object in the second copy. Then the trace ends at sources.
- The error of one month's steps isn't the error of the run, because the month before is uncertain too. The panel keeps the ranges for that.
- Not measured: a phone, and a click in a run of the whole world. That one needs what the other countries bought and charged in each month, kept from the run.

**Also considered.** Only a total error on each number: then a number used twice counts twice. Ranges with a low and a high through every step: they grow far too wide, as if everything went wrong at once.
