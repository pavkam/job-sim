# What a worker is owed when a place closes

Four different claims, which the model used to add up as months of pay:

| Claim | Why it is owed |
| --- | --- |
| Wages for work done | the work is done and nobody paid it |
| Wages through the notice | the worker works until the last day |
| Pay instead of notice | the place shuts before the notice is over |
| Severance | the law gives it for losing the job |

[claimsAtClosure](../../src/engine/model/closureClaims.ts) keeps each on a line of its own.

- **Notice counts once.** The law gives 3 months and 2 were worked: 1 is due instead of notice, never 3 on top of 2.
- **What was paid is owed no more.** Each payment belongs to one claim, and too much of one pays for no other.
- **0 and unknown are different.** Where the law says 0, 0 is due. Where nobody knows, the line stays open and the sum says that more may be owed. We know no country's wages that were unpaid before a closure, so that line is unknown unless a scenario brings it.
- **It says how long people had worked there**, and whether the place closes or a new owner runs it on. Then neither notice nor severance is due, and the jobs go on.

These are amounts that are *owed*. Who gets them is [another question](estate.md). The runs still use the sum of notice and severance ([closing](closing.md)) and show both orders, staff first and lenders first, since we don't have the rank by country. See the [research note](../research/employee_claims.md).
