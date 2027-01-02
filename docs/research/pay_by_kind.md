# What each kind of business pays

## Why
The engine used to work out pay by kind of business from the average pay of its occupations. So a cook, a shop assistant and a carer earned as much as others of their group in better paid work. In 174 of 180 countries at least one kind of business paid out more than it added. Law firms in Greece paid 211% of what they added, care homes in the United States 189%. Such a kind earns nothing at the start, so nothing can be said about what a slump does to it.

## What we use now
- **Pay of employees over what the business adds.** First the national accounts at Eurostat, then the supply and use tables of the OECD, which tell more kinds apart, then the accounts that countries report to the United Nations. Of 5,205 country ratios, 1,728 are published for just that kind of business and 1,148 for a wider group, for example hotels together with restaurants. The other 2,329 are estimates from similar countries.
- **People who work for themselves**, as a share of all in that kind: [matched domestic headcounts and India’s construction survey](work_status.md) where applicable, then labour force surveys at the ILO, else the middle one of similar countries. The ILO leaves a number out where few people gave that answer. We read that as nobody until 31 December 2026. Now it is the total less the others, and 725 shares changed by more than 2 points. A survey in which over a tenth have no known status counts only where there is no other.
- **Their income.** All income from work is a figure of its own (ILO), and it holds the income of those who work for themselves. What it has beyond the pay of employees goes to them: alike for the same occupation, but never more than their business adds.

[A comparison on the same basis](pay_totals.md) checks the national totals and all 34 industry ratios over one against the source year and series.

## How it was checked
- Where two publishers have the same kind of business, they were compared: 1,005 times. They agree within 5 points or 10% in 837. The others are marked as open differences. Most are from another year as well as another table, and we have not told the two reasons apart.
- For 49 countries the kinds together were compared with all pay in the accounts. 43 agree within 3 points. In Colombia the publisher's own total for 2023 is twice that of 2022 and more than its parts add up to, so we don't trust that total.
- Bulgaria shows why the national accounts come first: in its supply and use table mining pays 130% of what it adds, in its national accounts 33%.
- In every country the kinds add up to all income from work, and each occupation still earns in all what it did. 13 countries keep a kind that pays more than it adds, because its accounts say so: care homes in Belgium, hotels in Mozambique.

## What the numbers can't say
- **Kinds without people.** Where our job counts miss an industry, it pays nobody in the engine. [What could be missing](few_people.md) depends on the survey.
- **Poor countries.** In Nigeria the accounts give very little pay to employees while the ILO puts all income from work at 75% of GDP. Nearly all of it then goes to those who work for themselves, and many kinds of business earn nothing beyond that. Both figures can't be exact.
- **Hotels and restaurants** share one figure in most of Europe, and so do factories in most poor countries.

## A second look

By somebody who did not enter the numbers: `scripts/data/check_kind_shares.mjs`. Of 5,973 published numbers, capital among them, 5,135 were looked at.

- **An empty cell was taken for nobody, and is no longer.** The ILO leaves out numbers of few people, but they are in its total. In 386 of 3,291 numbers for people who work for themselves this made more than 2 points of difference. They were mended, and worked out again by somebody else: all 3,276 agree with the ILO's tables now. In property in Ireland we had nobody, now it is 32%, as in the national accounts.
- **Public administration** includes some workers who report working for themselves. [The national accounts and the survey](work_status.md) differ on who belongs here. The same comparison covers day labourers in Indian construction.
- Beside the national accounts, 360 of 493 numbers for people who work for themselves agree within 5 points, in 35 countries. They are furthest apart in property (11 points on average) and farming (8), and we did not find out why.
- **Pay holds**: 948 of 975 are within 5 points of the OECD's table by industry. So does capital: 851 of 869 are within 5%, Italy, Hungary and the Netherlands have the rest. Both come from the same statistical offices, so this checks our reading more than the truth.
- **Kinds published only together**, for example all factories, get the number of their group. All 1,016 for people who work for themselves agree with the ILO's tables read again, and all 881 for pay that rest on the accounts at the United Nations agree with those. That each kind in a group is like the group stays a guess.
- 838 of the published numbers have no second table yet: pay in countries that report only to the United Nations, and capital in Cyprus, Malta and Norway.
