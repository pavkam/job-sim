# Sharing out what a failed company still has

Its things are worth 60. It owes a lender 100 and its workers 20:

| The law says | Workers get | The lender gets |
| --- | ---: | ---: |
| Workers first | 20 | 40 |
| Lender first | 0 | 60 |
| Both alike | 10 | 50 |

[shareOut](../../src/engine/model/estate.ts) does this for any number of claims. It is **for comparing laws in a made-up case**, where the things are worth the same whatever the law says. The runs don't use it. What lenders are *seen* to get back was counted after everybody before them, so taking the workers' part off again would count it twice. There [the old rule](closing.md) stays.

- **Pledged things are apart.** A building with a mortgage pays those who have a right to it. What is over joins the free things.
- **The costs of the proceeding** are a claim like others, with the rank that the law gives.
- **A limit.** If only a part of a claim comes first, enter it as two claims.
- **Nobody knows the rank?** Then there is no single answer. [boundsOf](../../src/engine/model/estate.ts) tries every order and gives the least and the most. In the example workers get from 0 to 20.
- **Laws have dates.** A rank holds from one day to another, with the place where it stands. A kind of claim that nobody has looked up is *unclassified* and counts as unknown.
- **Money that is left** joins the free things once. Money that was used up before must not be named again.
- **Sold as a whole.** A new owner takes the workers over, so their claims leave the estate and the others get more.

No rank of a country is in here yet. The [research note](../research/employee_claims.md) says what to look for.
