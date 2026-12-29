import type { Row } from './data.ts';

/** Who entered the records of a topic in data/facts or data/episodes, by the first word of the file. See docs/research. */
const ENTERED_BY: Readonly<Record<string, string>> = {
  cohorts: 'job-shock-research-3',
  countries: 'job-shock-research-3',
  economy: 'job-shock-research-2',
  labour: 'job-shock-research',
  society: 'job-shock-research-3',
  support: 'job-shock-research-3',
  world: 'job-shock-research-3',
};

/** Files that somebody else wrote anew later. Neither of the two is a second pair of eyes there. */
const WRITTEN_ANEW_BY: Readonly<Record<string, string>> = {
  economy_sector_households: 'job-shock-dev-2',
  economy_sector_inputs: 'job-shock-dev-2',
  economy_sut: 'job-shock-dev-2',
};

/** Whether a check was done by a person who entered the record. Of a file nobody is named for, nothing better is claimed. */
export function isOwnCheck(record: Row, check: Row): boolean {
  const [, file = '', topic = ''] = /^(?:facts|episodes)\/(([a-z]+)\w*)/.exec(record.at) ?? [];
  const who = ENTERED_BY[topic];
  const by = check.cells.checked_by;
  return who === undefined || by === who || by === WRITTEN_ANEW_BY[file];
}
