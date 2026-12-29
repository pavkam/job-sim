/** Where someone goes who doesn't want to wait for a run any longer: to what they came from. */
import type { CurveDraft } from '../curves/shape';
import { answersOf } from '../scenario/useBuilder';
import type { Back } from './Waiting';

export const backToScenario = (iso3: string, draft: CurveDraft): Back =>
  answersOf(draft)
    ? { to: `/country/${iso3}/scenario`, name: 'Back to the questions' }
    : { to: `/country/${iso3}/shape`, name: 'Back to the curves' };
