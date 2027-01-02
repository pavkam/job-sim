# A hotel that can't pay its bank

The World Bank asked experts in each country how one case would end: a hotel with 201 workers can't pay a bank that has a mortgage on it. We keep their answers of May 2019 in [hotelCase.json](../../model/hotelCase.json). **They are described cases, not counted loans, and no run reads them.** The Bank ended the report in 2021, so there is no newer year.

## What an answer says

- **Recovery**: cents of each dollar that come back to the bank, after costs and in the worth of the first day. The wait is already in it. Taking it off again would count it twice.
- **Years** and **cost**, as a percent of what the hotel is worth.
- **Goes on** or **sold in parts**. By the rules of the case all of the worth is kept if the hotel goes on, and at most 70% if not.

## Three kinds of "nothing"

| | Where | We say |
| --- | --- | --- |
| A true zero | Chad (4 years, costs of 60%), Central African Republic (4.8 years, 76%) | all is lost |
| No practice: nobody had used such a proceeding for years | 17 places, such as Angola and Haiti. The Bank writes 0 and gives no time | no number |
| Not in the report | such as Cuba and Turkmenistan | no number |

Nothing is filled from a neighbour or from the income of a country. [hotelCaseOf](../../src/engine/model/hotelCase.ts) keeps the three apart. 157 countries of our model have a whole answer: the hotel is sold in parts in 110 (in the middle 30.1 cents after 2.65 years) and goes on in 47 (74.8 cents after 1.5 years).

Cities that the Bank lists beside eleven large countries are left out. The [script](../../scripts/data/insolvency_case.mjs) says how to save the four series again, and the [research note](../research/recovery_by_country.md) has the table and the terms of use (CC BY 4.0).
