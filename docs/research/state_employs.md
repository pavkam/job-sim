# Whom the state employs, by kind of work

The state sets the pay of the people it employs. Where it only pays the bill, as Medicaid does in the United States, a company or a charity sets
it. Until now we knew only which part of all workers the state employs, not whether they teach, nurse or guard.

## What we have now

`state_employed_by_isic` for 130 countries: of the people at work in an industry, the part whose employer is the state. It comes from the labour
force surveys that the ILO collects, by section of the international list of industries. For 113 countries the survey is from 2020 or later.
Script: `scripts/data/state_employs.mjs`.

| Part employed by the state | One country in ten is below | The middle country | One in ten is above |
| --- | --- | --- | --- |
| Public administration, police, army | 73% | 95% | 100% |
| Education | 46% | 72% | 92% |
| Health and social care | 29% | 58% | 82% |
| Power and gas | 0% | 46% | 89% |
| Banks and insurance | 1% | 15% | 55% |
| Shops | 0% | 0% | 4% |

**Teachers mostly work for the state, nurses and carers often don't.** In the United States it employs 61% of the people in education but 7% in
health and social care. In Japan it is 47% and 9%, in Korea 35% and 15%, in France 80% and 32%, in the United Kingdom 67% and 48%. So a state
that saves money cuts the pay of teachers itself, but reaches most carers only through what it pays their employers.

## How it was checked

- The state's workers in all sections add up to all whom it employs, within 6% in every country. What is missing are sections with too few people
  to be published.
- The sum is the same as our `public_sector_share`, within one point, in all but five countries. In Burkina Faso, Belize and New Caledonia ours
  is of a later year. Bhutan had a guess of 9.9% and now has its survey, 22.8%.
- **Montenegro was wrong.** Its surveys of 2022 to 2024 have the state as the employer of 82% of everybody, and of more than 80% of the people in
  shops. We took the one before, of 2020: 31%.
- Four guesses follow from the two: India and Papua New Guinea (9.9% to 10.2%), Uzbekistan (9.0% to 9.4%) and the world (12.3% to 12.4%).
- **Austria was wrong too and is left out.** Its survey has the state employ 7% of the people in education. By the national accounts the state
  pays 82% of all pay there. Its part of all work, 8.4%, is from the same survey and is marked as open: the state pays 22% of all pay.
- For the other countries there is no second source. In the five that we could hold against the accounts of the EU (France, Poland, Slovakia,
  Switzerland, Greece), the state's part of the pay in education is 3 to 16 points above its part of the people. In health the two are up to 30 points apart.

## What the numbers can't say

- **Djibouti is open.** Only 33% of those in public administration work for the state there, and we did not find out how its survey asks.
- Health and social care is one section. Hospitals and care homes can't be told apart here.
- People say themselves who employs them. A teacher at a church school that the state pays can be counted either way.
- Where the survey doesn't know the employer, the person counts as not employed by the state. In education and health that is more than 5% of the
  people in ten countries, the most in Equatorial Guinea (14% and 26%) and Uganda (19% in health).
- **62 countries that can be simulated have nothing**, among them Germany, Italy, Spain, the Netherlands, Sweden, Canada, Australia, China, India,
  Russia and South Africa. The ILO has no such table for them, or only for all work together. Nothing was filled in. The next place to look is
  what each government pays its own staff for schools and hospitals, against all pay in that industry. For education that comes close, for health
  it is rough.
