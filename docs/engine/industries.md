# How to add an industry as code

## In plain words

An **industry** here is a way a kind of business makes what it sells with the people it has. In most of the economy a lost job takes part of what was made with it, unless companies keep up their output, which the "output kept" dial says (see [Companies, output and GDP](../model/companies.md#what-companies-can-make)). Some work runs by other rules. Gold dug by hand stops when the diggers go: nothing is kept, and it sells at the world's price, not at what people at home buy. A country's definition can say that a kind of business, or a share of it, works by such rules.

## The interface

An [`Industry`](../../src/engine/model/industries.ts) has one method, `make`. Each month, for one kind of business, it gets:

- `sales`: what customers want, compared with the start,
- [`SectorWork`](../../src/engine/model/industries.ts): the pay of its jobs, and of the jobs lost, filled and grown since the start,
- `outputKept`: the dial,
- `lessDone` in `SectorWork`: the share less that each person in work gets done, because they fear for their job,

and writes into [`Made`](../../src/engine/model/industries.ts) what it makes compared with the start, and what it lost, gained and grew. It writes into an object it is given, so that a month allocates nothing.

The standard industry is the rule on the companies page:

$$
O = \min\big(S,\ \max(0,\ 1 - (1 - k)\,\tfrac{\text{missing}}{\text{work}} + \tfrac{\text{extra}}{\text{work}} + \tfrac{\text{grown}}{\text{work}}) - u\big)
$$

$$
u = d\,\max(0,\ 1 - \tfrac{\text{missing}}{\text{work}} + \tfrac{\text{extra}}{\text{work}} + \tfrac{\text{grown}}{\text{work}})
$$

- $O$: output. $S$: sales. $k$: output kept. `missing`, `extra`, `grown`, `work`: the fields of `SectorWork`.
- $u$: what people in work leave undone (`undone` in `Made`). $d$: `lessDone`, from `worry_output`. Only people worry: the work that machines took over from a lost job isn't counted in it.

## Steps

1. **Research first.** Which kinds of business work differently, in which countries, and by how much, with sources (see the data rules in `AGENTS.md`). The share of a kind of business that works the new way is a fact of each country.
2. **Name it** in the list of industries in [`IMPLEMENTATIONS`](../../src/engine/model/define.ts).
3. **Write it** as an `Industry` and add it to the map of industries in [`industries.ts`](../../src/engine/model/industries.ts), with a test of its own beside [`industries.test.ts`](../../src/engine/model/industries.test.ts).
4. **Let it run** by adding it to [`RUNNABLE`](../../src/engine/model/define.ts). Until then a definition that asks for it is refused.
5. **Use it** in a country's definition, under the kind of business, with a `why` (see [How to add a country as code](countries.md)).

[`industriesOf`](../../src/engine/model/industries.ts) gives each kind of business, in the order of the taxonomy, the industry its country chose, and the standard where it chose none.

## Example: mining in Ghana

Sketched in [ARCHITECTURE.md](../ARCHITECTURE.md#3-countries-industries-and-cohorts-as-code), not built yet. Ghana's mining would be a mix: large companies take the rest, and a share of it, `artisanal_mining_labour_share` once that fact is found, is dug by hand. Mining by hand would need people for every bit of output, so nothing is kept when they go; all of what it makes is pay, with no owners abroad and no royalties; it sells at the world's price; and those who lose that work fall back on informal work. Canada, for contrast, would name large-scale mining alone.

## What it leaves out

- Only `standard` runs today, and a mix of two industries in one kind of business doesn't run yet.
- Prices: the money block moves the prices of a whole country, but no industry sells at the world's price yet (see [MONEY.md](../MONEY.md)).

## In the code

- [`Industry`](../../src/engine/model/industries.ts), [`industriesOf`](../../src/engine/model/industries.ts), and the month that calls it: [`beginOutput`](../../src/engine/model/output.ts).
