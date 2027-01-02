// One row for each country from four series of the World Bank. Cities are left out, a true zero is kept, and what is missing stays missing.

/** The cities that stand beside their country, by the name that the Bank gives them. */
const CITIES = new Set(['Beijing', 'Chittagong', 'Delhi', 'Dhaka', 'Jakarta', 'Kano', 'Karachi', 'Lagos', 'Lahore', 'Los Angeles', 'Mexico City', 'Monterrey', 'Moscow', 'Mumbai', 'New York', 'Osaka', 'Rio de Janeiro', 'Sao Paulo', 'Shanghai', 'St. Petersburg', 'Surabaya', 'Tokyo']);
const NO_CODE = { TW: 'TWN' };

function byCountry(rows, year) {
  const found = new Map();
  for (const { country, countryiso3code, date, value } of rows) {
    if (date !== year || CITIES.has(country.value)) {
      continue;
    }
    const iso3 = countryiso3code || NO_CODE[country.id];
    if (!iso3 || found.has(iso3)) {
      throw new Error((iso3 ?? country.value) + ' stands there twice, or without a code');
    }
    found.set(iso3, value);
  }
  return found;
}

export function hotelCases(series, year) {
  const [recovery, years, cost, outcome] = ['recovery', 'years', 'cost', 'outcome'].map(name => byCountry(series[name], year));
  const places = {};
  for (const iso3 of [...recovery.keys()].sort()) {
    const row = { recovery: recovery.get(iso3), years: years.get(iso3) ?? null, cost: cost.get(iso3) ?? null };
    if (row.recovery === null || row.recovery === undefined) {
      continue;
    }
    if (row.years === null) {
      // The Bank writes 0 for the recovery where nobody had used such a proceeding for years. That isn't a loss that was seen.
      if (row.recovery !== 0 || row.cost !== null) {
        throw new Error(iso3 + ' has a recovery or a cost and no time');
      }
      places[iso3] = { practice: false };
    } else {
      places[iso3] = { practice: true, ...row, goesOn: outcome.get(iso3) === 1 };
    }
  }
  return places;
}
