# Whom a company lets go when customers stay away

The rule for who is let go and when (F37, the half of the companies). In code behind `letting`, off. Today half of the people whom a company has too many stay for good (`jobs_per_output_years`, a line through 216 changes over five years in six countries). Nobody pays them for anything, so profits carry them. This page asks what theory puts in its place. The studies then become a test.

**What it still has to do.** Where [places are counted one by one](closing.md) and companies hire, idle people go in the end already, since places that nobody needs shut. With that and a bank that counts people in informal work, F37 is solved in ten countries (UO7). So this page is about the way there: how fast people go, who is paid what, and what the law on shorter hours holds back.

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

**In a run**, behind `letting`, off, and only with `closing` and `hiring`. The rule stands in [letting.ts](../../src/engine/model/letting.ts), the facts in [lettingOf.ts](../../src/engine/model/lettingOf.ts), and [hiringNow.ts](../../src/engine/model/hiringNow.ts) keeps one cell for each kind of business and group:

- a group is told two numbers, how many go and how many are looked for, since a shop may let people go while a hospital looks for some. Before, only the difference counted;
- who goes with a door that shuts goes at once, all others by the law;
- if fewer can go than were told, the kinds hear it, and who stayed is still in the kind that wanted them to go;
- who comes back from shorter hours goes where people are looked for, ahead of anybody new;
- companies pay the severance in the month in which somebody goes for lack of customers, and a month later where a machine took the work;
- who is kept by [the law on shorter hours](#shorter-hours) keeps the job. They get what the law gives. The company pays its part to them and its contributions to the state, and the state pays the rest, as a benefit (SH8).

**Severance.** It counts as pay in the month in which somebody goes, and average pay leaves it out, since nobody worked for it. Profits fall by as much, and the tax on profits with them (LG10). It is taxed as pay, which is an assumption: in some countries a part is free. Neither side takes it for lasting: who gets it spends as much of it as of any money that comes once, and owners don't save for years because of it. So it moves money and not the end (LG11, with four times the severance of the law).

In a small slump it is little. The newest go first, and they have been there for the shortest time. If 3% are too many, a German company pays a tenth of a month's pay for each who goes, a British or Swedish one nothing (LG12). If 30% are too many, it is about three quarters of a month in Germany, nine tenths in Spain and one month in Korea.

**Where a machine takes the job** the law asks the same. But a company that brings in machines slowly pays nobody: enough people leave by themselves, and it doesn't refill their places (LG13). In Germany about 0.7% of them leave in a normal month. In the app's own story of 19 years next to nothing is paid there and nothing at all in Spain, Korea and Brazil. If 10% of all jobs go within one year, German companies pay 0.03% of a year's pay for it, spread over ten years nothing (LG14). So severance is part of the books, and no reason why an economy goes another way.

That hangs on two assumptions. The newest go first, which is the least a company can pay. If everybody of a group were hit alike, however long in the job, it would be some months' pay for each who goes, and still nothing where machines come slowly. And who leaves by themselves is taken to do just the work that a machine can do next.

Whom a state's answer keeps on shorter hours gets nothing for going (LG15). If that money ends and the job with it, severance would be owed then: it isn't paid yet.

## Shorter hours

Many countries let a company cut hours in a slump while the state pays a part. The job stays. The rule stands in [letting.ts](../../src/engine/model/letting.ts), behind the same switch as the rest (SH1–SH9).

A company with somebody who has nothing to do has two ways. It lets them go, for notice $a$ and severance $v$, and pays $h$ to fill the job when customers return. Or it keeps them on shorter hours and pays $q$, its own part of each hour without work, with contributions. It doesn't know when customers return and expects it at the same rate $1/D$ in each month, whatever has passed, with $D$ the length of slumps in its own country (`slump_months`). The law pays for $M$ months. If customers are back by then, the company has saved $a + v + h$. If not, it pays them then instead of now. So it keeps somebody if

$$
q\,D\,\bigl(1-(1-\tfrac1D)^{M}\bigr) + (1-\tfrac1D)^{M}\,(a+v+h) < a+v+h \quad\Longleftrightarrow\quad q\,D < a+v+h .
$$

How long the law pays falls out (SH7). It says for how long a company keeps somebody and not whether. The question is that of waiting above, with $q$ in place of the whole pay. $h$ is what it costs to fill a job, by whether the work is learned on the spot or needs a trade or a diploma, as in the rule for hiring.

What follows, with today's laws and before any run:

| | $q\,D$, months of pay | Who is kept: work learned on the spot | with a trade or a diploma |
| --- | --- | --- | --- |
| Belgium, Denmark, Finland, Iceland, Ireland, Luxembourg, Canada, Brazil, Türkiye, United States | 0 | all | all |
| Switzerland | 1.2 | all | all |
| Norway | 1.9 | after two years in the job | all |
| Austria | 1.9 | nobody | all |
| Italy | 2.2 | nobody | all |
| Korea | 3.8 | after two years | all |
| France | 4.3 | after six and a half years | all |
| Germany | 6.2 | after six years | after three years |
| Sweden, India | 7.2, 7.5 | nobody | after six years |
| Liechtenstein | 7.4 | nobody | nobody |
| Spain, Greece, Portugal, Japan | 9 to 30 | nobody | nobody |

- **The newest go first** where that is cheaper, and the rest stay on shorter hours.
- **Contracts that run out and people who leave by themselves** come before both. The law doesn't reach them.
- **Only for lack of customers.** Whose work a machine took doesn't come back to it, and who works alone has no employer. Laws say so too, in words that differ. That it holds everywhere is our judgement.
- **For good is for good.** If customers stay away, the law only puts off the notice. When it ends, the company tells them to go as it would have done at first. In the end as many go as without it (SH2). A company doesn't get a second time for the same people. Whether it may ask again in a later slump, and after how long, differs and isn't in the facts, so here it may.
- **Whom the visitor's answer "share the work" keeps isn't kept by the law as well**: one person, one payment.

**In a run it hardly matters in a small slump.** The state buys less for good, jobs against the start after 6 months, without the law on shorter hours and with it:

| | 3% of GDP less | 10% less |
| --- | --- | --- |
| Germany | -2.9%, -2.9% | -9.9%, -9.5% |
| Spain | -3.1%, -3.1% | -10.6%, -10.6% |
| Sweden | -1.9%, -1.9% | -7.5%, -7.5% |
| Korea | -1.8%, -1.7% | -6.3%, -4.3% |
| Brazil | -2.0%, -1.9% | -6.8%, -5.0% |

In a small one enough people leave by themselves or were hired so shortly before that letting them go costs next to nothing. In a deep one Korea and Brazil keep two points more for half a year. After a year the difference is gone, and the end is the same (SH9). Germany's law today leaves the company to pay the contributions, so it lets the newest go. In 2009 the state paid half of them for up to 18 months, which makes $q\,D$ about a third of today's. That run is a test still to come.

**What we expect to miss.** In ten countries, the United States among them, shorter hours cost a company nothing by our facts, and by the rule all whom the law reaches are kept. Forms, waiting and not knowing the law keep companies from asking for it, and we have read no number for that. If far too many are kept, the miss stands here, and no number is put in to make it fit.

## Still to come

Not in it yet:

- a company knows it from the day of the notice on, so it should count from then in what it decides, not only when it pays;
- who has it can wait longer: whoever can't wait for a better job should begin to count so many months later as it covers;
- who goes because the money of a place ran out gets nothing from the company. Some states pay it then: left out.

**Open.** Where a place shuts for lack of customers, and not of money, the law asks for notice as well. Here everybody goes at once.

**In the app's own story** ("AI stops improving in 2027") it hardly shows. The story happens everywhere at once here, in the 24 largest economies and Sweden, and GDP and jobs are against the start, after 5 years and in the end. The two ends are what theory leaves open in the other rules.

| | Today's rules | New rules for companies, half stay | People go by the law |
| --- | --- | --- | --- |
| All 25, GDP | -6.5%, -8.0% | +0.6%, +4.7% or -1.9%, -3.8% | +0.4%, +4.7% or -2.2%, -3.9% |
| Germany, jobs | -9.8%, -16.0% | -7.5%, -12.8% or -8.7%, -14.1% | -7.5%, -12.8% or -9.0%, -14.1% |
| United States, jobs | -10.3%, -12.8% | -3.5%, -1.4% or -6.3%, -10.6% | -3.4%, -1.4% or -6.5%, -10.6% |
| Sweden, jobs | -11.2%, -17.3% | -9.9%, -15.4% or -11.9%, -16.7% | -10.6%, -15.4% or -13.0%, -16.7% |

Sweden moves most, by up to 1.1% of its jobs after five years, and Japan by 1.0%. In the end no one of the ten countries that we looked at moves by more than 0.3% of GDP. In this story most jobs go with machines, slowly, and few for want of customers.

The law changes how fast people go and not how many in the end (LG8). The state buys 3% of GDP less for good, jobs against the start after 6 and 12 months, with the pace of the studies and by the law:

| | 6 months, before | by the law | 12 months, before | by the law |
| --- | --- | --- | --- | --- |
| Germany | -1.6% | -2.9% | -2.6% | -3.4% |
| Spain | -1.7% | -3.1% | -2.9% | -3.9% |
| United Kingdom | -1.5% | -2.2% | -1.9% | -2.0% |
| Sweden | -1.3% | -1.9% | -1.6% | -1.6% |
| Korea | -1.1% | -1.8% | -1.3% | -1.2% |
| Brazil | -1.1% | -2.0% | -1.6% | -1.9% |

How long people have been in their job is counted or worked out for 43 countries and a rough guess for the others, China and India among them ([what was read](../research/job_rules.md)). A country that lacks a fact says so and can't run by this rule (LG9).

**A test of the one shape that we assume**, that jobs end at about the same rate whatever their age. From the average of 6.9 years in the United States it follows that 13%, 22%, 16%, 25% and 24% of the people have been there for under 1, 1 to 2, 3 to 4, 5 to 9 and 10 years or more. Counted are 18%, 20%, 16%, 20% and 26%. So there are more newcomers than the rule takes, who cost next to nothing, and severance comes out a little too high. The parts are a test and go into nothing.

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
