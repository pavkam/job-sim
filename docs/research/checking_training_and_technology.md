# The second look at training by law, artificial intelligence and robots

Run `node scripts/data/check_training_laws.mjs --verify` and `node scripts/data/check_technology_fills.mjs --verify`.

## Training that the law asks for
198 numbers were open, and 119 were read again. All agree.
- **98 from the Commission's list of regulated professions.** Files `list_2010.json` (lawyers), `list_3005.json` and `list_3010.json` (teachers) and `list_12099.json` (electricians). The list names a level. The years at which a level begins are those of our method, and we could not read the directive to confirm them. The reader has no terms on record for the host of this list, `api.tech.ec.europa.eu`. The record names the reuse policy of the Commission.
- **21 from laws and offices of ten countries.** The program looks for the words that carry the number. In nine the source closes the work and names no number of years.

Open, 79:
- 63 on the EU directive 2005/36 (62 in Europe and the US stand-in). legislation.gov.uk answers 503 for its rules, and EUR-Lex lets no programs in. Missing: Articles 11, 24 and 31 of the directive.
- 12 on sites closed to programs: the Ethiopian teacher profile (2), the Indian nursing council (1), the laws of Japan (5), the Kenyan nurses act (1), two British laws (3). Also the Turkish health courses (2).
- 2 for teachers in Türkiye. The law asks for a degree. Its length is in Law 2547, Article 3, which was not saved.

A person can fetch them.

## Readiness for artificial intelligence
Of 184 numbers, the 18 that we filled and the world were worked out again from the method, and all 19 agree. The other 165 are the IMF's own. They stay open: the IMF's site is closed to programs and nobody has a saved copy. Missing: `imf_aipi.csv`. So the 19 show that the method was followed and say nothing about the inputs.

## Work that robots can do
Of 51 numbers, one is checked: farming for one's own needs, the mean of three other rows. The other 50 need the groups of ISCO-08 to which each European occupation belongs. That list is at `data.europa.eu`, which is closed to programs. The ratings of tasks and the crosswalk of Anthropic are open and were read, but without that list they can't be joined to our occupations. No other crosswalk was put in its place, since it would give other numbers.
