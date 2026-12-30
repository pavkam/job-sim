/** A series as the tiles and the graph on Watch show it. */
import { gapNameIn } from '../app/worldGap';
import { fifthsRatio, metricInfo } from '../contract';
import type { Country, MetricId, Run } from '../contract';

/** Inequality is shown as how many times the highest fifth earns what the lowest does. Nobody has to know what a Gini is. */
export function shownSeries(run: Run, id: MetricId, country: Country | undefined) {
  if (id === 'gini') {
    const values = fifthsRatio(run);
    const short = 'Highest to lowest 20%';
    const name = gapNameIn(run.scenario.where, country);
    return { name, short, values, baseline: values[0]! };
  }
  const { name } = metricInfo(id);
  if (id === 'welfareCost' && run.scenario.policy) {
    // What an answer costs is a sum over the whole run, which its list says.
    const without = `${name}, without what the answer costs`;
    return { name: without, short: 'Other welfare costs', ...run.metrics[id] };
  }
  return { name, short: name, ...run.metrics[id] };
}
