// What the yearly numbers of firms leave open beside the closings that a register recorded. It counts nobody's missed closings: a firm also
// leaves or joins the count by merging, pausing, changing its activity or, as an employer, by its last or first employee.

/** From half as many again on, the two rates are marked as open. Set before anything was compared. */
export const APART = 1.5;

/** One year: active then, opened in the next, active in the next, recorded as closed. Undefined where one is missing or a series breaks. */
export function gapOf({ before, opened, after, closed, flags = '' }) {
  if (![before, opened, after, closed].every(Number.isFinite) || before <= 0 || flags.includes('b')) {
    return undefined;
  }
  const asked = before + opened - after;
  return { gap: asked - closed, asked: asked / before, recorded: closed / before };
}
const mean = list => list.reduce((sum, value) => sum + value, 0) / list.length;

export function gapsOver(rows) {
  const years = rows.flatMap(row => {
    const found = gapOf(row);
    return found ? [{ year: row.year, provisional: (row.flags ?? '').includes('p'), ...found }] : [];
  });
  if (years.length === 0) {
    return undefined;
  }
  const [asked, recorded] = [mean(years.map(one => one.asked)), mean(years.map(one => one.recorded))];
  return {
    years,
    asked,
    recorded,
    isOpen: asked > APART * recorded,
    broken: rows.filter(row => (row.flags ?? '').includes('b')).map(row => row.year),
  };
}

const percent = value => (100 * value).toFixed(1) + '%';
const count = value => (value < 0 ? '−' : '') + Math.abs(value).toLocaleString('en-US');
const ENDS = {
  businesses: 'are recorded as closed',
  employers: 'are recorded as having lost their last employee, whether or not the firm went on',
};
/** The words of the check, as the panel of sources shows them. */
export function gapNote(who, { years, asked, recorded, isOpen, broken }) {
  const each = years.map(({ year, gap, provisional }) => year + ': ' + count(gap) + (provisional ? ' (provisional)' : '')).join(', ');
  const left = broken.length > 0 ? ' The series breaks in ' + broken.join(' and ') + ', so that year is left out.' : '';
  return (
    'All kinds together: ' + percent(recorded) + ' a year ' + ENDS[who] + '. The change in their number and the new ones give ' + percent(asked) + '.' +
    (isOpen
      ? ' Firms between the two by year: ' + each + '.' + left +
        ' This is a difference between two counts and no number of missed closings. Nobody has explained it, and no kind of business is scaled by it'
      : '')
  );
}
