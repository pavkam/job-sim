import { isAboutAsBefore } from '../app/aboutAsBefore';
import { metricInfo, type SimulatedFigure } from '../contract';
import { changeWords as changeOfShare } from '../provenance/words';
import { changeWords } from '../stage/words';

/** Up to twice as much as a percentage, beyond that the start: "was 1.0%" (DESIGN.md, Changes in words). */
export function changeInWords(
  figure: SimulatedFigure,
  value: number,
  baseline: number,
  words: (value: number) => string,
): string {
  if (isAboutAsBefore(figure, value, baseline)) {
    return 'about as before';
  }
  const ratio = baseline === 0 ? 1 : value / baseline;
  if (ratio >= 2 || (ratio > 0 && ratio <= 0.5)) {
    return `was ${words(baseline)}`;
  }
  // Its own scale from 0 to 100, so the sheet says where it was, and "15% more" of a scale says nothing.
  if (figure.of === 'metric' && figure.id === 'resentment') {
    return words(value) === words(baseline) ? 'no change yet' : `was ${words(baseline)}`;
  }
  const unit = figure.of === 'metric' ? metricInfo(figure.id).unit : undefined;
  if (unit !== 'share' && unit !== 'share_of_gdp') {
    return changeWords(value, baseline);
  }
  // The number is a percentage already, so its change is in points, as in the sheet: 5% more of 90% could be two things.
  const [points] = changeOfShare(value, baseline, true).split(' than without');
  return Math.abs(value - baseline) < 0.0005 ? 'no change yet' : points!;
}
