/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const markets: readonly Effect[] = [
  effect({
    id: 'equity_flow_multiplier',
    cause: 'equity_net_buying',
    outcome: 'share_prices',
    form: 'multiplier',
    default: 5,
    low: 1,
    high: 7.1,
    unit: 'percent change in share prices per 1% of the whole market bought or sold',
    lagMonths: 0,
    appliesTo: 'HIC',
    locator:
      "Gabaix and Koijen NBER w28967: abstract, $1 invested raises the market's value by about $5; Table 2 and text, PDF p. 25: M = 7.1 (s.e. 1.9) with one principal component, 5.3 with two; PDF p. 11: for single stocks the multiplier is around 1; PDF p. 12: standard elastic models imply 0.05 to 0.1. Haddad, Huebner and Loualiche abstract: other investors' strategic response offsets only two-thirds of a change in demand. Van Binsbergen, David and Opp abstract: common instruments give estimates largely unrelated to true elasticities",
    confidence: 'low',
    note: 'When people or funds sell 1% of all shares, prices fall about 5%. Disputed: standard theory says about 0.05, Gabaix and Koijen measure 5 to 7 for the US market, and van Binsbergen, David and Opp argue that such estimates are not identified. Low 1 is the single-stock multiplier (p. 11). US data.',
    sources: [
      from.gabaixKoijen2021,
      from.haddadHuebnerLoualiche2025,
      from.vanBinsbergenDavidOpp2025,
    ],
  }),
  effect({
    id: 'sovereign_bond_flow_price',
    cause: 'bond_supply_to_investors',
    outcome: 'bond_prices',
    form: 'semi_elasticity',
    default: 0.33,
    low: 0.22,
    high: 0.33,
    unit: 'percent change in bond prices per 1 percentage point less of the bonds available to investors',
    lagMonths: 0,
    appliesTo: 'EME',
    locator:
      "Moretti, Pandolfi, Schmukler and Villegas-Bauer abstract: a 1 percentage point reduction in available supply raises bond prices by 33 basis points; governments' own responses account for a third of that",
    confidence: 'medium',
    note: "Demand for the bonds of riskier states is inelastic too: when index funds must sell, prices fall. Low 0.22 is ours, the 0.33 without the third that comes from the government's own response. One study, of bonds in one major index.",
    sources: [from.morettiEtAl2024],
  }),
  effect({
    id: 'forced_selling',
    cause: 'fund_outflows',
    outcome: 'share_prices',
    form: 'note',
    default: 0,
    low: 0,
    high: 0,
    unit: 'no number yet: funds that lose money to withdrawals must sell, and the prices of what they hold fall more than the news justifies',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Coval and Stafford abstract (US mutual funds 1980-2003): large outflows force sales that create price pressure in stocks held in common; Jotikasthira, Lundblad and Ramadorai abstract: flows into and out of funds in rich countries force fire sales in emerging markets; Shleifer and Vishny abstract: a fire sale is a forced sale at a price dislocated because the natural buyers are themselves indebted',
    confidence: 'high',
    note: 'Well established in direction. Its size is the flow multiplier above: what is new here is that layoffs and losses make people and funds sell when buyers are fewest, and that emerging markets suffer from flows decided abroad.',
    sources: [
      from.covalStafford2007,
      from.jotikasthiraLundbladRamadorai2012,
      from.shleiferVishny2011,
    ],
  }),
  effect({
    id: 'safe_haven_flight',
    cause: 'global_risk',
    outcome: 'government_bond_yield',
    form: 'note',
    default: 0,
    low: 0,
    high: 0,
    unit: 'no number yet: in a world slump money moves into the bonds of a few states, whose yields fall, and out of the others, whose yields rise',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      "Du, Im and Schreger abstract: the five-year premium of US Treasuries over other rich countries' bonds averaged about 21 basis points before 2008, rose to up to 90 during the crisis and was about -8 after; De Santis abstract: higher risk aversion raised demand for the German Bund and widened all euro-area spreads, most for weaker public finances",
    confidence: 'medium',
    note: 'Direction well established for US, German, Swiss and Japanese bonds. The size changes from crisis to crisis and the US premium has disappeared since 2008 (Du, Im and Schreger), so no single number is given.',
    sources: [from.duImSchreger2018, from.deSantis2012],
  }),
];
