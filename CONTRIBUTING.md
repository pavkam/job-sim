# Contributing

Corrections, better sources and small, focused changes are welcome. You don't need to write code: a wrong number with a link to the right one helps a lot.

## A mistake in the data or the model

[Open an issue](https://github.com/pavkam/job-sim/issues/new/choose). Say which country and number, what you expected, and where that is published. For the model: which effect, and the study.

## A change in the code

1. Fork and clone the repository. You need Node 24.
2. `npm install`, then `npm run dev` for the app at http://localhost:5180.
3. Make the change. Add a test that fails without it.
4. `npm run check` has to pass. It runs types, lint, format and tests. `npm run fix` mends the format.
5. If people see the change, look at it in the browser, also at 390 wide and only with the keyboard.
6. Open a pull request, one concern in each.

## Rules that matter here

- **No number without a source.** Every record says where it was read, on which day and how good it is. The build stops without it. See *Data rules* in [AGENTS.md](AGENTS.md).
- **A guess is always marked**, in the data and on the screen.
- **An effect needs a study that you opened**, with a default, a low and a high value. If it is our own judgement, it says so.
- **The engine stays pure:** no DOM, no React, no clock, no random numbers without a seed.
- **Lint findings are mended**, not switched off.
- **Plain words** in the interface. Never call a simulation a forecast.

Changes to the model change numbers. Say which, for a few countries, and why the new ones are better.

`AGENTS.md` and `scripts/team` are for the AI agents that build much of this. The parts about data, checks and words hold for everyone.

By contributing you agree that your code is published under the [MIT licence](LICENSE).
