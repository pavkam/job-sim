# Formulas as maths

`methods.csv` holds each formula of `data/methods` in TeX, so that the panel behind each (i) shows it as real maths. The build turns it into MathML with temml, so nothing is loaded when the app runs. The plain formula in `data/methods` stays what a screen reader reads and what shows where MathML can't.

- `formula_tex`: TeX. Quantities are one letter with an index, as in a textbook (`s_g`, `V_s`), so that a formula fits the panel on a phone. Words in `\text{…}` only where a letter would say nothing.
- `where`: what each symbol means, as `symbol: words | symbol: words`. The words name the quantity as the plain formula does (pay share, employment share), so that the test can find it. Indicators named in the method's inputs are explained by themselves.
- `numbers_tex`: optional. A second line with the numbers in, as `= 1 - \dfrac{\text{⟨E⟩}}{\text{⟨L⟩}} = \text{⟨u⟩}`. Each `\text{⟨X⟩}` is filled in the panel with the value of `X` for the country.
- `values`: where each `X` comes from, as `X=indicator|Y=indicator:{category}|D=sum:a*b`. `{category}` is the category of the record shown; `sum:a*b` adds up `a` times `b` over all their categories.

`scripts/build-data/formulas.test.ts` checks that every method has a row, that it converts, that it names the same quantities as the plain formula, and that every number it asks for has a source.
