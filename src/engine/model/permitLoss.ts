import type { DutchInsurance, WorkerLoss, WorkerProtection, WorkerResidence } from '../../contract';

// Read a calendar date, never the machine clock. Reject the silent rollover of
// invalid days such as 31 April. Arithmetic is independent of summer time.
function check(day: string): string {
  const d = new Date(day + 'T00:00:00Z');
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(day) ||
    !Number.isFinite(d.getTime()) ||
    d.toISOString().slice(0, 10) !== day
  ) {
    throw Error('Invalid residence date ' + day);
  }
  return day;
}
function offset(day: string, months: number, days = 0) {
  const d = new Date(check(day) + 'T00:00:00Z');
  const start = d.getUTCDate();
  d.setUTCMonth(d.getUTCMonth() + months, 1);
  const end = new Date(d);
  end.setUTCMonth(end.getUTCMonth() + 1, 0);
  d.setUTCDate(Math.min(start, end.getUTCDate()) + days);
  return check(d.toISOString().slice(0, 10));
}
const earlier = (a: string, b: string) => (a < b ? a : b);
function onOrAfter(start: string, end: string) {
  if (check(start) > check(end)) {
    throw Error('Residence dates out of order');
  }
  return end;
}
function protection(item: WorkerLoss): WorkerProtection {
  const { basis: b, observedOn: now, lostOn: lost, iso3 } = item;
  const route = b.kind;
  if (route === 'independent') {
    return {
      route,
      decision: 'independent',
      sourceIds: [],
      reason: 'The recorded basis for staying is independent of the job.',
    };
  }
  if (b.kind === 'nl-skilled' && iso3 === 'NLD') {
    const sourceIds = ['nld_search_period'];
    onOrAfter(b.heldSince, lost);
    const tenure = offset(b.heldSince, 24) <= lost;
    const limitMonths = lost >= '2026-05-22' && (tenure || b.exploited === true) ? 6 : 3;
    const permitThrough = check(b.validThrough);
    const common = { route, sourceIds, permitThrough };
    if (permitThrough < lost) {
      return {
        ...common,
        decision: 'unknown',
        reason: 'The supplied permit had ended before the job loss.',
      };
    }
    // This route starts on the contract end date. The anniversary is the
    // review date. The permit may run out first.
    const through = earlier(permitThrough, offset(lost, limitMonths, -1));
    const window = { ...common, starts: lost, through, limitMonths } as const;
    if (
      b.registeredByEmployer &&
      onOrAfter(lost, b.registeredByEmployer) <= earlier(now, through)
    ) {
      return {
        ...window,
        decision: 'registered',
        reason:
          'A new employer registered the worker within the search period. Check any later permit separately.',
      };
    }
    if (now > permitThrough) {
      return {
        ...window,
        decision: 'expired',
        reason: 'The recorded permit has expired. Later status is unknown.',
      };
    }
    if (now > through) {
      return {
        ...window,
        decision: 'review',
        reason:
          'The search period ended without timely registration on file. The IND may withdraw the permit.',
      };
    }
    return {
      ...window,
      decision: 'search',
      reason:
        'Dutch highly skilled migrant. The time limit depends on the date of job loss, tenure, exploitation and remaining validity.',
    };
  }
  if (b.kind === 'eu-worker' && iso3 === 'NLD') {
    const common = { route, sourceIds: ['eu_retained_worker'] };
    onOrAfter(b.employedSince, lost);
    const short = offset(b.employedSince, 12) > lost;
    if (!b.involuntary || !b.registeredOn || onOrAfter(lost, b.registeredOn) > now) {
      return {
        ...common,
        decision: 'unknown',
        reason: 'No registration as involuntarily unemployed was established by this date.',
      };
    }
    if (short) {
      const through = offset(lost, 6, -1);
      return {
        ...common,
        starts: b.registeredOn,
        through,
        decision: now <= through ? 'retained' : 'review',
        reason:
          'Less than one year of work. At least six months of equal treatment, subject to registration. Later rights need a separate check.',
      };
    }
    return {
      ...common,
      starts: b.registeredOn,
      decision: 'retained',
      reason:
        'Registered involuntary unemployment after at least a year of work. No fixed departure date follows.',
    };
  }
  if (b.kind === 'bh-transfer' && iso3 === 'BHR') {
    const common = {
      route,
      sourceIds: ['bhr_portal', 'bhr_market_19', 'bhr_amendment_15', 'bhr_employees_guide'],
    };
    if (['lost-condition', 'conviction', 'violation'].includes(b.ground)) {
      return {
        ...common,
        decision: 'excluded',
        reason: 'Article 25(b) excludes this case from the transfer period.',
      };
    }
    if (
      b.ground === 'other' ||
      !b.noticeAccepted ||
      !b.periodStarts ||
      check(b.periodStarts) > now
    ) {
      return {
        ...common,
        decision: 'unknown',
        reason:
          'The eligible ground, accepted notice and actual start of the period are all needed.',
      };
    }
    const through = offset(b.periodStarts, 0, 29);
    return {
      ...common,
      starts: b.periodStarts,
      through,
      decision: now <= through ? 'search' : 'review',
      work: 'prohibited',
      reason:
        'An eligible transfer has 30 days without work. The separate employer application sets no period for this worker.',
    };
  }
  if (b.kind === 'us-status' && iso3 === 'USA') {
    const permitThrough = check(b.validThrough);
    const common = { route, sourceIds: ['ecfr_214_1'], permitThrough };
    if (
      !['E-1', 'E-2', 'E-3', 'H-1B', 'H-1B1', 'L-1', 'O-1', 'TN'].includes(b.classification) ||
      permitThrough < lost
    ) {
      return {
        ...common,
        decision: 'unknown',
        reason:
          'The recorded class or validity does not establish a period under 8 CFR 214.1(l)(2).',
      };
    }
    if (b.usedThisPeriod || b.denied) {
      return {
        ...common,
        decision: 'excluded',
        reason: 'Already used in this validity period, or denied by DHS.',
      };
    }
    const starts = offset(lost, 0, 1);
    const through = earlier(
      earlier(permitThrough, offset(lost, 0, 60)),
      b.shortenedThrough ? check(b.shortenedThrough) : permitThrough,
    );
    if (through < starts) {
      return { ...common, decision: 'excluded', reason: 'No time remains after employment ends.' };
    }
    return {
      ...common,
      starts,
      through,
      decision: now > permitThrough ? 'expired' : now > through ? 'review' : 'search',
      work: 'separate-authority',
      reason:
        (b.dependent ? 'Dependant' : 'Principal worker') +
        '. Conditional maximum under the January 2025 edition. DHS may shorten or deny it.',
    };
  }
  return {
    route,
    decision: 'unknown',
    sourceIds: [],
    reason: 'No rule established for this permit and country.',
  };
}

function insurance(
  ww: DutchInsurance,
  lost: string,
  observed: string,
): NonNullable<WorkerResidence['insurance']> {
  const { available, usualHours, hoursLost, weeksOfLast36, award } = ww;
  if (
    !Number.isInteger(weeksOfLast36) ||
    weeksOfLast36 < 0 ||
    weeksOfLast36 > 36 ||
    ![usualHours, hoursLost].every(Number.isFinite) ||
    usualHours <= 0 ||
    hoursLost < 0 ||
    hoursLost > usualHours
  ) {
    throw Error('Invalid WW work history');
  }
  const usual =
    ww.covered &&
    available &&
    ww.incomeLost &&
    weeksOfLast36 >= 26 &&
    hoursLost >= (usualHours < 10 ? usualHours / 2 : 5);
  const base = {
    usualConditions: ww.exception ? 'exception-review' : usual ? 'met' : 'unmet',
    available,
    sourceId: 'nld_ww_conditions',
  } as const;
  if (!award || onOrAfter(lost, award.from) > observed) {
    return base;
  }
  if (!Number.isInteger(award.months) || award.months < 3 || award.months > 24) {
    throw Error('Unsupported WW award duration');
  }
  const last = offset(award.from, award.months, -1);
  const through =
    award.stoppedOn && onOrAfter(award.from, award.stoppedOn) <= observed
      ? earlier(last, offset(award.stoppedOn, 0, -1))
      : last;
  return {
    ...base,
    award: { from: award.from, months: award.months, through, inAwardPeriod: observed <= through },
  };
}

/** Evaluate separate records as of the observation day. A search deadline,
 * insurance end or withdrawal never creates a departure or an origin. */
export function workerResidence(item: WorkerLoss): WorkerResidence {
  const { iso3, lostOn, observedOn, departed, revokedOn, reemployedOn } = item;
  onOrAfter(lostOn, observedOn);
  const status = protection(item);
  const revoked = revokedOn && onOrAfter(lostOn, revokedOn) <= observedOn;
  return {
    iso3,
    lostOn,
    observedOn,
    protection: revoked
      ? { ...status, decision: 'revoked', reason: 'A withdrawal was recorded.' }
      : status,
    ...(revoked && { revokedOn }),
    ...(reemployedOn && onOrAfter(lostOn, reemployedOn) <= observedOn && { reemployedOn }),
    ...(departed && onOrAfter(lostOn, departed.on) <= observedOn && { departed: { ...departed } }),
    ...(iso3 === 'NLD' &&
      item.insurance && { insurance: insurance(item.insurance, lostOn, observedOn) }),
  };
}
