# How far ahead adults can plan

2026-12-30. Made by `scripts/data/life_years.mjs`. For how much of what they own people spend in a year.

| | `adult_middle_age` | `years_left_at_middle_age` |
| --- | --- | --- |
| United States | 47.7 | 34.7 |
| Germany | 53.6 | 29.9 |
| Japan | 55.5 | 31.3 |
| China | 48.3 | 32.7 |
| India | 39.3 | 37 |
| Brazil | 43.7 | 36 |
| Turkey | 43.4 | 36.5 |
| Nigeria | 33.5 | 34.6 |

## How
- **The age in the middle:** half of all people of 18 and more are younger. From the United Nations' count of people in groups of five years, spread evenly within a group.
- **Years left:** life expectancy at that age, from the same edition, in a straight line between two fifth birthdays.
- Both are for 2026, from the edition of 2024. So they are estimates of the United Nations and not counts.
- Seven places have no figure there and get the median of similar ones, marked as a guess.

## Checked
Against life expectancy by single years of age from Eurostat, for 37 countries. Half are within 0.2 years and 36 within 1.5. Cyprus is open: 37.5 here, 39.2 there. We don't know why.

Somebody else then worked both out again (`scripts/data/check_life_years.mjs`), from the United Nations' count of people by single years of age. All 460 numbers of 230 places agree, the widest by 0.22 years. It is the same publisher, so this checks our sum and not its estimate.

## What the numbers can't say
- They hold if people of each age go on dying as often as now. Where health gets better, people live longer.
- One age stands for all adults. Who is 25 plans further ahead, and who is 75 less far. People who own much are older than the middle.
- Many want to leave something to their children, so they plan for longer than their own life.
