import type { Country } from '../contract';

const MOST = 7;

/** Finds "Cote d'Ivoire" for "Côte d’Ivoire" and "Turkiye" for "Türkiye". */
function plain(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('’', "'")
    .toLowerCase();
}

/** Whether a name has what was typed anywhere in it. */
export function matches(name: string, typed: string): boolean {
  return plain(name).includes(plain(typed.trim()));
}

export function findCountries(countries: readonly Country[], typed: string): Country[] {
  const wanted = plain(typed.trim());
  if (!wanted) {
    return [];
  }
  const rank = ({ name, iso3 }: Country) => {
    const text = plain(name);
    if (text.startsWith(wanted)) {
      return 0;
    }
    if (iso3.toLowerCase() === wanted) {
      return 1;
    }
    if (text.split(/[ -]/).some(word => word.startsWith(wanted))) {
      return 2;
    }
    return text.includes(wanted) ? 3 : 4;
  };
  return countries
    .map(country => ({ country, rank: rank(country) }))
    .filter(({ rank }) => rank < 4)
    .sort((a, b) => a.rank - b.rank || a.country.name.localeCompare(b.country.name))
    .slice(0, MOST)
    .map(({ country }) => country);
}
