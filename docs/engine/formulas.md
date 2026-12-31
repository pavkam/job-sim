# Formulas as maths

`model/methods.ts` holds the formula of each method twice: in plain words (`formula`) and in TeX (`maths`), so that the panel behind each (i) shows it as real maths. The build turns it into MathML with temml, so nothing is loaded when the app runs. The plain formula stays what a screen reader reads and what shows where MathML can't.

- `tex`: TeX. Quantities are one letter with an index, as in a textbook (`s_g`, `V_s`), so that a formula fits the panel on a phone. Words in `\text{…}` only where a letter would say nothing.
- `where`: what each symbol means, as a list of `symbol: words`. The words name the quantity as the plain formula does (pay share, employment share), so that the test can find it. Indicators named in the method's inputs are explained by themselves.
- `numbers.tex`: optional. A second line with the numbers in, as `= 1 - \dfrac{\text{⟨E⟩}}{\text{⟨L⟩}} = \text{⟨u⟩}`. Each `\text{⟨X⟩}` is filled in the panel with the value of `X` for the country.
- `numbers.from`: where each `X` comes from, as a list of `X=indicator`, `Y=indicator:{category}` or `D=sum:a*b`. `{category}` is the category of the record shown; `sum:a*b` adds up `a` times `b` over all their categories.

`model/formulas.test.ts` checks that every method with a formula has its maths, that it converts, that it names the same quantities as the plain formula, and that every number it asks for has a source.
