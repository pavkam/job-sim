/**
 * When the value behind a home's tax bill can change, by place, as its authority states it. Nothing here moves a run: an experiment takes a
 * record through `homeOf` and brings the numbers and the local share of receipts itself. See docs/model/home-tax.md.
 */
import type { AssessmentRecord } from '../../src/engine/model/homeAssessment';
import { FEDERAL, OWN_METHOD } from './germany';
import { NORTH } from './north';
import { SOUTH } from './south';
import { US_A } from './usA';
import { US_B } from './usB';

export const ASSESSMENTS: readonly AssessmentRecord[] = [
  ...FEDERAL,
  ...OWN_METHOD,
  ...NORTH,
  ...SOUTH,
  ...US_A,
  ...US_B,
];
export const assessmentOf = (id: string): AssessmentRecord => {
  const found = ASSESSMENTS.find(record => record.id === id);
  if (!found) {
    throw new Error(`No dated assessment of ${id}`);
  }
  return found;
};
