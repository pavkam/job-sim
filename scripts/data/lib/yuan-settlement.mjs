// Both reports describe the same underlying settlement statistic.
export const reports = [
  {
    source_id: 'pboc_rmb_2025',
    title: 'RMB settlement of cross-border trade in goods, section 2.3, page 9',
    publisher: 'Soochow Securities, quoting the Chinese settlement statistics',
    url: 'https://pdf.dfcfw.com/pdf/H3_AP202601151817055319_1.pdf?1768503957000.pdf=#page=9',
  },
  {
    source_id: 'china_daily_rmb',
    title: 'RMB settlement in goods trade, 7 January 2026, page 1',
    publisher: 'China Daily Asia, reporting the same aggregate',
    url: 'https://www.chinadailyasia.com/upload/main/pdf/2026/01/07/82e77a0739896650f54796c88e69360b.pdf#page=1',
  },
].map(r => ({
  ...r,
  accessed: '2027-01-02',
  licence: 'One published aggregate with attribution. Both reports repeat the same statistic.',
}));

export const settlement = { year: 2024, share: 0.272, previous: 0.248 };
export const locator =
  'Soochow Securities, section 2.3, page 9, and China Daily Asia, 7 January 2026, page 1. One share of cross-border goods payments in 2024.';
export const noteFor = side =>
  'Estimated invoice currencies for ' +
  side +
  '. The two reports give one combined share of payments in yuan for exports and imports. We apply that share to both directions. The currency on an invoice can differ from the one used to pay it. We divide the rest using the ' +
  side +
  ' of similar countries in the Global Currencies Database (CC BY-NC-SA 4.0).';
export const method = {
  method_id: 'm_billed_china',
  title: 'How we estimate the currencies on China’s invoices',
  explanation:
    'In 2024, 27.2% of payments for Chinese goods trade across borders were in yuan. Soochow Securities reports an increase of 2.4 percentage points, which implies 24.8% in 2023. China Daily Asia repeats the 2024 figure. The two accounts refer to one observation.\n\nPayments and invoices\nThe statistic covers exports and imports together. We assume the same yuan share on invoices in each direction. Neither that split nor the currency on the invoices was directly observed.\n\nOther currencies\nWe divide the remaining 72.8% in proportion to the median shares of dollars, euros and other currencies among similar countries. We use export data for exports and import data for imports. These shares come from the Global Currencies Database, under CC BY-NC-SA 4.0.',
  formula:
    'Yuan share = 0.272. Share of each other currency = 0.728 × its median share / sum of the three median shares.',
  inputs: 'pboc_rmb_2025|china_daily_rmb|invoicing_2025|exports_billed_in|imports_billed_in',
};
