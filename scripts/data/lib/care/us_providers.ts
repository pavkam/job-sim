/**
 * Child care as a part of social care in the United States in 2024, by jobs and by sales. The industries are 623 and 624 and, in them, 6244.
 * They mean the same in both lists used here, NAICS 2017 for employers and NAICS 2022 for those without employees.
 * docs/research/care_providers.md has the sources. The census site refuses programs, so the files couldn't be read again and the records of
 * the model keep their years, 2023 for jobs and 2022 for sales.
 */
export interface Side {
  /** Employees in March. */
  readonly employees: number;
  /** Businesses without employees. Each counts as one person, though for some it is a job on the side. */
  readonly alone: number;
}
export const YEARS = {
  /** County Business Patterns and Nonemployer Statistics. */
  2023: {
    children: { employees: 1_045_052, alone: 533_596 },
    care: { employees: 7_021_580, alone: 877_106 },
  },
  /** AIES00BASIC, a new survey of employers, and NS00NONEMP. So a change from 2023 is no growth. */
  2024: {
    children: { employees: 1_089_087, alone: 537_849 },
    care: { employees: 7_327_285, alone: 889_802 },
  },
} as const satisfies Readonly<Record<number, Readonly<Record<'children' | 'care', Side>>>>;
/** Sales of 2024, billions of dollars, businesses without employees included. */
export const SALES_2024 = {
  children: 77.245,
  care: 673.633,
  employers: 65.547,
  alone: 11.698,
} as const;
export const PENDING = {
  active: false,
  read: '2027-01-01',
  missing:
    'AIES00BASIC of 2024 with its flags. Businesses without employees and both files of 2023 were read again in copies that the project had fetched before',
} as const;

const people = ({ employees, alone }: Side): number => employees + alone;
export const shares = ({ children, care }: Readonly<Record<'children' | 'care', Side>>) => ({
  jobs: people(children) / people(care),
  employeesOnly: children.employees / care.employees,
  aloneInChildCare: children.alone / people(children),
});
