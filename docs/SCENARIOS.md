# Scenarios about AI, and the proofs behind the model

Decided on 2026-12-29 after two wishes in `REQUEST.md` ("let's redo the scenarios", "go berzerk on the math"). This is the plan. When something is built, its own page says how it works.

## 1. One scenario builder

A player no longer starts with eight curves. They answer a few questions about AI, and the answers draw the curves. The page with the curves stays as the advanced mode, opened on the curves that the answers drew.

`answers → drawScenario(answers, occupations of the country, effects) → Scenario → engine`

`drawScenario` is a pure function with tests. The engine and `Scenario` stay as they are, so old links, saved runs and the advanced mode keep working.

### What the answers mean

| Part | Dial | Meaning |
| --- | --- | --- |
| Ability | growth a year, a year when it stops, a year of a jump and its size | what AI could do of each occupation's tasks, whether or not anyone uses it |
| Use | how many years until half of the companies use what AI can do | how fast ability becomes real work |
| Robots | the year they start, how fast they spread | the same for work with hands, with a table of its own |
| People | what companies do with the time saved: make more, or let people go | how much of the work done by AI becomes lost jobs |
| New work | how much comes back, how much later, at what pay | the yellow curves |
| Costs | what gets cheaper | see 3 |

**Ability and use are never one dial.** Only so can AI stop improving at the end of 2027 while people go on losing jobs for years, because companies are still catching up.

The form, for occupation $o$ in year $t$:

- ability $C_t$: today is 1. It grows by $g$ a year until it stops. In the year of the jump it is multiplied by $J$. Measured since 2025, $g$ was about 77% a year, from 35% to 226% (`ai_ability_growth`, `docs/research/builder.md`). That counts what software does. The dial goes from 0 to 200% with a mark at 75%. "AI stops improving in 2027" takes the measured pace, "Slow, then a leap" 10%, because slow is what it is about, and "Robots join in" 35%, the low end, because nobody has measured robots.
- reach $R_{o,t}$, between 0 and 1: the share of the tasks of $o$ that AI can do at ability $C_t$. It rises with `automation_exposure` and never falls.
- use $U_{o,t}$: $U_{o,t} = U_{o,t-1} + k_t\,(R_{o,t} - U_{o,t-1})$. $k_t$ follows the spread of past technologies, slowly, then fast, then slowly: it starts from the share of work in firms with AI today and is set so that in the US half of the rest is in use after the years that the player chose. Other countries go at the same speed from their own start: that of the US times $e^{5.29\,(a_c - a_{US})}$, where $a$ is the IMF index of how ready a country is for AI (`docs/research/ai_countries.md`). So India, which starts at 7% and not at 32%, needs 9 years for what takes the US 5, and the dial shows it. `docs/model/equations.md` has the formula.
- robots: the same two steps with their own exposure and slower, since machines have to be built. They start at 10% in the year they come, which is our choice. In that year they can do the published share. Then they get better exactly as AI does, because AI steers them, and in the end they can do all work with hands. So with robots everything can be reached. Without them work with hands stays out of reach, and the picture says so. Our judgement.
- jobs lost up to a year: $L(U) = U\,(d + (1 - d)\,U)$ for software and robots together, never the same task twice, where $d$ is the part of the saved time that costs jobs while AI does little of a job. A little help makes people faster. But whoever has nothing left to do isn't needed, so at $U = 1$ every job is gone, whatever $d$ is. $d$ begins at 50%, and 0 to 85% fits what industries and firms have shown (`jobs_per_time_saved`). The way in between is our judgement, no study has measured it.
- robots' part of the lost jobs: of the jobs that an occupation has lost up to a year, robots have the part that they have of the work machines do there, $U^{robots} / U$. The difference of two years, over all occupations of a group, gives the part for each year, from 0 to 1 (`robotShare`). The engine needs it because robots and AI don't cost the same.
- new work: for each lost job the part $s$ of a job comes back, $y$ years later, at the pay $p$ against the old. Measured are $s = 50\%$ (0 to 100%), $y = 2$ (0 to 10) and $p = 80\%$ (65 to 93%): `new_work_per_job_lost`, `new_work_years_later`, `new_work_pay`. The dials have a mark there, and the first two stories take them. "Robots join in" takes 40%, 3 years and 70%, because robots can do part of the new work as well. That is our choice, not a finding.

The dials are the player's. Every fixed number in between has a source, or says that it is our own judgement, as everywhere.

### Ready-made answers

1. **AI stops improving at the end of 2027.** What exists is enough to replace many people, and companies need years to use it.
2. **Slow, then a leap.** AI improves slowly until 2030, or any other year, and then takes off.
3. **Robots join in.** After the offices, machines take factory, transport and service work.

These replace the six stories of today. Their curves stay reachable from old links.

### The way through the app

1. The app opens with **the map only**: the name, the search, a small legend, the menu. The question and the short story move into *Questions* and the menu. Nothing is deleted.
2. Choosing a country shows its figures and one main button, which starts the builder.
3. The builder asks one question a step, at most five, each with a picture that changes at once. A ready-made answer is always chosen, so "Watch" works from the first step.
4. "Set every curve yourself" opens the advanced mode.

## 2. Proofs

The model is written down as equations, and tests prove that the code obeys them. The mathematician is independent of the architect and changes nothing in the engine.

- `docs/model/equations.md`: every variable with its unit, every rule as a formula, each marked as **identity** (true by counting), **evidence** (with its effect ID) or **judgement** (ours).
- `src/engine/proofs/`: tests on many random scenarios and countries with fixed seeds, each named after the rule it proves, with the theory in one sentence above it.
  - Counting, every month: no person appears or vanishes. GDP by spending is GDP by income. Every payment has a payer and a receiver. The deficit is the change in debt.
  - Limits: no shock gives exactly the start. A country twice as large gives the same shares.
  - Direction and bounds: more jobs lost with output kept at most 1 never raises GDP. The loop of spending and jobs settles. Nothing that is counted falls below zero.
- A rule that fails is a finding with its smallest case. The architect mends the code. Nobody bends the expectation. Where the theory itself allows an exception, the page says which and why.
- **From then on no change of the model lands without its equation, its mark and its proof.** The proofs are part of `npm run check`.

## 3. What gets cheaper, and what doesn't

As technology improves, things made mostly by work that AI or robots can do get cheaper. Things limited by land, energy, metals or location don't, or get dearer. Each kind of business gets two numbers, researched: how much of its costs is such work, and how much is a scarce resource. This needs the price block and comes after it.

## 4. The name

The app gets a new name, kept in one constant (`src/app/name.ts`). The repository, the address and the keys of saved data stay, so that links and saved runs keep working.

## Order

1. The new name and the quiet start page.
2. The builder with ability, use, robots, people and new work.
3. The proofs, beside it from the first day.
4. Costs, after the prices.
