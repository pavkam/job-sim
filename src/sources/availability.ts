import type { SourceRecord } from '../contract/provenance';

import { publicationOnly } from '../provenance/publication';

// Result of the January review of the public links for reports, comparisons and legislation.
// These are separate from the services that supply the data. A later review must date its own evidence.
const REVIEWED: Readonly<Record<string, 'unknown' | 'page' | 'blocked'>> = {
  'archive.treasury.gov.za': 'page',
  'argaamplus.s3.amazonaws.com': 'unknown',
  'blmi.lmra.gov.bh': 'page',
  'bofip.impots.gouv.fr': 'unknown',
  'boi.org.il': 'page',
  'bou.or.ug': 'page',
  'cep.lse.ac.uk': 'page',
  'data.nber.org': 'blocked',
  'english.www.gov.cn': 'page',
  'eprints.lse.ac.uk': 'blocked',
  'fred.stlouisfed.org': 'unknown',
  'kpl.gov.la': 'page',
  'laws.e-gov.go.jp': 'page',
  'link.springer.com': 'page',
  'lmis.csb.gov.kw': 'page',
  'mpra.ub.uni-muenchen.de': 'blocked',
  'nsearchives.nseindia.com': 'page',
  'nstatdb.dgbas.gov.tw': 'page',
  'pib.gov.in': 'page',
  'portal.census.gov': 'page',
  'red-files-public.s3.amazonaws.com': 'unknown',
  'researchonline.lse.ac.uk': 'blocked',
  'sama.gov.sa': 'page',
  'sbu.edu.tr': 'page',
  'statdb.mol.gov.tw': 'unknown',
  'subsitio.bcu.gub.uy': 'unknown',
  'www.bb.org.bd': 'page',
  'www.bcu.gub.uy': 'unknown',
  'www.boz.zm': 'page',
  'www.cba.am': 'page',
  'www.cbc.gov.tw': 'page',
  'www.gov.pl': 'unknown',
  'www.ieom.fr': 'unknown',
  'www.legislation.gov.uk': 'unknown',
  'www.mma.gov.mv': 'blocked',
  'www.ndrc.gov.cn': 'unknown',
  'www.sas.upenn.edu': 'blocked',
};

export function accessNote(source: Pick<SourceRecord, 'url' | 'id'>): string | undefined {
  if (!URL.canParse(source.url)) {
    return undefined;
  }
  if (publicationOnly(source.url)) {
    return 'The Reserve Bank of India requires permission for links to its publications. We give the publication details here.';
  }
  const { hostname } = new URL(source.url);
  const review = 'On 1 January 2027';
  if (/(^|\.)imf\.org$/.test(hostname)) {
    return 'We kept the cited edition. Automated updates are on hold until the IMF authorises collection and reuse for that release.';
  }
  if (/^(?:data|databank)\.worldbank\.org$/.test(hostname) || hostname === 'ilostat.ilo.org') {
    return 'This link describes the series. The figures come from a separate data service.';
  }
  if (['pwt_110', 'pwt_1001', 'wiod_2016'].includes(source.id)) {
    return 'The file store blocks automatic downloads. A new check needs a permitted copy of the named release.';
  }
  if (
    [
      'ssb_loan_rates',
      'ssb_loans_by_fixation',
      'ssb_loans',
      'fao_farm_capital',
      'fao_rulis',
    ].includes(source.id)
  ) {
    return 'We could not confirm access to the data service on 1 January 2027. Earlier checks keep their original dates.';
  }
  if (/(^|\.)bls\.gov$/.test(hostname)) {
    return 'An automatic update was unavailable on 1 January 2027. A new check needs a permitted copy of the release.';
  }
  switch (REVIEWED[hostname]) {
    case 'blocked':
      return (
        review + ' this site barred automatic reading. The citation refers to the earlier reading.'
      );
    case 'unknown':
      return (
        review +
        ' we could not read this site’s access rules. The original reading date still applies.'
      );
    case 'page':
      return (
        review +
        ' the site returned a web page in place of its access rules. We could not verify the link again.'
      );
    default:
      return undefined;
  }
}
