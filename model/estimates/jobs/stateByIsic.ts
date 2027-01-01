/** Share of the people at work in this industry whom the state employs. Not read yet. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated, joined, noneKnown, share, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.oecdStatePay,
  words(
    'DF_TABLE11 D1 ',
    {
      P: 'GF09 / DF_TABLE6 D1 P x DF_TABLE7 SAL/EMP P,',
      Q: 'GF07 and GF10 / DF_TABLE6 D1 Q x DF_TABLE7 SAL/EMP Q,',
    },
    ' {code}, {year}',
  ),
  { error: noneKnown, note: note.stateEmployedByIsic, method: method.stateEmploysAccounts },
);

const europeAndCentralAsiaUpperMiddleIncome = asEstimated(
  middle('state_employed_by_isic', 'share', ['P', 'Q'], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
    ).between(
      { P: { low: 0.68, high: 1 }, Q: { low: 0.43, high: 0.95 } },
      'In eight of ten countries whose number is known, this way comes that close to it',
    ),
  ),
);
const highIncome = asEstimated(
  middle('state_employed_by_isic', 'share', ['P', 'Q'], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
    ).between(
      { P: { low: 0.59, high: 0.98 }, Q: { low: 0.27, high: 0.79 } },
      'In eight of ten countries whose number is known, this way comes that close to it',
    ),
  ),
);
const europeAndCentralAsiaHighIncome = asEstimated(
  middle('state_employed_by_isic', 'share', ['P', 'Q'], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
    ).between(
      { P: { low: 0.62, high: 1 }, Q: { low: 0.32, high: 0.84 } },
      'In eight of ten countries whose number is known, this way comes that close to it',
    ),
  ),
);
const africaUpperMiddleIncome = asEstimated(
  middle('state_employed_by_isic', 'share', ['P', 'Q'], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
    ).between(
      { P: { low: 0.47, high: 0.85 }, Q: { low: 0.4, high: 0.92 } },
      'In eight of ten countries whose number is known, this way comes that close to it',
    ),
  ),
);
const asiaAndThePacificHighIncome = asEstimated(
  middle('state_employed_by_isic', 'share', ['P', 'Q'], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
    ).between(
      { P: { low: 0.45, high: 0.84 }, Q: { low: 0.09, high: 0.61 } },
      'In eight of ten countries whose number is known, this way comes that close to it',
    ),
  ),
);
const lowerMiddleIncome = asEstimated(
  middle('state_employed_by_isic', 'share', ['P', 'Q'], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
    ).between(
      { P: { low: 0.51, high: 0.9 }, Q: { low: 0.3, high: 0.83 } },
      'In eight of ten countries whose number is known, this way comes that close to it',
    ),
  ),
);
const americasHighIncome = asEstimated(
  middle('state_employed_by_isic', 'share', ['P', 'Q'], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
    ).between(
      { P: { low: 0.51, high: 0.9 }, Q: { low: 0.2, high: 0.72 } },
      'In eight of ten countries whose number is known, this way comes that close to it',
    ),
  ),
);
const americasUpperMiddleIncome = asEstimated(
  middle('state_employed_by_isic', 'share', ['P', 'Q'], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
    ).between(
      { P: { low: 0.47, high: 0.85 }, Q: { low: 0.22, high: 0.75 } },
      'In eight of ten countries whose number is known, this way comes that close to it',
    ),
  ),
);

export const stateByIsic = {
  AUS: list
    .of({ P: 0.63, Q: 0.46 }, 2024, {
      note: 'From the national accounts. People who work for themselves are not taken off, since nobody publishes how many they are',
    })
    .between(
      { P: { low: 0.45, high: 0.81 }, Q: { low: 0.22, high: 0.71 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  AUT: list
    .of({ P: 0.78, Q: 0.52 }, 2025)
    .between(
      { P: { low: 0.59, high: 0.96 }, Q: { low: 0.27, high: 0.77 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  AZE: europeAndCentralAsiaUpperMiddleIncome,
  BEL: list
    .of({ P: 0.88, Q: 0.13 }, 2024, {
      note: words('From the national ', {
        P: 'accounts',
        Q: 'accounts. It is rather too low than too high: where the accounts say so little, 4 of 6 surveys said more',
      }),
    })
    .between(
      { P: { low: 0.7, high: 1 }, Q: { low: 0, high: 0.38 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  BGR: list
    .of({ P: 0.93, Q: 0.49 }, 2024)
    .between(
      { P: { low: 0.75, high: 1 }, Q: { low: 0.24, high: 0.73 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  BHR: highIncome,
  BLR: europeAndCentralAsiaUpperMiddleIncome,
  CHN: joined(
    estimated(
      share({ P: 0.67 }),
      method.stateStaffEnds,
      from.nbsYearbookSchools.at(
        'Tables 21-1 and 21-3, educational personnel, sums of the six kinds of schools: 23569229 in all, 4846632 of them in non-government schools',
        2024,
        'Technical schools of the labour ministry and tutors are not in the count',
      ),
    ).between(
      { P: { low: 0.55, high: 0.79 } },
      'The state’s staff over everybody at work in the industry, and over the staff that was counted',
    ),
    estimated(
      share({ Q: 0.55 }),
      method.stateStaffEnds,
      from.nbsCensus2023Services.at(
        'Section V: 11.108 million people in government agencies, institutions and non-enterprise legal entities, of 14.619 million in all legal entities; and 1.328 million at self-employed units (No. 2 of the census)',
        2023,
        'Private hospitals that aren’t companies are among the 11.108 million. In the low end we take off as many people as go with the beds of all private hospitals, 24% of all beds',
      ),
    ).between(
      { Q: { low: 0.41, high: 0.7 } },
      'The state’s staff over everybody at work in the industry, and over the staff that was counted',
    ),
  ),
  COD: asEstimated(
    middle('state_employed_by_isic', 'share', ['P', 'Q'], (value, where) =>
      estimated(
        value,
        method.fillMedian,
        from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
      ).between(
        { P: { low: 0.53, high: 0.91 }, Q: { low: 0.34, high: 0.86 } },
        'In eight of ten countries whose number is known, this way comes that close to it',
      ),
    ),
  ),
  COG: asEstimated(
    middle('state_employed_by_isic', 'share', ['P', 'Q'], (value, where) =>
      estimated(
        value,
        method.fillMedian,
        from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
      ).between(
        { P: { low: 0.48, high: 0.87 }, Q: { low: 0.3, high: 0.82 } },
        'In eight of ten countries whose number is known, this way comes that close to it',
      ),
    ),
  ),
  CYP: europeAndCentralAsiaHighIncome,
  CZE: list
    .of({ P: 0.85, Q: 0.58 }, 2024)
    .between(
      { P: { low: 0.67, high: 1 }, Q: { low: 0.34, high: 0.83 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  DEU: list
    .of({ P: 0.66, Q: 0.12 }, 2024, {
      note: words('From the national ', {
        P: 'accounts',
        Q: 'accounts. It is rather too low than too high: where the accounts say so little, 4 of 6 surveys said more',
      }),
    })
    .between(
      { P: { low: 0.48, high: 0.84 }, Q: { low: 0, high: 0.37 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  DNK: list
    .of({ P: 0.71, Q: 0.72 }, 2024)
    .between(
      { P: { low: 0.53, high: 0.9 }, Q: { low: 0.47, high: 0.96 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  DZA: africaUpperMiddleIncome,
  ESP: list
    .of({ P: 0.62, Q: 0.57 }, 2024)
    .between(
      { P: { low: 0.44, high: 0.81 }, Q: { low: 0.33, high: 0.82 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  EST: list
    .of({ P: 0.91, Q: 0.63 }, 2024)
    .between(
      { P: { low: 0.73, high: 1 }, Q: { low: 0.38, high: 0.88 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  FIN: list
    .of({ P: 0.81, Q: 0.54 }, 2024)
    .between(
      { P: { low: 0.62, high: 0.99 }, Q: { low: 0.3, high: 0.79 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  GUM: asiaAndThePacificHighIncome,
  HKG: estimated(
    share({ Q: 0.35 }),
    method.stateStaffEnds,
    from.hkHospitalAuthorityPlan.at(
      'Annual Plan 2024-25, manpower estimates: more than 91,000 full-time equivalents; and 36.9% of the doctors at the Hospital Authority, 4.8% in the government (Health Manpower Survey 2023)',
      2024,
      'The staff of the Department of Health is missing in the low end. The Hospital Authority is a public body that the government pays for',
    ),
  ).between(
    { Q: { low: 0.27, high: 0.42 } },
    'Low: the staff of the public hospitals over everybody at work in the industry. High: the part of the doctors who work for these hospitals or the government',
  ),
  HRV: list
    .of({ P: 0.82, Q: 0.89 }, 2024)
    .between(
      { P: { low: 0.64, high: 1 }, Q: { low: 0.65, high: 1 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  HUN: list
    .of({ P: 0.73, Q: 0.67 }, 2024)
    .between(
      { P: { low: 0.54, high: 0.91 }, Q: { low: 0.43, high: 0.92 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  IND: joined(
    estimated(
      share({ P: 0.38 }),
      method.stateStaffEnds,
      from.udise2024.at(
        'Table 4.2, 10122420 teachers; table 4.3, 5149771 in government schools; table 4.20, 719247 other staff, 273121 of them in government schools',
        2024,
        'Private schools that the state pays (7% of the teachers) count as private. Universities, colleges and tutors are not in the count',
      ),
    ).between(
      { P: { low: 0.27, high: 0.5 } },
      'The state’s staff over everybody at work in the industry, and over the staff that was counted',
    ),
    estimated(
      share({ Q: 0.35 }),
      method.stateHealthStudy,
      from.indiaHealthWorkers2021.at(
        'Table 2, people at work by kind (3.87 million); “proportions employed in the private sector: doctors (65%), dentists (89%), AYUSH (93%) and other health workers (67%)”; nurses “almost equally distributed”',
        2018,
        'We take one half for “almost equally”, and count pharmacists as other health workers. The study contradicts itself on traditional healers: 93% in private work, and elsewhere the state “seems to be sole employer”. If the second holds, it is 47%',
      ),
    ).between(
      { Q: { low: 0.14, high: 0.5 } },
      'Low: nobody else in the industry works for the state. High: the part among nurses, the highest of all kinds',
    ),
  ),
  IRL: list
    .of({ P: 0.82, Q: 0.62 }, 2024)
    .between(
      { P: { low: 0.64, high: 1 }, Q: { low: 0.37, high: 0.86 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  ISL: list
    .of({ P: 0.87, Q: 0.82 }, 2024)
    .between(
      { P: { low: 0.69, high: 1 }, Q: { low: 0.57, high: 1 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  ITA: list
    .of({ P: 0.85, Q: 0.52 }, 2024)
    .between(
      { P: { low: 0.66, high: 1 }, Q: { low: 0.27, high: 0.77 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  KAZ: joined(
    estimated(
      share({ P: 0.75 }),
      method.stateStaffByWork,
      from.kazstatEducationQ42025.at(
        'Part of the services made by organisations that the state owns: 75.3%, 73.9% (first and fourth quarter of 2025)',
        2025,
        'It says who makes the services, not who employs the people',
      ),
    ).between(
      { P: { low: 0.57, high: 0.93 } },
      'As far as our estimate from what the state pays its staff is off in eight of ten countries that have a survey too',
    ),
    estimated(
      share({ Q: 0.59 }),
      method.stateStaffByWork,
      from.kazstatHealthQ32026.at(
        'Part of the services made by organisations that the state owns: 60.9%, 58.4%, 57.9% (first, second and third quarter of 2026)',
        2026,
        'It says who makes the services, not who employs the people',
      ),
    ).between(
      { Q: { low: 0.34, high: 0.84 } },
      'As far as our estimate from what the state pays its staff is off in eight of ten countries that have a survey too',
    ),
  ),
  KWT: highIncome,
  LBY: africaUpperMiddleIncome,
  LTU: list
    .of({ P: 0.88, Q: 0.66 }, 2024)
    .between(
      { P: { low: 0.7, high: 1 }, Q: { low: 0.41, high: 0.9 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  LUX: list
    .of({ P: 0.83, Q: 0.32 }, 2025)
    .between(
      { P: { low: 0.65, high: 1 }, Q: { low: 0.07, high: 0.56 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  LVA: list
    .of({ P: 0.95, Q: 0.61 }, 2024)
    .between(
      { P: { low: 0.76, high: 1 }, Q: { low: 0.37, high: 0.86 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  MAC: asEstimated(
    middle('state_employed_by_isic', 'share', ['Q'], (value, where) =>
      estimated(
        value,
        method.fillMedian,
        from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
      ).between(
        { Q: { low: 0.09, high: 0.61 } },
        'In eight of ten countries whose number is known, this way comes that close to it',
      ),
    ),
  ),
  MLT: europeAndCentralAsiaHighIncome,
  MYS: asEstimated(
    middle('state_employed_by_isic', 'share', ['P', 'Q'], (value, where) =>
      estimated(
        value,
        method.fillMedian,
        from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
      ).between(
        { P: { low: 0.6, high: 0.99 }, Q: { low: 0.41, high: 0.93 } },
        'In eight of ten countries whose number is known, this way comes that close to it',
      ),
    ),
  ),
  NIC: lowerMiddleIncome,
  NLD: list
    .of({ P: 0.78, Q: 0.1 }, 2024, {
      note: words('From the national ', {
        P: 'accounts',
        Q: 'accounts. It is rather too low than too high: where the accounts say so little, 4 of 6 surveys said more',
      }),
    })
    .between(
      { P: { low: 0.59, high: 0.96 }, Q: { low: 0, high: 0.35 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  NOR: list
    .of({ P: 0.81, Q: 0.62 }, 2024)
    .between(
      { P: { low: 0.63, high: 1 }, Q: { low: 0.38, high: 0.87 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  NZL: estimated(
    share({ P: 0.62, Q: 0.3 }),
    method.stateStaffAll,
    from.nzWorkforceBySector.at(
      words(
        '2025, All, ',
        { P: 'Education Sector: 152100', Q: 'Health Sector: 100500' },
        ' employees',
      ),
      2025,
      'Schools, universities and polytechnics of the state, or its health service',
    ),
  ).between(
    { P: { low: 0.56, high: 0.66 }, Q: { low: 0.27, high: 0.31 } },
    'What we think possible. Lower: the state’s staff is counted by job, and people with two jobs count once among those at work. Higher: some of those at work may name another industry',
  ),
  OMN: highIncome,
  PNG: asEstimated(
    middle('state_employed_by_isic', 'share', ['P', 'Q'], (value, where) =>
      estimated(
        value,
        method.fillMedian,
        from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
      ).between(
        { P: { low: 0.64, high: 1 }, Q: { low: 0.26, high: 0.78 } },
        'In eight of ten countries whose number is known, this way comes that close to it',
      ),
    ),
  ),
  PRI: americasHighIncome,
  PRT: list
    .of({ P: 0.74, Q: 0.58 }, 2024)
    .between(
      { P: { low: 0.56, high: 0.92 }, Q: { low: 0.33, high: 0.83 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  PRY: americasUpperMiddleIncome,
  PYF: asiaAndThePacificHighIncome,
  QAT: highIncome,
  ROU: list
    .of({ P: 0.95, Q: 0.67 }, 2024)
    .between(
      { P: { low: 0.77, high: 1 }, Q: { low: 0.43, high: 0.92 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  RUS: asEstimated(
    estimated(
      share({ P: 0.8 }),
      method.stateStaffEnds,
      from.hseEducation2025.at(
        'Tables 8.2.1, 8.3.1 and 8.4.1, all staff of schools, vocational schools and universities, start of the school year 2023/24: state and municipal over all. Table 8.1.1, 1427.6 thousand in nurseries',
        2023,
        'Nurseries aren’t split by owner in the source. We count them like the other schools, and only in the low end',
      ),
    ).between(
      { P: { low: 0.62, high: 0.97 } },
      'The state’s staff over everybody at work in the industry, and over the staff that was counted',
    ),
    middle('state_employed_by_isic', 'share', ['Q'], (value, where) =>
      estimated(
        value,
        method.fillMedian,
        from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
      ).between(
        { Q: { low: 0.32, high: 0.84 } },
        'In eight of ten countries whose number is known, this way comes that close to it',
      ),
    ),
  ),
  SAU: highIncome,
  SVN: list
    .of({ P: 0.79, Q: 0.68 }, 2024)
    .between(
      { P: { low: 0.61, high: 0.97 }, Q: { low: 0.44, high: 0.93 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  SWE: list
    .of({ P: 0.79, Q: 0.6 }, 2024)
    .between(
      { P: { low: 0.6, high: 0.97 }, Q: { low: 0.35, high: 0.84 } },
      'In nine of ten countries that have a survey too, this way comes that close to it',
    ),
  TKM: europeAndCentralAsiaUpperMiddleIncome,
  TTO: americasHighIncome,
  TWN: joined(
    estimated(
      share({ P: 0.57 }),
      method.stateStaffEnds,
      from.taiwanEducation2024.at(
        'Table B1-1, school year 2023/24: 219,802 of 303,963 full-time teachers and 43,148 of 79,123 other staff in public schools',
        2023,
        'Cram schools, of which Taiwan has many, are not in the count',
      ),
    ).between(
      { P: { low: 0.44, high: 0.69 } },
      'The state’s staff over everybody at work in the industry, and over the staff that was counted',
    ),
    estimated(
      share({ Q: 0.19 }),
      method.stateStaffEnds,
      from.taiwanHealth2023.at(
        'Table 30, end of 2023: 65,232 of 286,823 health professionals in public hospitals and clinics',
        2023,
        'Clerks, cleaners and carers in homes are not in the count',
      ),
    ).between(
      { Q: { low: 0.15, high: 0.23 } },
      'The state’s staff over everybody at work in the industry, and over the staff that was counted',
    ),
  ),
  UKR: europeAndCentralAsiaUpperMiddleIncome,
  UZB: asEstimated(
    estimated(
      share({ P: 0.75 }),
      method.stateStaffEnds,
      from.uzstatTeachers.at(
        'School year 2025/26: 596,729 teachers, of whom 11,296 women and 4,784 men in non-state schools',
        2025,
        'Only teachers of schools are counted. Most nurseries are run by families, and nobody says how many people work in them',
      ),
    ).between(
      { P: { low: 0.54, high: 0.97 } },
      'The state’s staff over everybody at work in the industry, and over the staff that was counted',
    ),
    middle('state_employed_by_isic', 'share', ['Q'], (value, where) =>
      estimated(
        value,
        method.fillMedian,
        from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
      ).between(
        { Q: { low: 0.3, high: 0.83 } },
        'In eight of ten countries whose number is known, this way comes that close to it',
      ),
    ),
  ),
  VCT: americasUpperMiddleIncome,
  VEN: lowerMiddleIncome,
  YEM: asEstimated(
    middle('state_employed_by_isic', 'share', ['P', 'Q'], (value, where) =>
      estimated(
        value,
        method.fillMedian,
        from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
      ).between(
        { P: { low: 0.53, high: 0.92 }, Q: { low: 0.33, high: 0.85 } },
        'In eight of ten countries whose number is known, this way comes that close to it',
      ),
    ),
  ),
  ZAF: asEstimated(
    estimated(
      share({ P: 0.63 }),
      method.stateStaffEnds,
      from.dbeSchoolRealities2025.at(
        'Table 2, educators in public schools, 411203 of 459906',
        2025,
        'Only teachers are counted, no other staff and no universities, so the low end is too low. Some teachers of public schools are paid by the school’s own board and not by the state',
      ),
    ).between(
      { P: { low: 0.38, high: 0.89 } },
      'The state’s staff over everybody at work in the industry, and over the staff that was counted',
    ),
    middle('state_employed_by_isic', 'share', ['Q'], (value, where) =>
      estimated(
        value,
        method.fillMedian,
        from.ilostatStateEmploys.at(where, 2025, note.stateEmployedByIsic2),
      ).between(
        { Q: { low: 0.4, high: 0.92 } },
        'In eight of ten countries whose number is known, this way comes that close to it',
      ),
    ),
  ),
} satisfies ByCountry;
