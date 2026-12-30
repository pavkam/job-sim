# Notices

Software that the build uses to make what the app ships.

- **Temml** 0.14.1, by Ron Kok, MIT licence (https://github.com/ronkok/Temml). It turns the formulas in `data/formulas` into MathML when the data is built. The app ships that MathML, not Temml.
- **Noto Sans Math** 6.0.0 of the npm package `@fontsource/noto-sans-math`, by the Noto Project Authors, SIL Open Font License 1.1 (`src/provenance/fonts/OFL.txt`). The app ships the font, so that sums and fractions in formulas are drawn at a size one can read.
