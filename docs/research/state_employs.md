# Whom the state employs, by kind of work

The state sets the pay of the people it employs. Where it only pays the bill, as Medicaid does in the United States, a company or a charity sets
it. Until now we knew only which part of all workers the state employs, not whether they teach, nurse or guard.

## What we have now

`state_employed_by_isic` for 130 countries from surveys, and for nearly all others from other sources (below): of the people at work in an industry, the part whose employer is the state. It comes from the labour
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
- **Austria was wrong too.** Its survey has the state employ 7% of the people in education, but the state pays 82% of all pay there. We don't use it.
- For the other countries there is no second source. In the five that we could hold against the accounts of the EU (France, Poland, Slovakia,
  Switzerland, Greece), the state's part of the pay in education is 3 to 16 points above its part of the people. In health the two are up to 30 points apart.

- **Public administration.** In [Eurostat's 2024 national accounts](https://ec.europa.eu/eurostat/databrowser/view/nama_10_a64_e/default/table), section O, domestic employment in persons (`EMP_DC`) equals employees (`SAL_DC`) in Austria, Italy and Portugal. The self-employed series explicitly reports zero for all three. Section O classifies the activity, whereas public ownership classifies the employer. A blank cell in either source would leave the question open.

## What the numbers can't say

- **Djibouti is open.** Only 33% of those in public administration work for the state there, and we did not find out how its survey asks.
- Health and social care is one section. Hospitals and care homes can't be told apart here.
- People say themselves who employs them. A teacher at a church school that the state pays can be counted either way.
- Where the survey doesn't know the employer, the person counts as not employed by the state. In education and health that is more than 5% of the
  people in ten countries, the most in Equatorial Guinea (14% and 26%) and Uganda (19% in health).
- **Three places stay open.** Cuba's state employs 78% of all workers, far more than in any similar country, so a guess from those would be
  wrong. In Hong Kong and Macao the state pays most schools, but churches and foundations own them, and nobody says whom a cut would hit.

## Countries without a survey

Script: `scripts/data/state_employs_accounts.mjs`.

- **Canada** has its own survey: the state employs 85% of the people in education and 47% in health and social care.
- **24 more countries, among them Germany and Italy, have an estimate for education and for health and social care**: what the state pays its own
  staff there, over all pay in the industry, times the employees among all at work. Education is 66% in Germany and 85% in Italy, health and
  care 12% and 52%.
- **It is rough.** In 13 countries that have a survey too, it is off by 12 points on average in education and by 13 in health and care. The
  middle value of the others would be off by 17 and 22. Each number carries its range, 18 points either way in education and 25 in health and care.
- In education it is mostly too high (9 points on average). In health and care, where it says little, as in Germany, the Netherlands and Belgium,
  it is rather too low: in four of six such countries the survey said more.
- **A check by the sum**: public administration and our two parts together come to 101% of the government's staff in Germany, 106% in Italy, and
  67 to 110% in all 26 countries where it can be done. Above 105% the numbers are marked as open.
- **The state's part of all work was a guess of 22% in 18 countries and is now counted**, from the national accounts: 12% in Germany,
  14% in Italy, 27% in Denmark, 29% in Sweden, and 17% in Austria. The German statistical office says just under 12%. Companies that the state
  owns are missing except in Croatia and Slovenia, so beside a survey these are rather low: Slovakia has 20% by the accounts and 30% by its survey.
  So they don't count when we guess for other countries. Without Austria's survey those guesses rose a little, from 22% to 23% in Norway.

## China, India, Russia and South Africa

Script: `scripts/data/state_employs_own.mjs`. They have neither a survey that says it nor accounts by purpose, but their own statistics count the
staff of schools by who owns them. Tutors, courses and some schools are missing there. So we take the middle of two ends: the state's staff over
everybody at work in the industry, and over the staff that was counted.

| | Education | Health and social care |
| --- | --- | --- |
| China | 67% (55 to 79) | 55% (41 to 70) |
| India | 38% (27 to 50) | 35% (14 to 50) |
| Russia | 80% (62 to 97) | 58%, similar countries |
| South Africa | 63% (38 to 89) | 66%, similar countries |

- **Nothing tests it.** China's census of 2023 found fewer people in education than we divide by in the low end. With its number the state would
  employ 68%. That isn't a second source, since the state's staff is the same in both.
- **China's health is the roughest.** Private hospitals that aren't companies are counted with those of the state. We took off as many people as go
  with their beds.
- **India's health comes from a study** of the survey of 2017 and 2018: 35% of the doctors work for the state and about half of the nurses. It
  contradicts itself on traditional healers. If all of them work for the state, it is 47%.
- Russia's statistical office refuses programs, so its table on health is for a person to fetch.

## The other 33

Script: `scripts/data/state_employs_rest.mjs`.

| | Education | Health and social care | From |
| --- | --- | --- | --- |
| New Zealand | 62% (56 to 66) | 30% (27 to 31) | All of the state's staff, over everybody at work |
| Taiwan | 57% (44 to 69) | 19% (15 to 23) | Staff by who owns the school or hospital, two ends |
| Uzbekistan | 75% (54 to 97) | 57%, similar countries | Teachers by who owns the school, two ends |
| Kazakhstan | 75% (57 to 93) | 59% (34 to 84) | Which part of all services the state's organisations make |
| Hong Kong | open | 35% (27 to 42) | Staff of the public hospitals, and where doctors work |

**All others are the middle of similar countries**, among them Ukraine, Saudi Arabia, Malaysia and Algeria. Tried where we know the answer, this
is off by 13 points on average in education and by 17 in health and care. The ranges are 19 and 26 points either way, and eight in ten
countries fall within them. Saudi Arabia's statistical office and Malaysia's ministry of health have the numbers, but their sites don't let
a program in.

**Two ways that we dropped**, tried where a survey has the answer. The state's part of all spending on health is off by 23 points on average, the
middle of similar countries by 17. The part of pupils in public schools is off by 15 points in education, similar countries by 14.
