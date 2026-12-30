# Who owns what across borders

A plan, nothing of it is built yet.

Rule from accounting: every claim is someone's asset and someone else's debt. What a claim pays (interest, dividends, profits kept) goes to whoever holds it, in the country where they live. When it loses value, its holder loses. In a world run all claims add up to zero, and the proof checks it every month.

## Data
- By country pair, held by whom (households, pension funds and insurers, banks, the state and its fund, the central bank): equity (portfolio and direct), company bonds, public debt, bank loans. Sources to check: IMF CPIS and CDIS, BIS banking statistics, TIC for the US, ECB securities holdings, SWF reports. Each record has provenance, as always.
- For each country: its fund and reserves (size, what they hold, the rule they pay out by, as Norway's 3% rule), and who holds its public debt at home (banks, the central bank, pension funds, households).

## In one country's run (partners stand still)
1. Profits: what companies here earn goes to their owners by the shares held. The part held abroad leaves, as it does now (profit_abroad_payout_share), but by the matrix and not one number. What owners here hold abroad pays them by the partners' profits, which stand still.
2. Interest on public debt: paid to holders by share. The part held abroad leaves the country's income. The part at home is income of banks, funds and households, and they spend it by who they are.
3. Losses: when loans or companies fail here, holders abroad lose their part, and holders here lose theirs. Banks here lose only what they hold. Rescues then follow from that. Claims are held at market value, but the engine has no price of shares yet, so for now losses are only failures (bad loans, companies gone), and the matrix moves income, not prices. A price of shares is a later step, and the (i) says so meanwhile.
4. A state with a fund draws on it before it borrows: the deficit is first paid from the fund down to its own rule's floor (Norway: the payout rule), then borrowed. A draw sells assets: where the fund is held abroad (swf_abroad_share; Norway's almost all), it adds to demand here only by what the state then buys, and it crowds nothing out at home. The fund's returns are state income, as now.
5. Wealth: what households own, directly and through funds, is a stock in the run. It grows by profits kept and by new saving, and falls by losses. Spending from it follows theory: a few % of wealth a year, from the owners' patience (the rate at which they discount the future against the return), sized by the country's own wealth and its distribution. This is the missing piece of the profits table: kept profits stay owned by someone, and that someone spends from them. Without a shock, wealth grows at its trend and what is spent from it is already in household_consumption at the start, so only the change from the start is added, and no baseline moves.

## In a world run
6. Each month world.ts passes, besides exports and profits, the interest and losses by the matrix: what one country pays is what the others receive. Machines bought abroad go to their makers the same way (the makers' export shares).
7. When one state's debt loses value (or is written off), its holders' banks, pension funds and central banks lose by their share. Rescues may follow in the holders' country.
8. Proofs, each month, to rounding. For each country: GDP + net income from abroad = GNI, and GNI − consumption − the state's purchases − investment = net lending = the change in its net foreign position. This catches a leak one country at a time. For the world: all claims, payments and losses add up to zero.

## Order
a. The table of where the profits go → wealth and spending from it (5).
b. Owners by the matrix (1, 2), when the records of who holds what are in.
c. Funds before borrowing (4), when those of funds are in.
d. Losses to holders (3, 7) and the world proof (6, 8), with finance and rescues.
## Later
- The currency a claim is held in matters when currencies move: Europe holds US bonds in dollars, and poorer countries owe in dollars.
