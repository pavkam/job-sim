/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const fiscalSaving: readonly Effect[] = [
  effect({
    id: 'fiscal_saving_most_a_year',
    cause: 'public_debt',
    outcome: 'primary_balance',
    form: 'points',
    default: 2.6,
    low: 1.7,
    high: 5.7,
    unit: 'most points of GDP by which a state raises taxes or cuts spending within one year',
    lagMonths: 12,
    appliesTo: 'WLD',
    locator:
      'IMF WEO, GGSB_NPGDP + GGXONLB_NGDP - GGXCNL_NGDP, 35 rich countries, 1980 to 2025. 884 yearly changes, without 2020 to 2022 and without rises that undo a fall of the year before: 95th, 90th and 99th of 100. The largest: HRV 2011 9.9, CZE 1996 9.1, HRV 2010 8.7, GRC 2010 7.7, GRC 2011 7.3, ISL 2010 7.1, HRV 2018 7.1, CYP 2015 6.9, NLD 1996 6.4, HRV 2001 5.7, HUN 2007 4.9, GRC 2012 4.8',
    confidence: 'medium',
    note: "What a state saves is its balance without interest, and without what the business cycle and single events do to it, in the IMF's own count. A rich state saved less than the default in 95 of 100 years, and more than the high value in one of 100. Greece saved over 7 points in 2010 and again in 2011, under a programme of its lenders. The figures of Croatia and Czechia hold single events that the IMF did not take out. A limit seen in the past, not a law of nature: it says how fast parliaments and offices have ever moved. Poorer countries are not in it, as few have this balance.",
    sources: [from.imfWeoFiscal],
  }),
  effect({
    id: 'fiscal_saving_most',
    cause: 'public_debt',
    outcome: 'primary_balance',
    form: 'points',
    default: 10.5,
    low: 8.3,
    high: 21.9,
    unit: 'most points of GDP by which a state improves its balance in one long effort of up to eight years',
    lagMonths: 84,
    appliesTo: 'WLD',
    locator:
      'IMF WEO, GGSB_NPGDP + GGXONLB_NGDP - GGXCNL_NGDP, 35 rich countries, 1980 to 2025. The largest rise within eight years in each country, not ending or beginning in the pandemic: 75th and 50th of 100, and the largest. The largest: GRC 2009 to 2016 21.9, HRV 2004 to 2011 19.9, SVK 1997 to 2003 15.1, SWE 1993 to 2001 12.6, ISL 2008 to 2014 11.8, CZE 1995 to 1999 10.9, BEL 1981 to 1989 10.9, CAN 1981 to 1988 10.6, ROU 2008 to 2015 10.5, HUN 2006 to 2012 10.3, CYP 2010 to 2015 10.2, ESP 2009 to 2014 10.0',
    confidence: 'medium',
    note: "What a state saves is its balance without interest, and without what the business cycle and single events do to it, in the IMF's own count. For each country we took its greatest effort since 1980, half of them 7 years long or longer. Default: a quarter of the countries went further. High: GRC, 2009 to 2016, the hardest saving of all, with great harm to the people there. Many states never had to try, so the low value is no sign that they couldn't.",
    sources: [from.imfWeoFiscal],
  }),
];
