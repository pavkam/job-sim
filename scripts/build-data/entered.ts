import type { Row } from './data.ts';

/** Who entered the records of a topic, by the first word of the old table. Only for tables that are taken over. See docs/research. */
const ENTERED_BY: Readonly<Record<string, string>> = {
  cohorts: 'researcher-3',
  countries: 'researcher-3',
  economy: 'researcher-2',
  labour: 'researcher-1',
  society: 'researcher-3',
  support: 'researcher-3',
  world: 'researcher-3',
};

/** Files that somebody else wrote anew later. Neither of the two is a second pair of eyes there. */
const WRITTEN_ANEW_BY: Readonly<Record<string, string>> = {
  economy_sector_households: 'developer-2',
  economy_sector_inputs: 'developer-2',
  economy_sectors_tiva: 'researcher-3',
  labour_sectors_workplace: 'researcher-3',
  economy_sut: 'developer-2',
};

/** Whether a check was done by a person who entered the record. Of a file nobody is named for, nothing better is claimed. */
export function isOwnCheck(record: Row, check: Row): boolean {
  if (check.cells.own !== undefined) {
    return check.cells.own === 'yes';
  }
  const [, file = '', topic = ''] = /^(?:facts|episodes)\/(([a-z]+)\w*)/.exec(record.at) ?? [];
  const who = ENTERED_BY[topic];
  const by = check.cells.checked_by;
  return who === undefined || by === who || by === WRITTEN_ANEW_BY[file];
}
