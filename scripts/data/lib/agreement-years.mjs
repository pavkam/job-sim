/** Chronology ends before the Commission's opinions on later applications. */
export function accessions(history, codes) {
  const joined = new Map();
  const chronology = history.split('European Commission Opinions')[0];
  const dates = chronology.matchAll(/\d\d-\d\d-(\d{4})(.*?)(?=\d\d-\d\d-\d{4}|$)/g);
  for (const [, year, entry] of [...dates].toReversed()) {
    for (const [name, iso3] of [...codes, ['Czech Republic', 'CZE']]) {
      if (iso3 !== 'GBR' && !joined.has(iso3) && entry.includes(name))
        {joined.set(iso3, Number(year));}
    }
  }
  return joined;
}

// Regional entries indicate the first year of coverage with at least one partner.
// The second side can join later. Neither date is a duty rate.
export function pairYear(member, partner) {
  if (![member, partner].every(y => Number.isInteger(y) && y > 0))
    {throw new Error('Both sides need an effective year');}
  return Math.max(member, partner);
}

const eea = {
  CZE: '1 May 2004',
  BGR: '1 August 2007',
  ROU: '1 August 2007',
  HRV: '12 April 2014',
};
export const andean = {
  PER: '1 March 2013',
  COL: '1 August 2013',
  ECU: '1 January 2017',
};
export function memberDate(iso3, category, accession, agreement) {
  const first = pairYear(accession, agreement);
  if (category === 'european_economic_area' && eea[iso3]) {
    const date = eea[iso3];
    return {
      year: pairYear(first, Number(date.slice(-4))),
      evidence: 'EFTA, EEA enlargement. Provisional application from ' + date + '.',
    };
  }
  if (category === 'eu_korea' && iso3 === 'HRV') {
    return {
      year: pairYear(first, 2013),
      evidence:
        'Accession protocol, Article 9. Applied provisionally in May 2014 with effect from 1 July 2013.',
    };
  }
  return { year: first };
}
