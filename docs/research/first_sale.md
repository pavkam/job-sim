# From the idea to the first sale, and what AI does to it

2026-12-31. For [cheaper starts](../model/cheaper-start.md), which needs the months of work before a business sells something.

**In short.** Most people start fast: in Germany half needed three months or less from the idea, and most prepared hard for a month at most. Nobody publishes it by kind of business. In trials AI cut the time of a programming task by a fifth in the middle, from a bit more than half to nothing, and once it took longer. Nobody has measured what it does to the whole way to a first sale. About twice as many new apps come out as before 2025, but together they aren't used more.

## How long it takes

No source measures months of work until the first sale. Each measures something near it. Everybody asked had started, so who gave up is missing from all of these.

| Where | From what to what | Middle | Average |
| --- | --- | --- | --- |
| Germany, 2012 ([KfW](https://www.kfw.de/PDF/Download-Center/Konzernthemen/Research/PDF-Dokumente-Gr%C3%BCndungsmonitor/Gr%C3%BCndungsmonitor-2013.pdf), page 8 of the file) | first idea to start | 3 months at most | 7 months |
| The same | time of hard preparation | 1 month at most, for 56% | just under 2.5 months |
| Japan, 2008, opened with less than 5 million yen ([JFC](https://www.jfc.go.jp/n/findings/pdf/kaigyosp_090113_1.pdf), page 9) | preparation to opening | 3 months at most, for 53% | 7.0 months |
| The same, with more money | preparation to opening | not given | 8.3 months |
| Japan, firms with a start-up loan ([RIETI](https://www.rieti.go.jp/jp/publications/dp/26e010.pdf), table 1) | preparation to opening | not given | 8.8 months, very uneven |
| USA, 2015 ([Census](https://www.census.gov/econ/bfs/), DUR4Q) | asking for a tax number to the first wages, if within a year | not given | 3.7 months (2.8 in 2005) |

- **By kind of business: not known.** We found no table. In Japan cheap starts took nearly as long as dear ones.
- **For new online companies** one payment company says that 20% of those it registered in 2025 had a paying customer within 30 days, against 8% in 2020 ([Stripe](https://stripe.com/blog/stripe-atlas-startups-in-2025-year-in-review)). It counts from registration, not from the idea, and since January 2025 they no longer wait for a tax number, which alone makes it faster.

**How many give up before.** 414 people in the Netherlands who were starting something were followed for three years ([van Gelderen and others, 2011](https://personal.eur.nl/thurik/Research/Articles/Encountered%20problems%20jsbm%2049-1.pdf), table 2). 46% started, most of them within half a year. 28% said that they gave up. The other 26% were lost on the way, so between 28 and 54% gave up. In Germany a good four in ten of those who plan a start drop the plan each year ([KfW 2026](https://www.kfw.de/PDF/Download-Center/Konzernthemen/Research/PDF-Dokumente-Gr%C3%BCndungsmonitor/KfW-Gr%C3%BCndungsmonitor-2026.pdf), page 14 of the file).

## Beside a job or full time

- **Most start on the side.** In Germany 70% of the starts of 2025 were part-time, and a good four in ten of all founders kept their job (KfW 2026). In Sweden's knowledge industries 58% of those who began to work for themselves between 1995 and 2001 kept a job ([Folta, Delmar and Wennberg](https://www.ifn.se/media/vlepfncd/wp825.pdf)). A year later 8.5% of them lived from their business alone and 37% were back in the job only.
- **They don't take longer, they start sooner:** 6 months from the idea on average, against 9 for a full-time business (KfW 2013). They risk less, so they think about it for less long.
- **They work much less in it:** 13 hours a week against 48, once started (KfW 2013).

## What AI did to the time, in trials with a control group

Time for the same work, where 1 is without AI:

| Trial | Time | Range | Who |
| --- | --- | --- | --- |
| [Peng and others](https://www.microsoft.com/en-us/research/publication/the-impact-of-ai-on-developer-productivity-evidence-from-github-copilot/), first Copilot | 0.44 | not on the page we read | one set programming task |
| [Google](https://arxiv.org/abs/2410.12944), 2024 | 0.79 | "large" | 96 of its engineers |
| [Cui and others](https://economics.mit.edu/sites/default/files/inline-files/draft_copilot_experiments.pdf), three companies | 0.79 | 0.68 to 0.94 | 4,867 programmers. Measured as 26% more tasks a week, which we turned into time |
| [METR](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), early 2025 | 1.19 | 1.02 to 1.39 | 16 experienced ones in their own code. They believed that they were 20% faster |
| [METR](https://metr.org/blog/2026-02-24-uplift-update/), late 2025, the same people | 0.82 | 0.62 to 1.09 | It says itself that this is weak: many refused to work without AI, so the true gain is probably larger |
| The same, new people | 0.96 | 0.85 to 1.09 | The same |
| [Patent lawyers](https://www.nber.org/papers/w35720), 2026 | 0.91 | just clear of nothing | 133 lawyers, one draft: 100 minutes for 110 |

- **Less arrives at the end than at the keyboard.** Among 500,000 programmers, those who took up all AI tools wrote 240% more pieces of code, but brought out 30% more finished versions ([Demirer, Musolff and Yang, 2026](https://www.nber.org/papers/w35275)). It compares similar people and isn't a trial. As time for one finished version that is 0.77.
- **Not measured:** the way from the idea to the first sale, people who can't program, and the tools of late 2026 in a trial.

## Do customers buy more when software gets cheaper?

**Nobody has measured it.** Two things come near:

- **New apps doubled, their use didn't grow.** In four app shops about twice as many new apps come out each month since early 2025. In none of them are new apps together used more than before, and more of them find hardly anybody (Demirer and others). That speaks for "nothing more". But it counts downloads and ratings, not money, and it is early.
- **Companies swap work for software.** In Korea, if software gets 1% cheaper against wages, companies use about 1.6% more of it for each hour of work ([Aum and Shin, 2024](https://www.nber.org/papers/w32591)). That is their own staff replaced, not customers who buy more.

## What to put in

In the model as `own_business_start_work` and `ai_start_work_left`, both marked as our estimates. Script: `scripts/data/first_sale.mjs`.

| | Value | From | To | How sure |
| --- | --- | --- | --- | --- |
| Months of work before the first sale | 2.5 | 1 | 9 | Low. Hard preparation in Germany. The upper end is the whole time from the idea for a full-time business there |
| By kind of business | the same for all | | | Not known |
| Share of that work left with AI | 0.8 | 0.45 | 1 | Low. Programming tasks only. As if all the work before a sale were such tasks, so the true saving is smaller |
| More spent when software gets cheaper | nothing | nothing | open | Not known |

**What it means for the design.** Its examples save 5 or 10 months. With what is measured it is about half a month, up to 5 at the far end. So by its own table AI has brought few people into own work through time alone. That a control goes down to a tenth of the work is a "what if" that no trial supports. And its idea that a start beside a job takes longer isn't what Germany finds.

**That can't be all.** In the USA applications for information businesses grew by half in two years ([own business](own_business.md)). Either the time falls much more for people who couldn't build software at all, whom no trial has tested, or they come for other reasons.

## How it was checked

Each number was read on the page or in the paper linked, of Peng and Google only in the summary. Nobody else has checked them yet. The large American panel of people who are starting (PSED) and its sisters in Sweden and Australia stand behind sign-ups or sites that refuse programs, so they are missing. KfW, JFC, Stripe and the Dutch paper state no terms that we found, so single findings are quoted and no table is in the data.
