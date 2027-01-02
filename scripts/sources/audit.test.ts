import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { expect, test } from 'vitest';
import { addresses, actualRoutes, recordsBySource, audit } from './audit.mjs';
import { series, serviceOf } from './series.ts';
import { accessNote } from '../../src/sources/availability.ts';
import register from './access-2027-01-01.json';

const database = () => new DatabaseSync('data/build/job-shock.sqlite', { readOnly: true });

test('one observation per use even if two sources support an effect, with historical checks separate', () => {
  const db = new DatabaseSync(':memory:');
  try {
    db.exec(`
      CREATE TABLE facts(source_id); CREATE TABLE episodes(source_id); CREATE TABLE errors(source_id);
      CREATE TABLE checks(second_source_id); CREATE TABLE episode_checks(second_source_id);
      CREATE TABLE effects(source_ids,effect_id); CREATE TABLE ties(source_ids,effect_id);
      INSERT INTO effects VALUES ('a|b','cost'), ('a','cost');
      INSERT INTO facts VALUES ('a'),('a'),('b'); INSERT INTO errors VALUES ('b');
      INSERT INTO episodes VALUES ('b'); INSERT INTO checks VALUES ('a'),('a');
      INSERT INTO episode_checks VALUES ('b'); INSERT INTO ties VALUES ('b;a','cost');
    `);
    expect(recordsBySource(db)(['a', 'b', 'a'])).toEqual({
      sources: 2,
      facts: 3,
      episodes: 1,
      checks: 2,
      episodeChecks: 1,
      errors: 1,
      effects: 2,
      effectIds: 1,
      ties: 1,
    });
  } finally {
    db.close();
  }
});

test('separate a literal prefix from a resolved request on a shared site and follow its redirect', () => {
  const db = database();
  try {
    const bank = 'https://api.worldbank.org/v2/country/all/indicator/';
    const links = addresses(
      [{ source_id: 'other', url: bank + 'another' }],
      [['workplaces.mjs', "const a = '" + bank + "' + code;"]],
    );
    expect(links.get(bank)?.prefix).toBe(true);
    const item = {
      url: bank + 'IT.NET.USER.ZS?token=secret&date=2019:2025',
      at: '2027-01-01',
      stage: 'data' as const,
      state: 'redirect',
      script: 'workplaces.mjs',
      status: 302,
    };
    const to = 'https://example.net/release?signature=hidden';
    const rows = actualRoutes(
      [
        { ...item, to },
        { ...item, url: to, state: 'response', status: 200 },
      ],
      links,
      recordsBySource(db),
    );
    expect(rows.map(r => r.ids)).toEqual([['wb_internet'], ['wb_internet']]);
    expect(JSON.stringify(rows)).not.toMatch(/secret|hidden/);
    expect(rows[0]?.url).toContain('date=2019%3A2025');
    expect(rows[1]?.usage.facts).toBeGreaterThan(0);
  } finally {
    db.close();
  }
});

test('the dated register retains the affected paths while live totals are counted from the release', () => {
  expect(Object.keys(register)).toHaveLength(76);
  expect(new Set(Object.values(register).flatMap(r => r.paths)).size).toBe(209);
  const db = database();
  try {
    const { supplied, current } = audit(db, []);
    const rows = db
      .prepare("SELECT source_id AS id,url FROM sources WHERE url LIKE 'http%'")
      .all() as { id: string; url: string }[];
    const held = rows.filter(s =>
      ['ilostat.ilo.org', 'data.worldbank.org', 'databank.worldbank.org'].includes(
        new URL(s.url).hostname,
      ),
    );
    expect(held.filter(r => !series.has(r.id))).toEqual([]);
    expect(current.services.sources).toBe(held.length);
    expect(supplied.map(s => s.id).filter(Boolean)).toContain('ssb_loan_rates');
    expect(supplied.find(s => s.id === 'pwt_110')?.usage.facts).toBeGreaterThan(0);
    for (const s of rows.filter(r =>
      ['portal.census.gov', 'www.legislation.gov.uk'].includes(new URL(r.url).hostname),
    )) {
      expect(accessNote(s)).toMatch(/1 January 2027/);
    }
  } finally {
    db.close();
  }
});

test('the data service is separate from the definition and outside providers keep their credit', () => {
  for (const [id, { codes, loaders }] of series) {
    const paths = loaders.map(name => readFileSync('scripts/data/' + name, 'utf8'));
    expect(codes.length).toBeGreaterThan(0);
    for (const path of paths) {
      expect(path, id).toMatch(/api\.worldbank\.org|rplumber\.ilo\.org/);
    }
  }
  expect(serviceOf('wb_wdi_unido_food')?.rights).toContain('UNIDO');
  expect(serviceOf('ilostat_status_kind')?.codes).toContain('EMP_TEMP_SEX_STE_EC2_NB_A');
  expect(serviceOf('wb_public_debt_currency')?.service).toContain('/sources/20/');
  expect(serviceOf('wb_wdi_nga_remittances')?.archived).toBe(true);
  expect(serviceOf('worldbank_wdi_via_data360')?.archived).toBe(true);
});
