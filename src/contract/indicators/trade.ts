/** With which countries it trades, and by which rules. */
import type { Indicator } from './indicator';

export const TRADE = [
  {
    id: 'exports_to',
    unit: 'share_of_gdp',
    by: 'country',
    topic: 'economy',
    need: 'app',
    what: 'Exports to this partner, largest 15',
  },
  {
    id: 'holds_state_bonds_in',
    unit: 'usd',
    by: 'country',
    topic: 'economy',
    need: 'app',
    what: "Bonds of this partner's state held here, at market value, end of year",
  },
  {
    id: 'holds_shares_in',
    unit: 'usd',
    by: 'country',
    topic: 'economy',
    need: 'app',
    what: "Shares of this partner's companies held here as portfolio, at market value, end of year",
  },
  {
    id: 'holds_bonds_in',
    unit: 'usd',
    by: 'country',
    topic: 'economy',
    need: 'app',
    what: 'Bonds of all issuers of this partner held here, at market value, end of year',
  },
  {
    id: 'owns_companies_in',
    unit: 'usd',
    // The kind direct of foreign_assets_share_gdp is its total, counted another way: the note on other gives the gap.
    by: 'country',
    topic: 'economy',
    need: 'app',
    what: 'Companies of this partner that are owned or part-owned from here, a tenth or more, end of year',
  },
  {
    id: 'commodity_export_share',
    unit: 'share',
    by: '',
    topic: 'economy',
    need: 'app',
    what: 'Share of the goods sold abroad that are raw materials: fuel, ores and metals, food, farm raw materials',
  },
  {
    id: 'tourism_spending_to',
    unit: 'share_of_gdp',
    by: 'country',
    topic: 'economy',
    need: 'app',
    what: "What the country's people spend on travel in this country, as a share of their own GDP",
  },
  {
    id: 'in_trade_agreement',
    unit: 'calendar_year',
    // The category is an agreement of model/agreements.ts, which has its kind. Between two countries the deepest agreement that both are in counts: a customs union before free trade before a partial one.
    by: 'agreement',
    topic: 'economy',
    need: 'app',
    what: 'Year in which this agreement on trade in goods began for the country. We have only the agreements of the European Union, the United Kingdom and the USA, and most of New Zealand’s. A country that is missing here can still have agreements with others',
  },
  {
    id: 'customs_rate_paid',
    unit: 'share',
    // Known for the United States only, a row for each country that goods come from.
    by: 'country',
    topic: 'economy',
    need: 'app',
    what: 'Customs that are really taken on goods from there, over what they are worth',
  },
] as const satisfies readonly Indicator[];
