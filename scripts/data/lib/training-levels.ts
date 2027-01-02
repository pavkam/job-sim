// How a second reader turns what the Commission's list of regulated professions says into years of training.

export interface ListedProfession {
  country: string;
  qualification_level: string | null;
}

/** The fewest years after secondary school at which a level begins. Undefined where the entry names no level. */
export function yearsFrom(level: string | null): number | undefined {
  const name = (level ?? '').trim();
  if (name === '' || name === '-' || name === 'Not applicable') {
    return undefined;
  }
  if (/^(Attestation of competence|Certificate attesting)/.test(name)) {
    return 0;
  }
  if (name.startsWith('Diploma (post-secondary')) {
    return 1;
  }
  if (name.includes('(3-4 years)')) {
    return 3;
  }
  if (name.includes('(exactly 4 years)') || name.includes('(more than 4 years)')) {
    return 4;
  }
  throw new Error('Unknown level: ' + name);
}

/** For each country the shortest way in, over all its entries that name a level. What was kept from before a country left does not count. */
export function shortestWays(entries: readonly ListedProfession[]): Map<string, number> {
  const shortest = new Map<string, number>();
  for (const { country, qualification_level } of entries) {
    const years = yearsFrom(qualification_level);
    if (years !== undefined && !country.includes('archived')) {
      shortest.set(country, Math.min(years, shortest.get(country) ?? Infinity));
    }
  }
  return shortest;
}
