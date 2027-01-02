/**
 * Why carers in the United States aren't divided into child care and health care. The census names the jobs, but its jobs make a group
 * about twice as large as the one we have from the ILO. Until somebody knows which jobs belong in, no part of it is used.
 */
/** B24114, American Community Survey 2025, whole country, as docs/research/care_occupations.md has it from 1 January 2027. */
export const CENSUS = {
  active: false,
  table: 'https://api.census.gov/data/2025/acs/acs1/groups/B24114.html',
  read: '2027-01-01',
  /** Civilians at work aged 16 or over. */
  atWork: 167_279_529,
  jobs: {
    'teaching assistants': 1_882_646,
    'childcare workers': 976_193,
    'home health aides': 636_926,
    'personal care aides': 1_809_857,
    'nursing assistants': 1_454_391,
    'orderlies and psychiatric aides': 75_797,
  },
  missing:
    'A table that says which ISCO group each of these jobs is in at the ILO, and the margins of error of the census. Its site refuses programs',
} as const;
type Job = keyof typeof CENSUS.jobs;

/** EMP_TEMP_SEX_OC2_NB_A, survey BA:453, both sexes, 2025, thousands, aged 16 or over. */
export const ILO = {
  url: 'https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_OC2_NB_A&ref_area=USA&sex=SEX_T&timefrom=2023&type=code&format=.csv',
  read: '2027-01-02',
  all: 163_492.861,
  carers: 3411.258,
} as const;

const count = (jobs: readonly Job[]): number =>
  jobs.reduce((all, job) => all + CENSUS.jobs[job], 0);
const ALL = Object.keys(CENSUS.jobs) as Job[];
/** Jobs that one list may put with carers and another with teachers or nurses. */
const UNSURE: readonly Job[] = [
  'teaching assistants',
  'nursing assistants',
  'orderlies and psychiatric aides',
];

/** Carers as a part of all at work, by each way to draw the line, and child care as a part of them. */
export function ways() {
  const made = [
    ALL,
    ALL.filter(job => job !== 'teaching assistants'),
    ALL.filter(job => job !== 'nursing assistants'),
    ALL.filter(job => !UNSURE.includes(job)),
  ];
  return made.map(jobs => ({
    without: ALL.filter(job => !jobs.includes(job)),
    ofAll: count(jobs) / CENSUS.atWork,
    ofChildren:
      count(jobs.filter(job => job === 'childcare workers' || job === 'teaching assistants')) /
      count(jobs),
  }));
}
