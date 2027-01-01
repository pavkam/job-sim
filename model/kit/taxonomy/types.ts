/** Vocabulary shared between the model, the build and the engine. IDs are checked against the axes of the data tables. */
import type { Code, Cohort, Group, Industry, Occupation, Spending, IsicSection } from '../names.ts';
import type { isco08 } from './isco08.ts';
import type { isic4 } from './isic4.ts';

type Digit = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';
type Letter = IsicSection | 'T' | 'U';
export interface Isco {
  readonly isco08_code: Digit | `${Digit}${Digit}`;
  readonly level: 'major' | 'submajor' | 'merged';
  readonly title: string;
  readonly ilostat_code: `OC${'U' | '2'}_ISCO08_${string}`;
}
export interface Isic {
  readonly isic4_code: Letter | `${Letter}${Digit}${Digit}`;
  readonly level: 'section' | 'division';
  readonly title: string;
  readonly ilostat_code: `EC${'O' | '2'}_ISIC4_${string}`;
}
type Broad = Extract<(typeof isco08)[number], { level: 'submajor' }>['isco08_code'];
type Division = Extract<(typeof isic4)[number], { level: 'division' }>['isic4_code'];
type Section = Extract<(typeof isic4)[number], { level: 'section' }>['isic4_code'];
type Detail =
  | '221'
  | '222'
  | '531'
  | '532'
  | '251'
  | '2411'
  | '261'
  | '5223'
  | '523'
  | '9411'
  | '832'
  | '833'
  | '4222'
  | '234';

export interface LabourGroup {
  readonly id: Group;
  readonly name: string;
  readonly description: string;
  readonly sort: number;
}
export type Work = {
  readonly id: Occupation;
  readonly name: string;
  readonly group: Group;
  readonly big_own: boolean;
  readonly description: string;
} & (
  | { readonly level: 2; readonly parent: ''; readonly isco08: readonly Broad[] }
  | { readonly level: 3; readonly parent: Occupation; readonly isco08: readonly Detail[] }
);
export interface Sector {
  readonly id: Industry;
  readonly name: string;
  readonly isic4: readonly Division[];
  readonly isic4_sections: readonly Section[];
  readonly description: string;
}
export interface People {
  readonly cohort_id: Cohort | 'subsistence';
  readonly name: string;
  readonly group: Group;
  readonly occupations: readonly Occupation[];
  readonly sort: number;
  readonly reason: string;
  readonly coarse: Cohort | 'subsistence';
  readonly coarse_name: string;
}
export interface Place {
  readonly iso3: Code | 'WLD';
  readonly name: string;
  readonly region:
    '' | 'Africa' | 'Americas' | 'Arab States' | 'Asia and the Pacific' | 'Europe and Central Asia';
  readonly income_level:
    '' | 'High income' | 'Low income' | 'Lower-middle income' | 'Upper-middle income';
  readonly source_id: '' | 'ilostat_ref_area_groups';
  readonly locator: string;
}
export interface Purchase {
  readonly kind: Exclude<Spending, 'eat_out'> | 'eat_out_cheap' | 'eat_out_full';
  readonly sector: Industry;
  readonly share: number;
  readonly coicop: readonly string[];
}
