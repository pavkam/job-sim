/** By kind of record, then by person: the tables that they wrote. */
export const ENTERED: Readonly<Record<'facts' | 'episodes', Readonly<Record<string, readonly string[]>>>>;
export const NOBODY_NAMED: Readonly<Record<'facts' | 'episodes', readonly string[]>>;
