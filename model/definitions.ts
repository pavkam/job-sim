/** Numbers that are right by definition, so they have no error and need no source. Lint allows them nowhere else. */
import { definition, monthsAYear } from './kit/number';

export const monthsInAYear = definition(monthsAYear(12), 'Months in a year');
