/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown, words } from '../kit/number';
import { measures, models } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const valueAdded = {
  undataAccounts: measures(
    'of GDP',
    from.undataAccounts,
    words(
      'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
      {
        agri: 'A',
        mining: 'B',
        utilities: 'D+E',
        construction: 'F',
        info_comms: 'J',
        real_estate: 'L',
        admin_support: 'N',
        public_admin: 'O',
        education: 'P',
      },
      ' over B.1*g, {year}',
    ),
    { error: noneKnown },
  ),
  unAmaBranches: models(
    'of GDP',
    from.unAmaBranches,
    words(
      'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
      { agri: 'A-B,', construction: 'F,' },
      ' over GDP, {year}',
    ),
    { error: noneKnown, note: note.sectorValueAdded5 },
  ),
};
export const buildsFor = measures(
  'share',
  from.eurostatNamaA64P5,
  words(
    'Eurostat nama_10_a64_p5, gross fixed capital formation, current prices, {year}: other buildings and structures (N112G) of ',
    {
      business: 'all industries less O, P and Q,',
      state: 'public administration, education and health (O, P, Q),',
    },
    ' over N111G + N112G',
  ),
  { error: noneKnown, note: note.constructionShareByBuyer4, method: method.constructionShare },
);
export const peopleInLarge = measures(
  'share',
  from.eurostatSbsSize,
  words(
    'sbs_sc_ovw, AL, EMP_NR, ',
    { wholesale: 'G46,', retail: 'G45 G47,', education: 'P85,', health: 'Q86,' },
    ' GE250 over TOTAL, {year}',
  ),
  { error: noneKnown, note: note.staffInLargeCompanies, method: method.largeCompanies },
);
export const salesOfLarge = measures(
  'share',
  from.eurostatSbsSize,
  words(
    'sbs_sc_ovw, AL, NETTUR_MEUR, ',
    { wholesale: 'G46,', retail: 'G45 G47,', education: 'P85,', health: 'Q86,' },
    ' GE250 over TOTAL, {year}',
  ),
  { error: noneKnown, note: note.salesOfLargeCompanies, method: method.largeCompanies },
);
export const paysEmployees = measures(
  'ratio',
  from.undataPay,
  words(
    'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
    {
      agri: 'A,',
      mining: 'B,',
      construction: 'F,',
      info_comms: 'J,',
      real_estate: 'L,',
      admin_support: 'N,',
      public_admin: 'O,',
      education: 'P,',
      arts_sport: 'R,',
      personal_household: 'S,',
    },
    ' {year}',
  ),
  { error: noneKnown },
);
export const workForThemselves = {
  ilostatStatusKind: measures(
    'share',
    from.ilostatStatusKind,
    words(
      'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
      {
        agri: 'A,',
        construction: 'F,',
        info_comms: 'J,',
        real_estate: 'L,',
        admin_support: 'N,',
        education: 'P,',
        arts_sport: 'R,',
        personal_household: 'S,',
      },
      ' {year}',
    ),
    { error: noneKnown },
  ),
  ilostatStatusKindStatusByRest: measures(
    'share',
    from.ilostatStatusKind,
    words(
      'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
      { mining: 'B,', utilities: 'D E,' },
      ' {year}',
    ),
    { error: noneKnown, note: note.sectorSelfEmployedShare11, method: method.statusByRest },
  ),
  eurostatNamaEmp: measures(
    'share',
    from.eurostatNamaEmp,
    'Eurostat nama_10_a64_e, THS_PER, EMP_DC, SAL_DC and SELF_DC, NACE O U, {year}',
    {
      error: noneKnown,
      note: 'Employment and pay both cover public administration alone. The domestic accounts count 217,770 people at work and 217,770 employees in {year}. They report 0 people working for themselves. The labour survey gives 0.00% for O in 2025. It uses a different way of counting workers.',
    },
  ),
};
