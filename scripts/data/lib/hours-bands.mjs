// The full-time week over the average one, from the ILO's six bands of weekly hours.
import { weighted } from './jobs-again.mjs';

const HOURS = { 'H01-14': 8, 'H15-29': 22, 'H30-34': 32, 'H35-39': 37.5, 'H40-48': 42, HGE49: 56 };

/** Every usable survey of each country, the one to take first. 2020 comes last, as many stayed at home then. */
export function surveysOf(rows) {
  const surveys = new Map();
  const unknown = new Map();
  for (const r of rows) {
    const band = r.classif1.replace('HOW_BANDS_', '');
    const id = r.time + '|' + r.source;
    // The ILO marks what too few people answered with a U. The rule leaves those out, and anything before 2012.
    if (band === 'X' || band === 'TOTAL') {
      const at = r.ref_area + '|' + id;
      unknown.set(at, { ...unknown.get(at), [band]: Number(r.obs_value) });
    }
    if (band in HOURS && r.obs_status !== 'U' && Number(r.time) >= 2012) {
      const own = surveys.get(r.ref_area) ?? surveys.set(r.ref_area, new Map()).get(r.ref_area);
      own.set(id, (own.get(id) ?? new Map()).set(band, Number(r.obs_value)));
    }
  }
  const week = (cells, from) => weighted([...cells].filter(([band]) => HOURS[band] >= from).map(([band, people]) => [HOURS[band], people]));
  return new Map(
    [...surveys].map(([iso3, own]) => [
      iso3,
      [...own]
        .filter(([, cells]) => cells.size === 6)
        .toSorted(([a], [b]) => a.startsWith('2020') - b.startsWith('2020') || (a < b ? 1 : -1))
        .map(([id, cells]) => {
          const { X = 0, TOTAL } = unknown.get(iso3 + '|' + id) ?? {};
          return { id, unknown: TOTAL > 0 ? X / TOTAL : 0, ratio: week(cells, 35) / week(cells, 0) };
        }),
    ]),
  );
}
