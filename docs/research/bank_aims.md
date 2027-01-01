# What central banks are told to aim for

The IMF sorts central banks by what they do with their rate and their money. That leaves open what the law tells them, who has the last word, and
what a bank says about itself. We read that in the laws and on the banks' own pages. Written on 31 December 2026. No run reads these facts yet.

| Fact | For | Script |
| --- | --- | --- |
| `bank_aim_by_law`: prices first, prices, the worth of the money, or several aims at once | 15 countries | `bank_laws.mjs` |
| `bank_price_target`: the rise in prices that a bank itself names as its goal, where the IMF's list has none | Tajikistan, Kyrgyz Republic, Gambia | `bank_laws.mjs` |
| `price_goal`: the rise in prices that the government or parliament wants | China, Vietnam, Belarus, Laos | `bank_laws.mjs` |
| `bank_decided_by` and `bank_moves`: who has the last word, and whether the bank moves a rate, an amount of money or both | 3 and 4 countries | `bank_laws.mjs` |
| `money_aim`: whether the exchange rate is held by law, by a promise, steered, or left to the market | 86 places | `money_aim.mjs` |
| `money_may_leave`: whether people and companies may take money out: [only with a yes, up to a sum, for lack of dollars hardly, or freely](money_leaving.md) | 22 countries | `money_may_leave.mjs` |
| `basket_weight`: which currencies a basket is made of | Morocco, Botswana | `currency_mixes.mjs` |

## What we found

- **Three banks name a goal for prices though the IMF doesn't count them among those that have one.** Tajikistan 5%, the Kyrgyz Republic 5 to 7%
  (we take the middle), and Gambia 5%. We keep the IMF's kind and the bank's own word as two records and don't overwrite one with the other.
- **In China the government has to agree** to the amount of money, the rate and the exchange rate. The law of 2003 names the worth of the money as
  the aim, and growth through it. A changed law comes into force on 1 April 2027. We haven't read its text.
- **A government's goal is not the bank's.** Belarus and Laos want prices to rise by no more than 7%, Vietnam's parliament by about 4.5%, China's
  government by about 2%. What people expect is a third thing. None of these stands in `inflation_target`, which a run reads as what people expect.
- **Morocco holds its money to 60% euro and 40% dollar**, Botswana to half rand and half the drawing rights of the IMF, which are a basket themselves.

## What the facts can't say

- A law says what a bank is told, not what it does. For that we have `currency_arrangement` and `policy_steers`, see
  [managed_money.md](managed_money.md).
- Laws are of very different age. Mozambique's is of 1992, China's of 2003, and several have been changed since. The year stands with each record.
- Most of the aims rest on one source, the law itself or the bank's own page. There is no second one to hold them against.
- Some laws and pages refuse programs or didn't answer, among them those of Pakistan, Azerbaijan, Rwanda, Sierra Leone, Zimbabwe, Malawi and
  Bangladesh. A person has to read them. Until then these countries have no record here.
