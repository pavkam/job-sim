/** The Reserve Bank requires prior permission for internal links. */
export function publicationOnly(url: string): boolean {
  return URL.canParse(url) && /(^|\.)rbi\.org\.in\.?$/.test(new URL(url).hostname);
}
