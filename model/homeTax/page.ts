import type { LawSource } from '../../src/engine/model/homeAssessment';

/** A law or an official page that a dated rule stands in. Only its dates and single rules are quoted, no table is taken. */
export const page = (url: string, at: string, read = '2027-01-02'): LawSource => ({
  url,
  at,
  read,
});
