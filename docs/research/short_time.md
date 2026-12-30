# Shorter hours instead of layoffs, and how long contracts last

Facts for the rule on whom companies let go. Written on 30 December 2026. Scripts: `labour_short_time.mjs` and `labour_contract_length.mjs` in `scripts/data/`.

| Fact | What it says | For |
| --- | --- | --- |
| `short_time_months` | How long a company may cut hours in a slump while the state pays a part, by law | all, 39 of them read |
| `short_time_pay` | What a worker gets for an hour without work, as a share of its pay | 24 countries that have such a law |
| `short_time_company_share` | What the company still pays for that hour, contributions included | the same 24 |
| `short_time_reach` | Share of workers where the law holds, if not everywhere | United States |
| `temporary_months` | How long a job with an end date lasts | all, 33 measured |

The state pays the rest: what people get, less the company's part, plus the contributions that the state gives back.

## Where it comes from

**Europe.** The European Commission compares the social protection of 31 countries. We read the edition of 1 January 2026, and national laws where it is silent: Germany, Sweden, Norway, Finland, Switzerland, Czechia, Slovakia and Slovenia. The second source is a paper of the Commission from 2010 with the rules before and in the crisis of 2008. Where the two differ, the law has changed since.

**Elsewhere.** Laws or official guides of Türkiye, Brazil, Japan, India, the United States and the United Kingdom. For Canada a union's fact sheet and for Korea a private guide, since we could not open the official pages with a program.

The script looks up every quote in the text again and stops when one is gone.

## What a zero means

- **Read, and there is none**: Bulgaria, Croatia, Cyprus, Estonia, Hungary, Latvia, Lithuania, Malta, the Netherlands, Poland and the United Kingdom.
- **Read, but nobody can count on it**: in Czechia and Slovenia the government has to switch it on, in Romania there must be an emergency, in Slovakia trouble from outside such as a disaster.
- **Not read**: all others, marked as estimated. Some of them may have such a law.

## Choices that we made

- **Ordinary law only.** Longer times that a decree allows for now, as in Germany, Switzerland and Canada, are in the notes. The special rules of 2020 to 2022 are left out.
- **What companies add by agreement is left out**, because it isn't law.
- **As the unemployment benefit.** Many laws pay the same as when somebody is out of work. There we take the benefit that the app already has, which counts the highest sum too. In Italy that sum brings 80% down to 43% of average pay.
- **Before or after tax.** Germany counts pay after tax, most others before. We keep what the law says.
- **Weak spots.** In Spain the state pays a part of the contributions that our source doesn't name, so 31% is the most a company pays. Italy's extra contribution is that of 2010. Switzerland's contributions follow its neighbour Liechtenstein. Korea's 60% is Japan's. In the United States a company's contributions rise with what its staff drew; we take it that it pays all of it back, and that all states are of equal size.

## In past crises

`data/episodes/labour_short_time.csv` has the law of that time, to test the engine. A run of a past crisis uses the law as it stood in the years of the crisis. We wrote this down before the first run. In Germany that was six months at the end of 2008 and 18 months in 2009, with half of the contributions paid back. In Spain it was two years. Greece had no such law then.

## How long contracts last

Eurostat counts jobs with an end date by length, from under a month to three years and more. We want to know how many end each month when nobody renews them, so short ones count for more: the length is one over the sum of what ends in each group.

| | Before the crisis | 2025 |
| --- | --- | --- |
| Germany | 11.1 months (2008) | 13.8 |
| Greece | 6.4 (2008) | 6.4 |
| Spain | 4.0 (2007) | 4.0 |

So the law on layoffs hardly tells Spain from Germany, but these contracts do: Spain had twice as many, and they ran out nearly three times as fast.

## What the numbers can't say

- About half of these workers in Spain, a third in Sweden and Norway and a quarter in Portugal didn't say how long their job would last. They are left out.
- A job that is renewed again and again counts as short.
- Eurostat cut the groups differently in 2007 and 2008 than today, so small moves between then and now mean little.
- The law doesn't say how many companies ask for shorter hours, or how long the forms take.
- Outside Europe the length is the median of similar countries, all of them in Europe or Türkiye. That is weak.
