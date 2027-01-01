# One map of the engine

This is the design review of 30 December 2026, at commit 97e8d872. The marks, counts and [order of work](#the-order) describe that review. The equation labels lead to the [equations](equations.md).

## Changes since the review

The [guide](../MODEL.md#which-rules-am-i-seeing) distinguishes a run in the app from an experiment. A country can now take its [foreign orders](../engine/run.md#a-country-with-buyers-abroad) from a world run. The state counts only purchases that arrive, and the [tax calculation](state.md#taxes) identifies each legal step or uses the fallback.

The engine can separately test [bank capital and loan losses](lost-loans.md#when-it-reaches-a-bank), [refinancing and a budget response](state.md#what-the-debt-costs-and-who-gets-it), changes in household earnings, hiring, migration and the birth and closure of businesses. [The rule choices](../../src/engine/model/simulation.ts) record which experiments depend on others. An accounting check alone cannot establish how large a response will be. See [the current results](bench/latest.md) and [the limitations](../LATER.md).

## How to read the original review

**The marks.** One for each row, the weakest that applies. A known fault in a rule that otherwise holds is named beside it. *Proven*: follows from theory or accounting, and its proof passed at the time. *Assumed*: the rule holds together, but a step or a number in it is a judgement of ours or one behaviour number from a study. *Wrong*: it breaks theory or accounting, or it is a line drawn through old data, which [our own rule](../decisions/theory-first.md) rules out. *Missing*: theory asks for it and the engine has nothing. A swing is how far GDP moves between the low and the high end of the number ([how measured](effects-by-kind.md)).

## Who decides what

| Who decides | Rule at the review | Who pays whom | Mark | Open work |
| --- | --- | --- | --- | --- |
| **People**: take informal work | what leaves them more (C20, C21, I1 to I3); the end of the flow is not proven, the worth of free time is ours | buyers pay them instead of companies | assumed | |
| find work again | the country's own pace | | assumed | |
| lose skill while out of work | never | | missing | 862 |
| spend | a share by income tenth, the same in every country; who cuts what follows budgets (C17) | households to companies | assumed | 534, 543 |
| need child care, care for the old, schools and doctors | follows income like any other purchase, or the state's budget. Child care hangs on parents who work, [behind a switch](equations.md#need-of-child-care). [Designed](need.md): care by age and by who pays | families and the state to those who care | missing | 1268 |
| save out of worry | a line on unemployment (K1 to K4 hold around it), swing 1.1 | households buy less | wrong | 1036 |
| pay back loans | a fixed share of those without income stops, swing 4.7 | borrowers to banks | wrong | 1034 |
| rent a home | the rule of each lease (RE1 to RE12); how rents follow incomes is ours | tenants to landlords and the state | assumed | |
| buy a home | a line on people without work, swing 2.6 | buyer to seller | wrong | 987, with 882, 973, 974, 976 |
| **Companies**: make | what is asked, up to their people and machines (M1, N1); faults F18 and F19 | sales become pay and profit (C7) | proven | |
| let people go when sales fall | a line on sales, swing 3.2; a rule from the cost of letting go is built but makes the USA and Brazil swing for 30 years | | wrong | 1044 with 967 |
| pay notice and severance, also for jobs that machines take | [the law of their country](letting-go.md), switched off: notice is worked and paid, severance comes once (LG6–LG15) | companies to people, out of their profits | built, off | 1799 |
| keep people on shorter hours, as the law of many countries offers | only as an answer that the visitor picks | the state and companies to people | missing | 967 |
| work for oneself | loses the job like an employee, where the place would be kept and earn less | buyers to them | missing | 967 |
| hire when pay falls, and set pay | jobs per point of pay; the wage curve (W1, P2, X12). [Designed anew](pay-by-kind.md), by kind of work | companies to people | assumed | |
| set prices | what they save is passed on (K1 to K10, W1c); how much of it is ours. Buyers see only the average. [Designed anew](price-by-kind.md), by kind of business | companies to buyers | assumed | |
| cut prices of unsold goods | a slope measured on people out of work, not on goods; swing 2.4 | companies to buyers | assumed | 1035 |
| invest | capital follows the sales expected (C18) | companies to builders and makers of machines | assumed | 1044 with 967 |
| build homes | a line on income | households to builders | wrong | 1037 |
| buy machines abroad | the money leaves the country (H14). [Behind the switch](machines-abroad.md) it is a sale of those that make them | nobody abroad gets it, today | missing in the app | 1040 |
| fail | never | | missing | 874 |
| pay rent when sales fall | rent falls with sales, though the lease goes on | companies to owners of buildings | missing | 874 |
| found companies and build workplaces where people are idle | never: jobs drawn as gone stay gone | owners to builders; companies to those they hire | missing | 1044 with 967 |
| **Banks**: lend less | a line on bad loans, swing 5.2 | | wrong | 874 |
| lose loans on empty offices | two lines of ours, swing 0.3 | owners of offices to banks | wrong | 1034 |
| loans in foreign money | the state's and the country's are counted, those of companies and households not | borrowers to banks | missing | 995, 996 |
| **Owners**: spend profits | two sizes for one payment (H5 fails, F10) | companies to owners | wrong | 863, 864 |
| earn on what the country owns abroad | moves its money, reaches nobody (F20) | nobody gets it | missing | 1039 |
| **State**: tax pay, where we have read the law | the steps of the law (W8, H18), 39 countries | people and companies to the state | proven | |
| tax pay, all other countries | income tax by a line from Spain (W8b) | people to the state | wrong | 909, 921 |
| pay benefits, pensions, support | the law of the country (H1 to H13); fault F15, small | the state to people | proven | |
| pay interest | each loan keeps its rate (C13, H17b) | the state to its lenders | proven | |
| borrow at the bank's new rate | a cut never reaches the state | the state to its lenders | missing | 879 |
| pay for care and police | rises with those out of work (H17 fails, F16, F17) | nobody gets it | wrong | 1038 |
| answer a loss or a gain | never saves, whatever it owes ([the design](state-answers.md)) | | missing | 877 |
| **Central bank**: set its rate | people out of work, goods that are short, prices (R1 to R4, V1); it forgets idle people where machines have worn out ([how](money.md#what-it-leaves-out-for-now)) | | wrong | 1081, 861 |
| its rate moves spending | a line on GDP, swing 4.7 | should be borrowers to lenders; nobody pays it | wrong | 1033 |
| how long others expect a rate to last | as long again as it already has; only tests read it so far ([the design](expected-path.md)) | | wrong | 879 and 973 |
| **Abroad**: buy less from us | every dollar not bought is not sold (G1 to G8) | buyer to seller | proven | 1023 is unexplained |
| what a money is worth | all moneys add up (X1 to X12); how long a gap of rates lasts and what lenders ask for debt are ours | what is gained is paid (X8) | assumed | 998 |
| prices at home in a run of one country | don't follow the anchor (X12) | | missing | |
| buy elsewhere when prices move | buyers move slowly, by two numbers from many studies | buyers to other sellers | assumed | |
| oil, metals and food | one price for all, and it stands still (X10) | | missing | 878, 926 |

Illness, crime, early deaths, resentment and unrest are assumed. They hardly move GDP or jobs.

## Does work come back?

Yes, where a slump took it. Let the state buy less, up to 6% of GDP after two years, and as much as before from the fifth year on. In the United States 1.7% fewer people then work after two years and 0.2% after six, in Germany 2% and 0.6%. No, where jobs are drawn as gone for good. With 5% of all jobs lost in each of two years, 11% fewer people work after two years and still about 6% after 21, in Germany about 8%, and the bank's rate stays at its floor. Theory knows a way back there too: somebody builds a workplace where people are idle and cheap. The engine lacks it, so those 6 to 8% are our simplification and no result. Whoever foresees that rate would expect it to stay low for decades, and homes would rise in a slump. So 987 waits for 1044, and 879 with 973 goes live with it.

## The order

**One rule, so one piece of work:** 879 with 973 (the path of the rate that people expect, read by the state and by homes); 967 within 1044; 882, 974 and 976 within 987; 863 with 864.

1. **The cut below.** It moves code and no number. 908 (taxes) is on main, so it can begin.
2. **World as code** (866 to 868), alone: it changes what every run reads.
3. Then the lanes:

| Lane | In this order | Works in |
| --- | --- | --- |
| Companies and banks | 873, 874, 995 | `finance.ts`, `output.ts`, `demand.ts` |
| Money and the world | 1044 with 967, 863 with 864, 1081 and 1033, 926, 1023, 1035, 1039, 1040 | `capital.ts`, `labour.ts`, `worth.ts`, `world.ts` |
| Loans, rate and homes | 1034, 879 with 973, 987, 1037 | `housing.ts`, `money.ts`, `tenants.ts`, `finance.ts` |
| State | 1038, 877, 878 | `state.ts`, `stateDebt.ts` |
| No rule of the engine | 909, 916, 921, 931, 949, 956, 996, 1026 | data, scripts, app |

**What can really start side by side after step 2:** 873 with 874, 1044 with 863 and 864 ([the design](workplaces.md)), 1038, the rule of 1034, and the last lane. 926, 1023, 1039 and 1040 wait for nobody either, if somebody is free. The rest is one chain: 1044 and 879 with 973 (1033 needs the path of the rate), then 987 and 877, then 1037. And 878 waits for 926. 967 is a part of 1044, since a place to work and its machine are one decision, with one expected amount of sales. Each on its own makes GDP swing. Which home loans fail is decided in 1034 and then in 987. 874, 995 and 1034 all change `finance.ts`, so they land one after the other. 1044 with 967, 863 with 864, 1081 and 1033 are one set, with 879 and 973 for [the path of the rate](expected-path.md) and 877 for [the state](state-answers.md): each is tested alone and all together, and shown once. The bank can't be mended alone, since `rate_on_gdp` would then carry far too much: in Brazil GDP in "AI stops improving" would go from −4.3 to +4.4%. 1033 takes that line out, homes among it, so from then until 987 a cheaper loan doesn't make homes dearer. That is named as missing and not kept as a line. After the lanes come 861, 862, 1036, 534 and 543.

**New from this map:** 1033 to 1040 and 1044. The rules of 1033 and 1034 are written first. How much 1038, 1039 and 1040 move isn't measured.

## Where to cut

- **Everybody met in the wiring.** Of 96 landings in `run.ts` in three days, 78 touched the 525 lines that tied the parts together. And in five lists: `indicators.ts`, `causes.ts`, `explain.ts`, `effects.ts` and `month.ts`. Of 103 changes to the first, 92 only added lines.
- **Both are cut now, with the same numbers to the last bit.** Each part ties itself in (`engine/model/parts/`), keeps its own causes, facts and studies (`engine/model/series/`) and its own indicators (`contract/indicators/`). `run.ts` holds only the order.
- **The parts:** people and work, companies, households and owners, homes and banks, state, money, world. What crosses a border is in `engine/model/month/`: `Work`, `MoneyNow`, `Wanted` and `PeopleNow`, one file for each writer. These borders aren't fixed yet, every new rule adds to them, so a change to what others read is announced.

## How we stop writing things twice

1. **The rule before the code:** one paragraph with who decides, who pays whom, which row here it replaces and which old number goes. The architect reads it first.
2. **One owner for each row.** Two tasks on one row become one.
3. **A branch lands or is rebased every day.** The branch of 878 is 67 landings behind and clashes with each of the eight other open branches we tried.
4. **Whoever lands a rule changes its row here.**
