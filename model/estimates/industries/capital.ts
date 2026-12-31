/** Machines, buildings other than homes, roads and software of a kind of business, as years of what it adds. */
import { INDUSTRIES } from '../../kit/names';
import { noneKnown, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'utilities',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'legal_account',
  'prof_other',
  'admin_support',
  'arts_sport',
  'personal_household',
] as const;
const list = guesses(
  'ratio',
  from.eurostatNfaIndustry,
  words('Median of ', {
    agri: '35 measured countries in Europe and the OECD for this kind (3.6387)',
    mining: '34 measured countries in Europe and the OECD for this kind (3.9722)',
    utilities: '30 measured countries in Europe and the OECD for this kind (5.9051)',
    construction: '35 measured countries in Europe and the OECD for this kind (0.9526)',
    'wholesale retail': '34 measured countries in Europe and the OECD for this kind (0.9961)',
    'transport logistics': '35 measured countries in Europe and the OECD for this kind (3.8993)',
    'hotels food_service': '34 measured countries in Europe and the OECD for this kind (1.3136)',
    info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089)',
    'banking insurance': '35 measured countries in Europe and the OECD for this kind (0.8191)',
    real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931)',
    'legal_account prof_other':
      '34 measured countries in Europe and the OECD for this kind (0.9402)',
    admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988)',
    public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259)',
    education: '35 measured countries in Europe and the OECD for this kind (1.5478)',
    'health social_care': '35 measured countries in Europe and the OECD for this kind (1.0873)',
    arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843)',
    personal_household: '24 measured countries in Europe and the OECD for this kind (1.0132)',
    rest: '35 measured countries in Europe and the OECD for this kind (1.9083)',
  }),
  { error: noneKnown, note: note.capitalPerValueAdded, method: method.capitalFill },
);

const shared = list.of(
  row(INDUSTRIES)([
    3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961, 3.8993,
    3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988, 5.9259, 1.5478,
    1.0873, 1.0873, 2.6843, 1.0132,
  ]),
  2023,
);
const shared2 = list.of(
  row(INDUSTRIES)([
    3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961, 3.8993,
    3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988, 5.9259, 1.5478,
    1.0873, 1.0873, 2.6843, 1.0132,
  ]),
  2023,
  {
    at: words(
      'Median of ',
      {
        agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
        mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
        utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
        construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
        'wholesale retail': '34 measured countries in Europe and the OECD for this kind (0.9961);',
        'transport logistics':
          '35 measured countries in Europe and the OECD for this kind (3.8993);',
        'hotels food_service':
          '34 measured countries in Europe and the OECD for this kind (1.3136);',
        info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
        'banking insurance': '35 measured countries in Europe and the OECD for this kind (0.8191);',
        real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
        'legal_account prof_other':
          '34 measured countries in Europe and the OECD for this kind (0.9402);',
        admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
        public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
        education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
        'health social_care':
          '35 measured countries in Europe and the OECD for this kind (1.0873);',
        arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
        personal_household: '24 measured countries in Europe and the OECD for this kind (1.0132);',
        rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
      },
      ' not scaled by the Penn World Table (3.3227): across the measured countries its capital per GDP does not follow what is measured here',
    ),
  },
);

export const capital = {
  AFG: shared,
  AGO: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.1236): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  ALB: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.6973): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  ARE: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (7.5139): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  ARG: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.0517): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  ARM: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.1962): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  AUS: list.of({ utilities: 5.9051, personal_household: 1.0132 }, 2023, {
    at: words(
      'Median of ',
      {
        utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
        personal_household: '24 measured countries in Europe and the OECD for this kind (1.0132);',
      },
      ' not scaled by the Penn World Table (4.6763): across the measured countries its capital per GDP does not follow what is measured here',
    ),
  }),
  AZE: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.473): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  BDI: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.229): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  BEN: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.0669): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  BFA: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.0516): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  BGD: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.0153): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  BGR: list.of({ personal_household: 1.0132 }, 2023, {
    at: 'Median of 24 measured countries in Europe and the OECD for this kind (1.0132); not scaled by the Penn World Table (2.7839): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BHR: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.7019): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  BHS: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (6.6285): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  BIH: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.1754): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  BLR: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.4354): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  BLZ: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.9942): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  BOL: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.9809): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  BRA: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  BRB: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (8.4013): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  BRN: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (7.7051): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  BTN: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (6.6463): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  BWA: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.4264): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  CAN: list.of({ utilities: 5.9051, personal_household: 1.0132 }, 2023, {
    at: words(
      'Median of ',
      {
        utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
        personal_household: '24 measured countries in Europe and the OECD for this kind (1.0132);',
      },
      ' not scaled by the Penn World Table (4.8719): across the measured countries its capital per GDP does not follow what is measured here',
    ),
  }),
  CHE: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.6731): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  CHL: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.8859): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  CHN: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.5107): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  CIV: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.4837): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  CMR: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.3287): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  COD: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.9052): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  COG: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (7.9148): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  COL: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.3525): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  COM: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.0068): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  CPV: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.413): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  CRI: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.2403): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  CUB: shared,
  DJI: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.6013): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  DOM: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.1086): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  DZA: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.3298): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  ECU: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  EGY: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (1.605): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  ETH: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.2174): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  FJI: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.591): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  GAB: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.2304): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  GEO: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.661): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  GHA: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.7917): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  GIN: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (1.5613): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  GMB: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.3142): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  GNB: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (1.4547): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  GTM: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.9389): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  GUM: shared,
  GUY: shared,
  HKG: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.7718): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  HND: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.389): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  HTI: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (13.3057): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  HUN: list.of({ personal_household: 1.0132 }, 2023, {
    at: 'Median of 24 measured countries in Europe and the OECD for this kind (1.0132); not scaled by the Penn World Table (5.9519): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  IDN: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (6.7209): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  IND: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  IRN: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (6.2692): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  IRQ: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.7947): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  ISL: list.of({ personal_household: 1.0132 }, 2023, {
    at: 'Median of 24 measured countries in Europe and the OECD for this kind (1.0132); not scaled by the Penn World Table (6.1293): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  ISR: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.6064): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  JAM: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.8456): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  JOR: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (6.5502): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  JPN: list.of({ utilities: 5.9051, admin_support: 1.2988, personal_household: 1.0132 }, 2023, {
    at: words(
      'Median of ',
      {
        utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
        admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
        personal_household: '24 measured countries in Europe and the OECD for this kind (1.0132);',
      },
      ' not scaled by the Penn World Table (5.4319): across the measured countries its capital per GDP does not follow what is measured here',
    ),
  }),
  KAZ: shared2,
  KEN: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.2892): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  KGZ: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.3566): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  KHM: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.6133): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  KOR: list.of(
    row(columns)([5.9051, 0.9961, 0.9961, 1.3136, 1.3136, 0.9402, 0.9402, 1.2988, 2.6843, 1.0132]),
    2023,
    {
      at: words(
        'Median of ',
        {
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '34 measured countries in Europe and the OECD for this kind (0.9961);',
        },
        ' not scaled by the Penn World Table (5.1079): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  KWT: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.4724): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  LAO: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.1987): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  LBN: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (6.5194): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  LBR: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.2693): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  LBY: shared,
  LCA: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.8203): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  LKA: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.737): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  LSO: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.9424): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  LTU: list.of({ personal_household: 1.0132 }, 2023, {
    at: 'Median of 24 measured countries in Europe and the OECD for this kind (1.0132); not scaled by the Penn World Table (4.4015): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MAC: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.9243): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  MAR: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.1011): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  MDA: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.4199): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  MDG: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.9952): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  MDV: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (7.1069): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  MEX: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.0078): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  MKD: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.4146): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  MLI: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (1.6145): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  MLT: list.of({ mining: 3.9722, utilities: 5.9051 }, 2023, {
    at: words(
      'Median of ',
      {
        mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
        utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
      },
      ' not scaled by the Penn World Table (3.2797): across the measured countries its capital per GDP does not follow what is measured here',
    ),
  }),
  MMR: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.1908): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  MNE: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.5004): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  MNG: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.7092): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  MOZ: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.0946): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  MRT: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.7715): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  MUS: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.6292): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  MWI: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (0.8723): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  MYS: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.0796): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  NAM: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.1889): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  NCL: shared,
  NER: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.9372): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  NGA: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (8.8157): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  NIC: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.9279): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  NPL: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.5845): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  NZL: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.0955): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  OMN: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (6.7193): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  PAK: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (1.5295): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  PAN: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.306): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  PER: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.7644): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  PHL: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.944): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  PNG: shared,
  PRI: shared,
  PRY: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.5934): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  PSE: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.6671): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  PYF: shared,
  QAT: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.6714): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  ROU: list.of({ personal_household: 1.0132 }, 2023, {
    at: 'Median of 24 measured countries in Europe and the OECD for this kind (1.0132); not scaled by the Penn World Table (3.5412): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  RUS: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (7.0507): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  RWA: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.0286): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  SAU: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  SDN: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.1638): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  SEN: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.9689): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  SGP: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.2716): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  SLB: shared,
  SLE: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (1.4575): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  SLV: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.0212): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  SOM: shared,
  SRB: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.7573): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  STP: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.7887): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  SUR: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.5727): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  SWE: list.of({ personal_household: 1.0132 }, 2023, {
    at: 'Median of 24 measured countries in Europe and the OECD for this kind (1.0132); not scaled by the Penn World Table (4.895): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  SWZ: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.6694): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  TCD: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.2223): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  TGO: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.1347): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  THA: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.0718): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  TJK: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (14.5239): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  TKM: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.462): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  TLS: shared,
  TON: shared,
  TTO: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (5.6212): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  TUN: shared2,
  TUR: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.3748): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  TWN: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.4077): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  TZA: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.8302): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  UGA: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.9268): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  UKR: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (18.8536): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  URY: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.2174): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  USA: list.of({ personal_household: 1.0132 }, 2023, {
    at: 'Median of 24 measured countries in Europe and the OECD for this kind (1.0132); not scaled by the Penn World Table (3.2359): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  UZB: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (6.2794): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  VCT: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (8.3116): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  VEN: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (22.6095): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  VNM: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.4899): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  VUT: shared,
  WSM: shared,
  YEM: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (16.2981): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  ZAF: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (3.7782): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  ZMB: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (4.07): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
  ZWE: list.of(
    row(INDUSTRIES)([
      3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
      3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
      5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
    ]),
    2023,
    {
      at: words(
        'Median of ',
        {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387);',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722);',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051);',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526);',
          'wholesale retail':
            '34 measured countries in Europe and the OECD for this kind (0.9961);',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993);',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136);',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089);',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191);',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931);',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402);',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988);',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259);',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478);',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873);',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843);',
          personal_household:
            '24 measured countries in Europe and the OECD for this kind (1.0132);',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083);',
        },
        ' not scaled by the Penn World Table (2.3884): across the measured countries its capital per GDP does not follow what is measured here',
      ),
    },
  ),
} satisfies ByCountry;
