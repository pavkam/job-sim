/** What each country sells to others and owns there. */
import type { Outward } from '../kit/link';
import type { Code } from '../kit/names';
import { fromBrazil } from './brazil';
import { fromEcuador } from './ecuador';
import { fromGermany } from './germany';
import { fromIndia } from './india';
import { fromSaudiArabia } from './saudiArabia';
import { fromUsa } from './usa';

export const OUTWARD: Readonly<Partial<Record<Code, Outward>>> = {
  BRA: fromBrazil,
  DEU: fromGermany,
  ECU: fromEcuador,
  IND: fromIndia,
  SAU: fromSaudiArabia,
  USA: fromUsa,
};
