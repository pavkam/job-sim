/**
 * Which training US law asks of aides before they may work, by the place that hires them. It closes some jobs of aides and no occupation:
 * the group of all people in personal care also holds teaching aides, child care and help that families hire.
 * docs/research/care_qualifications.md has the whole account.
 */
import type { Read } from '../pay/slices.ts';

const CFR =
  'https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol5/xhtml/CFR-2025-title42-vol5-sec';
export const AIDE_SOURCES = {
  facility: {
    title: 'Code of Federal Regulations, title 42, section 483.35: Nursing services',
    url: CFR + '483-35.html',
    place: 'Paragraphs (d) and (e): proficiency, four months, temporary staff, register',
    read: '2027-01-02',
  },
  course: {
    title: 'Code of Federal Regulations, title 42, section 483.152: Nurse aide training',
    url: CFR + '483-152.html',
    place:
      'Paragraph (a): 75 hours with 16 of practice. Paragraph (b): 16 hours before contact with a resident',
    read: '2027-01-02',
  },
  agency: {
    title: 'Code of Federal Regulations, title 42, section 484.80: Home health aide services',
    url: CFR + '484-80.html',
    place: 'Paragraphs (a) to (c): four ways to qualify',
    read: '2027-01-02',
  },
  california: {
    title: 'Nurse Assistant Training Program Applicants, California Department of Public Health',
    url: 'https://www.cdph.ca.gov/chcq/lcp/nurse-assistant-training-program-applicants/',
    place: '160 hours: 60 of theory and 100 of supervised practice',
    read: '2027-01-02',
  },
  florida: {
    title: 'Certified Nursing Assistant, Florida Board of Nursing',
    url: 'https://floridasnursing.gov/certified-nursing-assistant/',
    place: 'General requirements by examination',
    read: '2027-01-02',
  },
  texas: {
    title: 'Nurse Aide Training and Competency Evaluation Program, Texas Health and Human Services',
    url: 'https://hhs.texas.gov/business/licensing-credentialing-regulation/long-term-care-credentialing/nurse-aide-training-competency-evaluation-program-natcep',
    place: '100 hours, 40 of them with residents',
    read: '2027-01-01',
  },
} as const satisfies Readonly<Record<string, Read>>;

export interface Way {
  readonly by: 'course and test' | 'test alone' | 'state licence';
  /** The least hours of the course. None where the law asks for no course. */
  readonly hours?: number;
  /** Those of the hours that are supervised practice. */
  readonly practice?: number;
}
export interface Setting {
  readonly where: string;
  readonly source: keyof typeof AIDE_SOURCES;
  readonly ways: readonly Way[];
  /** Whether somebody may earn a wage there while still in training. */
  readonly paidWhileTraining: boolean | 'not said';
}

export const FEDERAL: readonly Setting[] = [
  {
    where: 'Nursing facilities that Medicare or Medicaid pays',
    source: 'facility',
    ways: [{ by: 'course and test', hours: 75, practice: 16 }, { by: 'test alone' }],
    // A full-time employee may work up to four months while in an approved course. Temporary staff may not.
    paidWhileTraining: true,
  },
  {
    where: 'Home health agencies that Medicare or Medicaid pays',
    source: 'agency',
    ways: [
      { by: 'course and test', hours: 75, practice: 16 },
      { by: 'test alone' },
      { by: 'state licence' },
    ],
    paidWhileTraining: 'not said',
  },
];
/** Some states ask for longer courses in nursing facilities. Others let people take the test without one. */
export const STATES: readonly Setting[] = [
  {
    where: 'California',
    source: 'california',
    ways: [{ by: 'course and test', hours: 160, practice: 100 }],
    paidWhileTraining: 'not said',
  },
  {
    where: 'Texas',
    source: 'texas',
    ways: [{ by: 'course and test', hours: 100, practice: 40 }],
    paidWhileTraining: 'not said',
  },
  {
    where: 'Florida',
    source: 'florida',
    ways: [{ by: 'course and test' }, { by: 'test alone' }],
    paidWhileTraining: 'not said',
  },
];

/** What is known of the entry into one job. Only a rule that binds before work begins can close it. */
export type Entry =
  | 'training before work'
  | 'protected title'
  | 'test by choice'
  | 'training on the job'
  | 'no rule found'
  | 'open by law';

/** Each part of the US group for personal care, as far as we looked. */
export const PARTS_OF_CARE: Readonly<Record<string, Entry>> = {
  'aides in covered nursing facilities': 'training on the job',
  'aides of covered home health agencies': 'training before work',
  'help that a household hires itself': 'no rule found',
  'teaching aides': 'no rule found',
  'child care': 'no rule found',
};

/**
 * Whether the law closes a whole group of jobs. It does only if it closes every part, and leaves it open only if a law says so of every
 * part. All else stays unknown: a gap in what we read is no rule either way.
 */
export function wholeGroup(parts: Readonly<Record<string, Entry>>): 'closed' | 'open' | 'unknown' {
  const all = Object.values(parts);
  return all.length > 0 && all.every(entry => entry === 'training before work')
    ? 'closed'
    : all.length > 0 && all.every(entry => entry === 'open by law')
      ? 'open'
      : 'unknown';
}
