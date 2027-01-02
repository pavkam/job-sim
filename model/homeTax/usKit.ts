import type { AssessmentRecord } from '../../src/engine/model/homeAssessment';

type Rest = Partial<Pick<AssessmentRecord, 'base' | 'rounds'>> &
  Omit<
    AssessmentRecord,
    'id' | 'iso3' | 'level' | 'jurisdiction' | 'population' | 'base' | 'rounds'
  >;
const record = (
  id: string,
  level: AssessmentRecord['level'],
  jurisdiction: string,
  own: Rest,
): AssessmentRecord => ({
  id,
  iso3: 'USA',
  level,
  jurisdiction,
  population: 'Ordinary homes',
  base: 'Assessed value of home and land',
  rounds: [],
  ...own,
});
/** What a state asks for. The year of a town or county never stands here, only in a record of its own. */
export const state = (code: string, name: string, own: Rest): AssessmentRecord =>
  record(`USA-${code}`, 'state', name, own);
export const place = (code: string, id: string, name: string, own: Rest): AssessmentRecord =>
  record(`USA-${code}-${id}`, 'locality', name, own);
