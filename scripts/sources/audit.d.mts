import type { DatabaseSync } from 'node:sqlite';
import type { Decision } from '../data/lib/download.mjs';
type Link = { ids: Set<string>; scripts: Set<string>; prefix: boolean };
type Totals = {
  sources: number;
  facts: number;
  episodes: number;
  checks: number;
  episodeChecks: number;
  errors: number;
  effects: number;
  effectIds: number;
  ties: number;
};
export function addresses(
  sources: { source_id: string; url: string }[],
  files: [string, string][],
): Map<string, Link>;
export function actualRoutes(
  events: Decision[],
  links: Map<string, Link>,
  impact: (ids: Iterable<string>) => Totals,
): (Decision & { ids: string[]; usage: Totals })[];
export function recordsBySource(db: DatabaseSync): (ids: Iterable<string>) => Totals;
export function audit(
  db: DatabaseSync,
  files: [string, string][],
): {
  current: { held: Totals; fund: Totals; services: Totals; labour: Totals };
  supplied: { id?: string; usage: Totals }[];
};
