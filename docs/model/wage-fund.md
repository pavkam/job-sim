# When a fund pays wages that an employer can't

In many countries a fund pays workers a part of what a failed employer owes them. Then it asks for that money itself.

Workers are owed 20, a lender 100, and the things are worth 60. The fund pays 12 first:

| Who comes first | Workers get | The fund gets back | The lender gets | Fund loses | Workers lose | Lender loses |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Workers | 12 + 8 | 12 | 40 | 0 | 0 | 60 |
| Lender | 12 + 0 | 0 | 60 | 12 | 8 | 40 |

**All losses together are 60 in both cases.** The fund moves a loss, it doesn't undo it. And no dollar is asked for twice: once the fund has paid 12, the workers ask for 8 and the fund for 12 ([settleWithFund](../../src/engine/model/wageFund.ts)).

## What the rule keeps apart

- **Three clocks.** How many months of pay are covered, how long a worker has to ask, and how long the money takes. Where nobody says how long it takes, the money comes *some day* and is not counted as in hand.
- **Limits for each worker**: in months, in money for a month, in money for all. Where a law has a limit that we don't have, the answer is *unknown*.
- **Turned down**: the wrong event, asked too late, or a reason of its own. Then the workers keep their whole claim on the estate.
- **What the fund may ask back**: in the workers' place, in a rank of its own, or nothing.

## What it leaves out

Some funds pay the wage after taxes and contributions, and ask back the whole. We count one sum for both. And who pays into the fund is told and not yet charged. No run uses this: it waits for [rules of countries](claim-examples.md). The [research note](../research/employee_claims.md) has the example.
