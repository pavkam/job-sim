import { ENTERED } from '../data/lib/entered.mjs';
import type { Row } from './data.ts';

/**
 * Whether a check was done by a person who entered the record. The records of model/ say it themselves. For a row of an old table it is
 * who wrote that table, and of a table nobody is named for, nothing better is claimed.
 */
export function isOwnCheck(record: Row, check: Row): boolean {
  if (check.cells.own !== undefined) {
    return check.cells.own === 'yes';
  }
  const [, kind, table = ''] = /^(facts|episodes)\/(\w+)/.exec(record.at) ?? [];
  const wrote = Object.entries(kind === undefined ? {} : ENTERED[kind as 'facts' | 'episodes'])
    .filter(([, tables]) => tables.includes(table))
    .map(([who]) => who);
  return wrote.length === 0 || wrote.includes(check.cells.checked_by ?? '');
}
