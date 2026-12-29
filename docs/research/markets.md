# Markets: share prices, forced selling and safe bonds

Facts: `data/facts/markets.csv` (221 rows: 89 share-market values, 48 bond yields and 84 prices per profit), with first checks in `data/checks/markets.csv`. Sources and effects are in `data/sources/markets.csv` and `data/effects/markets.csv`. The script is `scripts/data/markets.mjs`. Nothing in the engine reads these yet, so no run changes.

## What landed

**`stock_market_cap_share_gdp` for 89 countries**, mostly for 2025. It comes from World Bank WDI `CM.MKT.LCAP.GD.ZS`, which the World Federation of Exchanges compiles. The script checks the code against the World Bank's own listing before it reads the data.
- Examples: Ghana 0.14 of GDP, Brazil 0.38, Germany 0.57, China 0.80, the UK 0.97, Japan 1.72, the US 2.24.
- Very high: Hong Kong 14.3, South Africa 3.1 and India 2.7. For Hong Kong and South Africa, companies whose business is mostly abroad are listed at home. For India, companies listed on both main exchanges may be counted twice. These readings are noted on the rows but were not checked company by company.
- No second source: the exchanges are the only publisher.

**Effects:**

| Effect | Default (low–high) | What it says | Sure? |
|---|---|---|---|
| `equity_flow_multiplier` | 5 (1–7.1) | When 1% of all shares are sold, prices fall about 5% | low |
| `sovereign_bond_flow_price` | 0.33 (0.22–0.33) | When 1 point less of a risky state's bonds is available, their price rises 0.33% | medium |
| `forced_selling` | direction only | Funds that lose savers must sell when buyers are fewest | high |
| `safe_haven_flight` | direction only | In a world slump money flees into a few states' bonds and out of the rest | medium |

## Gabaix and Koijen, and their critics

- **The hypothesis.** Gabaix and Koijen (NBER w28967) argue that the stock market as a whole is inelastic: most money sits with funds that must keep a fixed share in stocks. So a flow of $1 into stocks raises the market's value by about $5 (abstract). Table 2 (PDF p. 25) gives 7.1 (standard error 1.9) with one principal component and 5.3 with two.
- **How far this is from standard theory.** For a single stock the multiplier is around 1 (PDF p. 11). Standard elastic models imply 0.05 to 0.1 for the whole market (PDF p. 12).
- **Critics and refinements:**
  - Haddad, Huebner and Loualiche (abstract): when some investors trade less aggressively, others react, but they undo only two-thirds of the effect. Passive investing has made demand for single stocks 11% more inelastic.
  - Van Binsbergen, David and Opp (NBER w34528, abstract): the instruments these studies use break the conditions for identification. The estimates are "largely unrelated to true price elasticities and may even have the wrong sign".
  - Bouchaud 2022 explains the multiplier through how orders reach the market. I read only the one-line abstract.
- **What we take.** The default is 5 with a wide low, and the confidence is low. For the model this matters because laid-off people sell shares and pension funds rebalance. If Gabaix and Koijen are right, those flows move prices far more than standard theory says.

## Forced selling and safe bonds

- **Forced selling.** Coval and Stafford (abstract, US funds 1980–2003): funds with large outflows sell, which pushes down the prices of the stocks they hold in common. Those who buy from them earn high returns. Jotikasthira, Lundblad and Ramadorai (abstract): flows into and out of funds in rich countries force sales in emerging markets. Shleifer and Vishny (abstract): a fire sale is a forced sale at a dislocated price, because the natural buyers are in debt themselves.
- **Risky states' bonds are inelastic too.** Moretti et al. (abstract): 33 basis points of price per point of supply, of which a third comes from the governments' own response.
- **Safe havens.** Du, Im and Schreger (abstract): the premium of US Treasuries over other rich countries' bonds averaged about 21 basis points before 2008, rose to 90 in the crisis, and has been about −8 since. De Santis (abstract): in the euro crisis, fear raised demand for the German Bund and widened the spreads of every other euro country, most where public finances were weak.

## Yields on state bonds

`government_bond_yield_10y` for 48 countries, mostly for 2025: the yearly average of what the market asks on the state's bonds of about ten years. This is the rate the state pays on new long-term debt, beside `interest_rate_debt`, which is the average it pays on all its old debt.
- **Sources:**
  - The OECD's long-term interest rates (`IRLT` in its financial market statistics) give 43 countries. Mexico's yearly value is missing, so it is the mean of its three published quarters of 2025 (method `m_yield_from_quarters`).
  - Cyprus and Malta come from Eurostat's convergence yields.
  - Iceland's newest value is 2021, Indonesia's 2024.
- **Türkiye is estimated.** Neither source has it, and the IMF publishes no bond yields for it. The Treasury's finance programme for 2026 (PDF p. 2) gives the average cost of its new lira borrowing, January to October 2025: 39.0%, at an average maturity of 33.9 months. We use that, marked estimated (method `m_yield_tur_new_borrowing`).
- **Examples:** Switzerland 0.3%, Japan 1.6%, China 1.7%, Germany 2.6%, the US 4.3%, Brazil 8.7%, South Africa 10.2%, Colombia 12.5%, Türkiye 39%.
- **Second source:**
  - For 25 EU countries, Eurostat agrees with the OECD within 1%. Denmark differs by 0.14 points, which is within the tolerance of 0.15 points.
  - The OECD takes its EU numbers from the same central banks, so this mostly shows that nothing was lost in the copying.
  - The other 23 have no second source.

## Share price per profit

`equity_price_per_profit` for 84 countries with at least 10 listed companies. It comes from Damodaran's Country Averages (NYU Stern, data as of January 2026), column "median(Trailing PE)": the median, across a country's listed companies, of share price over the last year's profit per share.
- **Examples:** the Philippines 8.5, Hungary 9.2, Brazil 10.1, South Africa 10.2, Hong Kong 11.0, Mexico 11.6, Japan 13.9, the UK 18.1, Germany 19.9, Türkiye 20.7, the US 22.6, India 24.8, China 40.7.
- **This is a median of companies, not of the market.** In the US, where a few very large companies weigh most, the price of the whole market over its profits is higher than the median company's. China's 40.7 reflects its many small, expensive listed companies.
- **No second source.** Index providers publish price over profit only in fact sheets of their own indexes; I didn't open those. Jersey and Guernsey have no country of their own in our list, so they are left out.

## Not delivered, and why

- **`public_debt_held_abroad`** is in `flows.md`.
- **Bond yields for most poorer countries are missing.** The IMF interest rate dataflow lists government bond yields, but returned none for Türkiye, the US or Brazil.
- **No size for safe-haven flows and forced selling.** The sources agree on direction but give no stable number.

## How to repeat

Run `node scripts/data/markets.mjs`. It downloads the World Bank's indicator listing and the series for 2015–2025, the OECD long-term rates (yearly from 2020, quarterly from 2024) Eurostat's convergence yields and Damodaran's Country Averages page into `data/raw/markets/`. `RESUME=1` reuses the copies; the OECD refuses repeated downloads. The Türkiye figure is typed from the Treasury PDF named in its locator. The effects' pages are given in their locators.
