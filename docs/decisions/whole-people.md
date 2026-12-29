# Whole people, by rounding running totals

**Decision.** The model calculates with fractions. Each route between two places moves the rounded running total of what is due, so people are conserved exactly and the error is never more than half a person.

**Why.** The screen counts people and figures, and a person can't be split. Rounding each month by itself would lose small flows altogether, or invent people over the years.

**Also considered.** Showing fractions (confusing); rounding each month (loses or invents people); random rounding (a run would change with the seed).

**What follows.** A small route may move nobody for a few months and then one person. Totals are exact in every month.
