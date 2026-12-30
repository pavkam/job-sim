import type { MetricId } from '../../contract';
import type { CauseInfo } from './series/cause';
import { COMPANIES_CAUSES } from './series/companies';
import { HOMES_CAUSES } from './series/homes';
import { HOUSEHOLDS_CAUSES } from './series/households';
import { SOCIETY_CAUSES } from './series/society';
import { STATE_CAUSES } from './series/state';
import { WORK_CAUSES } from './series/work';

export type { CauseInfo };

/** What moves each series. The month loop gives every amount by the ID of its cause. */
export const CAUSES = {
  ...WORK_CAUSES,
  ...COMPANIES_CAUSES,
  ...HOUSEHOLDS_CAUSES,
  ...HOMES_CAUSES,
  ...STATE_CAUSES,
  ...SOCIETY_CAUSES,
} as const satisfies Readonly<Record<MetricId, readonly CauseInfo[]>>;

/** One amount for each cause of a series. */
export type Amounts<M extends MetricId> = Readonly<
  Record<(typeof CAUSES)[M][number]['id'], number>
>;
