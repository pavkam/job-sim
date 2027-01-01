import type { LabourGroup } from './types.ts';

export const groups = [
  {
    id: 'farming',
    name: 'Farming and fishing',
    description: 'Farm, forest and fishing work, for the market or to feed the family.',
    sort: 1,
  },
  {
    id: 'factory',
    name: 'Factory and production',
    description:
      'Making things: machine operators, assemblers, metal, food, garment and craft workers.',
    sort: 2,
  },
  {
    id: 'trades',
    name: 'Building, trades and transport',
    description:
      'Construction and repair trades, electricians, drivers, labourers and refuse collection.',
    sort: 3,
  },
  {
    id: 'services',
    name: 'Shops, food and hospitality',
    description: 'Selling, serving, cooking, cleaning and personal services such as hairdressing.',
    sort: 4,
  },
  {
    id: 'care',
    name: 'Care, health and teaching',
    description:
      'Doctors, nurses, carers and teachers, plus police, fire services and the armed forces (public services that look after people).',
    sort: 5,
  },
  {
    id: 'office',
    name: 'Office and clerical',
    description: 'Clerks, secretaries, call-centre and back-office workers.',
    sort: 6,
  },
  {
    id: 'knowledge',
    name: 'Professionals and knowledge workers',
    description:
      'Engineers, software, finance, legal and other work done with a degree or specialist training, and the technicians who support them.',
    sort: 7,
  },
  {
    id: 'executive',
    name: 'Executives, managers and lawmakers',
    description:
      'Chief executives, senior officials, legislators and managers of companies and units.',
    sort: 8,
  },
] as const satisfies readonly LabourGroup[];
