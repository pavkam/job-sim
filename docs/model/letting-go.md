# Whom a company lets go when customers stay away

A design, no code yet (F37, the half of the companies). Today half of the people whom a company has too many stay for good (`jobs_per_output_years`, a line through 216 changes over five years in six countries). Nobody pays them for anything, so profits carry them. This page asks what theory puts in its place. The studies then become a test.

## Does it pay to wait?

Keeping somebody without work costs their pay, $1+c$ with what the company pays on top, for as long as the slump is thought to last. Letting them go costs notice $a$, severance $v$ and finding somebody again $h$, all in months of pay. Waiting is cheaper only if

$$
D\,(1+c) < a\,(1+c) + v + h .
$$

With $D$ from each country's own past (`slump_months`), $a$ and $v$ from its law and 1.8 months for $h$ (three studies, on a branch and not yet a record), and leaving $c$ out:

| | Slump, months | Cost after 1, 5 and 10 years in the job | Leave by themselves, % a month | Contracts that run out, % of all jobs a month |
| --- | --- | --- | --- | --- |
| United States | 14 | 1.8, 1.8, 1.8 | 1.1 | 0.6 |
| Germany | 20 | 3.2, 6.3, 10.8 | 0.4 | 0.8 |
| France | 18 | 3.0, 5.0, 6.3 | 0.8 | 4.1 |
| Spain | 36 | 3.0, 5.6, 8.9 | 1.1 | 3.9 |
| Sweden | 20 | 2.8, 4.8, 7.8 | 0.9 | 2.1 |
| Japan | 26 | 2.8, 2.8, 2.8 | 0.2 | 2.1 |
| Brazil | 38 | 3.3, 5.2, 7.6 | 0.5 | 3.7 |
| India | 15 | 3.3, 5.3, 7.7 | 0.6 | 5.1 |
| China | 28 | 3.8, 7.8, 12.8 | 0.6 | 3.5 |

**It nearly never pays to wait.** In 176 of 180 countries letting go is cheaper even for somebody after ten years in the job. The other four are Egypt, Israel, Korea and Pakistan, and only for people who have been there that long. What somebody has learned in the job isn't in $h$, so four is the fewest it can be. So what the law asks for doesn't explain why half stay. An earlier try found the same in a run: with finding somebody again made impossibly dear, jobs in Spain and Germany stayed the same, and Greece lost 12.3% instead of 13.0. The law decides how much a company pays and how many months it takes, not whether.

## What does keep people

1. **Somebody has to be there while the door is open**: at the till, and for a company as a whole in its office and its books. That is in the [rule for places](closing.md) already, and kinds whose places aren't counted get it from the same function, or the same shop would behave differently by who counts it. They go when the place shuts.
2. **Who works alone isn't let go.** They sell less (in the engine already).
3. **Notice.** People go when it has run out, and are paid until then.
4. **The law on shorter hours**, where there is one: the state pays a part of the hours without work for some months, and the job stays (`short_time_months` and its kin).

Only the second lasts for ever. A place with people it can't use earns less than others, and when its lease or its owner's money ends it shuts, and another serves its customers with as many as it needs. So **in the long run everybody goes whom nobody needs**.

**That nobody can let go half a person keeps hardly anybody.** A first version of this page let a place with four people lose a tenth of its customers and nobody go. That holds only if every place is exactly full at the start. A place that needs 3.2 people has 4, and so has one that needs 3.9. If this spare time is spread evenly, a small fall pushes just so many places over the edge that on average the whole fall goes. The architect worked it out for customers who differ by 10% between places: 0.7 to 0.8% of the jobs for each 1% of customers with four people a place, 0.95 with ten and 0.99 with forty. Only with two people a place much fewer go, and that is the open door.

## The rule

For a kind of business in each month, all counted against the start and never month by month:

- too many are the people beyond those whom the customers and the open doors need, with the customers that the [rule for hiring](equations.md#hiring-where-customers-wait) counts on, so there is one view of the future and not two;
- where the law on shorter hours reaches them, they stay for as long as it lasts;
- of the others first go those who leave by themselves and aren't replaced, then those whose contract runs out. Contracts that run out are among those who leave, so only the larger of the two counts;
- the rest are told to go, the shortest time in the job first, and go after their notice. Whether waiting would be cheaper isn't asked, since it nearly never is;
- severance is paid once, by the profits of that kind to the person;
- when customers return, the kind hires as the rule for hiring says.

Out go five numbers: `jobs_per_output_first_year`, its three later values and `jobs_adjust_months`. No new one comes in.

**Only together with hiring.** A trial set only the end, all idle people gone after five years, in the app's own story in ten countries. By today's rules Brazil, India and Japan begin to swing, since people are let go one for one and only half are hired back. With hiring none does. Against hiring alone GDP at the end moves by less than a point, and unemployment at the end is higher by 2.4 to 2.6 points in Sweden and by up to 1 elsewhere. After five years China makes 1.1 to 1.2 points less.

## Limits, written before any code

1. *Accounting.* Each severance is paid once, and what profits lose by it the person gets, less tax.
2. *Accounting.* People let go, left and kept add up to those who were there, by kind and group.
3. *Theory.* In a kind without people who only hold a door open, as many go in the end as customers do, in small places as in large ones.
4. *Theory.* More expensive notice or severance never makes more people go in the same month.
5. *Theory.* If the fall lasts, nobody is idle in the end: UO6 holds in all countries in which it fails today.
6. *Theory.* If customers return before notice runs out, nobody has gone.
7. *Theory.* The gap that a bank sees doesn't turn round from month to month (R14), and ten countries come to rest within 60 years, at both ends of the other rules.
8. *Test, not a gate.* Jobs per 1% of output after one year and after five, against 0.36 and 0.49 in six countries of Europe and 0.54 in the United States. Greece, Spain and Germany in their crises. No number is changed for them.

**What we expect to miss.** Germany lost 0.3% of its jobs in 2009. Its law on shorter hours paid for idle time, and people worked fewer hours. Contracts that ran out aren't reached by that law, and an earlier try lost 2.8% there. We expect that far too many still go, and the miss will stand on this page.

**What it leaves out.** People who are there but do less aren't seen by the owner at once. Pay cuts instead of dismissals. That good people are kept because others would hire them.
