# How a run is computed

## In plain words

The app never calculates a simulation itself. It asks a simulator, which runs in the background in a Web Worker, so the screen stays smooth while hundreds of runs are made. While you drag a curve, the app asks for a new run many times a second. The simulator always works on one run and keeps only the newest request waiting, so results keep coming in order and none piles up. Slower work, such as the band of 200 runs, waits until you stop dragging.

## The pieces

```mermaid
flowchart LR
  App -->|Simulator| Client
  Client -->|postMessage| Worker
  Worker --> Host
  Host --> Library[(data files)]
  Host --> Model[month by month]
  Host --> Range[200 runs]
  Host --> World[all countries]
  Host --> Explain["the (i)"]
  Host --> Compare[real crises]
  Host --> Contrast[two countries]
```

- **Simulator** is the only way the app reaches data and engine. Nothing in the app imports the engine. So the engine can change inside as long as a run keeps its shape.
- **The client** turns each call into a message to the worker and a promise for its answer.
- **The worker** is a thin shell: it loads files from where the page says the data is, and hands each message to the host.
- **The host** answers every call. Tests call it directly, without a worker.
- **The library** loads the data files once and keeps them: the list of countries, the facts of one country when it is opened, the effects, and the sources and methods for the (i).

Every service runs the same month: a run, the band, the world, a crisis, a comparison of two countries. A change to the month changes all of them at once.

## Waiting in line

| Call | How it waits |
| --- | --- |
| `run` | One at a time. A new call while one runs waits, and replaces any call that was waiting: the replaced one answers `undefined`. |
| `world` | The same. Equal calls share one answer and all hear its progress. |
| `range`, `contrast` | In small pieces of one or two runs each, behind everything else. Before each piece the client waits until no other call is open, and then 150 ms more, so that the next run of a drag comes first. A newer call makes an older one answer `undefined`. |
| `rangeOfDifference` | The same, after the range and the contrast. Calls against the same other scenario share its runs. |
| `explain`, `effects`, `comparison` | Answered in order. |
| `cancel` | Stops every wait for a scenario: `run`, `world` and `runInWorld` answer `undefined`. The next call of the same scenario starts it again. |

**Stopping.** A long run or world stops now and then, after about a hundred months of one country's work, so that the worker hears its messages. Where nobody waits for its answer any more, it stops there. The pause goes by work done, not by the clock, which the engine never reads. While it works, `run` and `world` tell how far they are: months first, then countries.

[The host](../../src/engine/host.ts) keeps up to five recent runs, one linked world and one range. A quick estimate and a later linked result can coexist. Each result keeps the foreign inputs that went into it so that [the calculation for a month](explain.md#the-arithmetic-for-a-selected-month) can be replayed.

**Why.** Dragging a curve can request a new run at every screen refresh. One running call and one waiting call let the visitor see results while dragging and finish with the newest curve.

## A country with buyers abroad

The [buyer calculation](../../src/engine/storyBuyers.ts) puts the same story in every country. When the request keeps foreign demand unchanged, the country runs on its own. Otherwise an exact matching world or saved story can supply the orders immediately. The first estimate can use a smaller set of trading partners. If those files are missing offline, the first estimate leaves foreign demand unchanged.

A request for the full world waits for the linked countries. As the months arrive, the worker can return the early part of the run. [The test](../../src/engine/parts.test.ts) compares those months with the completed result. Cancelling an old request prevents it from replacing an edited story. An explanation uses the orders attached to its own result, even if a different story has since finished.

## What stays the same for a country

Everything that doesn't depend on the scenario is worked out once for a country and a set of effects, and only read by runs: jobs and pay by group, spending per worker, where people look, taxes, and the tables of the kinds of business. The 200 runs of a band share the tables of the kinds of business, because they depend on no effect.

## Speed

A country takes about 8 ms in the built app in Chromium, and 25 ms in Node on a busy computer; the whole world 1.7 to 1.8 s in Chromium, measured on 2026-12-29. Most of the time goes to the labour market: walking through the months out of work for every group. [ARCHITECTURE.md](../ARCHITECTURE.md#5-the-way-there) has the measured parts and the limits for new blocks.

## In the code

- What the app may ask: [`Simulator`](../../src/contract/simulator.ts).
- The client and its line: [`createSimulator`](../../src/engine/client.ts) and [`newestOnly`](../../src/engine/client.ts).
- The worker: [`worker.ts`](../../src/engine/worker.ts).
- The host and the answers it keeps: [`createHost`](../../src/engine/host.ts), [`keepLast`](../../src/engine/host.ts).
- One run: [`simulate`](../../src/engine/model/run.ts) and [`beginRun`](../../src/engine/model/run.ts), what stays the same: [`prepare`](../../src/engine/model/start.ts).
- The world: [`runWorld`](../../src/engine/world.ts). The band: [`beginRange`](../../src/engine/range.ts). A difference between two scenarios has 100 runs ([`DIFFERENCE_DRAWS`](../../src/engine/range.ts)).
- Pauses and stopping: [`paceFor`](../../src/engine/pace.ts), [`Cancelled`](../../src/engine/pace.ts).
