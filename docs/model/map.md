# One map of the engine

Who decides what, who pays whom, how sure we are, and in which order the open work goes. Written on 30 December 2026 at commit 64c9a798, with 568 tests of the engine green and four rules marked as open faults (H5, H10, H17, S3). The labels lead to [the equations](equations.md), the numbers to [the open tasks](#the-order).

**The marks.** *Proven*: follows from theory or accounting, and its proof is green today. *Assumed*: the rule holds together, but a step or a number in it is a judgement of ours or one behaviour number from a study. *Wrong*: it breaks theory or accounting, or it is a line drawn through old data, which [our own rule](../decisions/theory-first.md) rules out. *Missing*: theory asks for it and the engine has nothing. A swing is how far GDP moves between the low and the high end of the number ([how measured](effects-by-kind.md)).

## Who decides what

| Who decides | Today's rule | Who pays whom | Mark | Open work |
| --- | --- | --- | --- | --- |
| **People**: take informal work | what leaves them more (C20, C21, I1 to I3) | buyers pay them instead of companies | proven, but for the worth of free time (assumed) | |
| find work again | the country's own pace; who is out for long loses no skill | | assumed; skill is missing | 862 |
| spend | a share by income tenth, the same in every country; who cuts what follows budgets (C17) | households to companies | assumed | 534, 543 |
| save out of worry | a line on unemployment (K1 to K4 hold around it), swing 1.1 | households buy less | wrong | 1036 |
| pay back loans | a fixed share of those without income stops, swing 4.7 | borrowers to banks | wrong | 1034 |
| rent a home | the rule of each lease (RE1 to RE12) | tenants to landlords and the state | proven, but for how rents follow incomes (assumed) | |
| buy a home | a line on people without work, swing 2.6 | buyer to seller | wrong | 987, with 882, 973, 974, 976 |
| **Companies**: make | what is asked, up to their people and machines (M1, N1) | sales become pay and profit (C7) | proven; F18 and F19 are open | |
| let people go when sales fall | a line on sales, swing 3.2 | | wrong. A rule from the cost of letting go is built (967) but does not land: jobs and investment then follow the same sales, and the USA and Brazil swing for 30 years | 967, one piece of work with investment |
| pay notice and severance, also for jobs that machines take | nothing | should be companies to people | missing | 967 |
| keep people on shorter hours, as the law of many countries offers | only as an answer that the visitor picks | the state and companies to people | missing | 967 |
| work for oneself | loses the job like an employee, where the place would be kept and earn less | buyers to them | missing | 967 |
| hire when pay falls, and set pay | jobs per point of pay; the wage curve (W1, P2, X12) | companies to people | assumed | |
| set prices | what they save is passed on (K1 to K10, W1c) | companies to buyers | proven, but for how much of it (assumed) | |
| cut prices of unsold goods | a slope measured on people out of work, not on goods; swing 2.4 | companies to buyers | assumed, and weak | 1035 |
| invest | capital follows the sales expected (C18) | companies to builders and makers of machines | assumed; can swing twice where companies are quick | with 967 |
| build homes | a line on income | households to builders | wrong | 1037 |
| buy machines abroad | the money leaves the country (H14) | nobody abroad gets it | missing | 1040 |
| fail | never | | missing | 874 |
| pay rent when sales fall | rent falls with sales, though the lease goes on | companies to owners of buildings | missing | 874 |
| found companies and build workplaces where people are idle | never: jobs drawn as gone stay gone | owners to builders; companies to those they hire | missing | 1044 |
| **Banks**: lend less | a line on bad loans, swing 5.2 | | wrong | 874 |
| loans in foreign money | the state's and the country's are counted, those of companies and households not | borrowers to banks | missing | 995, 996 |
| **Owners**: spend profits | two sizes for one payment (H5 fails, F10) | companies to owners | wrong | 863, 864 |
| earn on what the country owns abroad | moves its money, reaches nobody (F20) | nobody gets it | missing | 1039 |
| **State**: tax | income tax by a line from Spain | people to the state | wrong | 908, 909, 921 |
| pay benefits, pensions, support | the law of the country (H1 to H13) | the state to people | proven; F15 is open and small | |
| pay interest | each loan keeps its rate (C13, H17b) | the state to its lenders | proven; the bank's rate doesn't reach it: missing | 879 |
| pay for care and police | rises with those out of work (H17 fails, F16, F17) | nobody gets it | wrong | 1038 |
| answer a loss | never saves, whatever it owes | | missing | 877 |
| **Central bank**: set its rate | people out of work, goods that are short, prices (R1 to R4, V1) | | assumed | 861 |
| its rate moves spending | a line on GDP, swing 4.7 | should be borrowers to lenders; nobody pays it | wrong | 1033 |
| how long others expect a rate to last | as long again as it already has; only tests read it so far | | wrong | 879 and 973 |
| **Abroad**: buy less from us | every dollar not bought is not sold (G1 to G8) | buyer to seller | proven | 1023 is unexplained |
| what a money is worth | all moneys add up (X1 to X12); how long a gap of rates lasts and what lenders ask for debt are numbers of ours | what is gained is paid (X8) | proven that it adds up, the size is assumed. In a run of one country, prices at home don't follow the anchor (X12): missing | 998 |
| buy elsewhere when prices move | buyers move slowly, by two numbers from many studies | buyers to other sellers | assumed | |
| oil, metals and food | one price for all, and it stands still (X10) | | missing | 878, 926 |

Illness, crime, early deaths, resentment and unrest are assumed. They hardly move GDP or jobs.

## Does work come back?

Yes, where a slump took it. Let the state buy less, up to 6% of GDP after two years, and as much as before from the fifth year on. In the United States 1.7% fewer people then work after two years and 0.2% after six, in Germany 2% and 0.6%. No, where jobs are drawn as gone for good. With 5% of all jobs lost in each of two years, 11% fewer people work after two years and still about 6% after 21, in Germany about 8%, and the bank's rate stays at its floor. Theory knows a way back there too: somebody builds a workplace where people are idle and cheap. The engine lacks it, so those 6 to 8% are our simplification and no result. Whoever foresees that rate would expect it to stay low for decades, and homes would rise in a slump. So 879, 973 and 987 wait for 1044.

## The order

**One rule, so one piece of work:** 879 with 973 (the path of the rate that people expect, read by the state and by homes); 882, 974 and 976 within 987; 863 with 864.

1. **908** (taxes), nearly done. 967 stays on its branch for now.
2. **The cut below.** It moves code and no number.
3. **World as code** (866 to 868), alone: it changes what every run reads.
4. Then side by side:

| Lane | In this order | Works in |
| --- | --- | --- |
| Companies and banks | 873, 874, 995, then 967 with investment | `finance.ts`, `output.ts`, `demand.ts`, `capital.ts`, `labour.ts` |
| Money and the world | 1044, 926, 1023 | `capital.ts`, `labour.ts`, `worth.ts`, `world.ts` |
| Loans, rate and homes | 1034, 879 with 973, 987, 1033 | `housing.ts`, `money.ts`, `tenants.ts`, `finance.ts` |
| State | 877, then 878 | `state.ts`, `stateDebt.ts` |
| No rule of the engine | 916, 921, 931, 949, 956, 996, 1026 | data, scripts, app |

Where lanes meet: 879, 973 and 987 wait for 1044, 877 for 879, and 878 for 926. 1044 and 967 both change how companies invest, so 1044 lands first and 967 builds on it. Which home loans fail is decided in 1034 and then in 987. 874, 995 and 1034 all change `finance.ts`, so they land one after the other. 1033 takes out the line that holds the whole force of the rate, homes among it, so it lands with 987 or after it and never beside the line. After the lanes come 863 with 864, 861, 862, 534 and 543.

**New tasks from this map:** the rules of 1033 and 1034 are written first, with a swing of 4.7 each. Then 1035 (2.4), 1036 (1.1) and 1037 (0.5). 1038, 1039 and 1040 are payments that nobody gets; how much they move isn't measured.

## Where to cut

- **The months hold, the wiring doesn't.** Of 96 landings in `run.ts` in the last days, 18 touched the stages of a month and 78 the 525 lines that tie the parts together.
- **Four lists make everybody meet:** `indicators.ts`, `causes.ts`, `explain.ts` and `effects.ts`. Of 103 changes to the first, 92 only added lines.
- **So two pieces of work, with the same numbers to the last bit** (the golden test proves it). Each part keeps its own causes, facts and effects, and the lists are put together from them (step 8 of [ARCHITECTURE.md](../ARCHITECTURE.md#5-the-way-there)). And each part ties itself in, so `run.ts` holds only the order.
- **The parts:** people and work, companies, households and owners, homes and banks, state, money, world. What crosses a border is in `month.ts` today: `Work`, `MoneyNow`, `Wanted` and `PeopleNow`. A change there is announced. All else has one owner.

## How we stop writing things twice

1. **The rule before the code:** one paragraph with who decides, who pays whom, which row here it replaces and which old number goes. The architect reads it first.
2. **One owner for each row.** Two tasks on one row become one.
3. **A branch lands or is rebased every day.** The branch of 878 is 67 landings behind and clashes with each of the eight other open branches we tried.
4. **Whoever lands a rule changes its row here.**
