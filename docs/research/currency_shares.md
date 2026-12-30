# Which money countries owe and own abroad

Script: `scripts/data/currency_shares.mjs`. Read on 30 December 2026.

When a country's money falls, what it owes in the money of others grows, and what it owns abroad is worth more at home. These two facts say how much is in which money.

| Fact | For | Rule of the engine that reads it |
| --- | --- | --- |
| `foreign_owed_in_currency` | 156 countries | When the currency moves, debts in the money of others change by as much |
| `foreign_owned_in_currency` | 152 countries | The same for what the country owns abroad |

Each has four parts: own money, dollar, euro, other. For the euro area and for countries that use the dollar, their own money stands under its name, and there is no row "own".

## How it is made

The IMF has how much each country owes and owns by kind: whole companies, shares, bonds, loans, reserves. Each kind gets its currencies from the best source there is, and the parts are added up. The note of every record names the sources with their weight.

**What a country owes**

1. Shares and companies in foreign hands count as own money. They are priced in it, so the foreign owner bears a fall.
2. Bonds and loans go by the IMF's table by currency, for 16 countries that name at least nine tenths.
3. For others the World Bank and the IMF have how much of the debt is in own money, together for 52 countries. The part in the money of others is split as the state's debt abroad is, else as in the table of 2012 by Benetrix, Lane and Shambaugh.
4. Where nobody tells how much is in own money, we take the middle of countries with similar income: under 1% for poorer countries, 5% and 30% for richer ones.

**What a country owns**

1. Shares and bonds go by the IMF's table by currency (59 countries), else by the money of the countries they are in.
2. Whole companies go by the money of the country they are in.
3. Loans and deposits go by the IMF's table, else by the table of 2012, else by the middle of similar countries.
4. Reserves get the world's mix of the third quarter of 2026: 56% dollar, 21% euro, 23% other. Most central banks keep theirs secret. A country's own money is left out of the mix, so the USA holds no dollars as reserves. Gold counts as other.

A record is `measured` only if tables by currency cover at least 95% of the amount, with shares in foreign hands counted as own money. That holds for 16 countries on what they owe and for none on what they own, since central banks keep their reserves secret. All others are `estimated`.

## Does it add up over the world?

Everything owed is owned by someone, so both sides should meet. They come from different countries and different tables, and nothing was adjusted.

| Trillion dollars | Owed | Owned |
| --- | --- | --- |
| Dollar | 84 | 79 |
| Euro | 82 | 77 |
| All other money | 62 | 68 |
| Together | 228 | 224 |

Each line meets within a tenth. The gap has to stay visible when gains and losses are added up over the world.

## Second source

The table of 2012 can check only the countries where it isn't part of the number. There most shares lie within ten points of it. 87 don't, and they stay open: we can't tell real change since 2012 from error.

## What we found

- **Romania** owes 39% in lei, 52% in euro and 8% in dollars. **Germany** owes 90% in its own money.
- **Brazil** owes 74% in reais. Most of that is companies and shares, but 28% of its debt too.
- The table of 2012 puts debt of poorer countries in own money at 0. That is no longer true: India has 30%, South Africa 52%, Turkey 12%. So we don't take that part from it.

## What the numbers can't say

- **Protection.** Companies and funds insure themselves against a move of the currency. None of these tables shows it.
- **Who owes.** A mix for the whole country hides that its exporters earn in dollars and its builders don't.
- **Financial centres.** A company "in" the Cayman Islands is counted in dollars, one in Luxembourg in euros, whatever it holds.
- **The fill from 2012 is old.** It moves slowly, but Russia's has certainly changed since 2022.
- A newer table for 50 countries lies on a page of the IMF that refuses programs.
