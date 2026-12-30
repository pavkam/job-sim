// What oil, gas, coal and ores earn above their cost, as shares of GDP (World Bank). Downloads are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { download } from './ama.mjs';

/** The World Bank refuses a request now and then, so it is asked up to four times. */
const patient = (url, name, tries = 4) => {
  try {
    return download(url, name);
  } catch (error) {
    if (tries <= 1) {
      throw error;
    }
    execFileSync('sleep', ['5']);
    return patient(url, name, tries - 1);
  }
};

/** One World Bank series since 2005: iso3 -> year -> the value over 100. */
export const wdi = (code) => {
  const out = new Map();
  for (const d of JSON.parse(readFileSync(patient('https://api.worldbank.org/v2/country/all/indicator/' + code + '?format=json&per_page=20000&date=2005:2025', 'wdi_' + code + '_from2005.json'), 'utf8'))[1]) {
    if (d.value !== null) {
      (out.get(d.countryiso3code) ?? out.set(d.countryiso3code, new Map()).get(d.countryiso3code)).set(Number(d.date), d.value / 100);
    }
  }
  return out;
};

/**
 * Oil, gas, coal and ores together, the mean of the last three years with a figure: { v, fuel, from, to }, fuel being oil, gas and coal.
 * A country that had some and shows 0 now has no figure now. Undefined where there never was one.
 */
export function readRents() {
  const rents = ['PETR', 'NGAS', 'COAL', 'MINR'].map((x) => wdi('NY.GDP.' + x + '.RT.ZS'));
  return (iso) => {
    const all = [...new Set(rents.flatMap((m) => [...(m.get(iso)?.keys() ?? [])]))].sort((a, b) => b - a);
    const some = all.filter((y) => rents.some((m) => (m.get(iso)?.get(y) ?? 0) > 0));
    const years = (some.length ? some : all).slice(0, 3);
    const mean = (list) => years.reduce((sum, y) => sum + list.reduce((s, m) => s + (m.get(iso)?.get(y) ?? 0), 0), 0) / years.length;
    return years.length ? { v: mean(rents), fuel: mean(rents.slice(0, 3)), from: Math.min(...years), to: Math.max(...years) } : undefined;
  };
}
