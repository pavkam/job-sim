# Formulas as maths

`methods.csv` holds each formula of `data/methods` in TeX, so that the panel behind each (i) shows it as real maths. The build turns it into MathML with temml, so nothing is loaded when the app runs. The plain formula in `data/methods` stays what a screen reader reads and what shows where MathML can't.

- `formula_tex`: TeX. Names are short words in `\text{…}`, not single letters.
- `where`: what a part means where its name isn't plain, as `name: words | name: words`. Indicators named in the method's inputs are explained by themselves.

`scripts/build-data/formulas.test.ts` checks that every method has a row, that it converts, and that it names the same quantities as the plain formula.
