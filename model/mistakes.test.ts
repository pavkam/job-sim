/**
 * Mistakes that must not compile. The type check fails here as soon as one of them gets through, so this file guards the types
 * themselves. The tests below hold what types can't see.
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { INDICATORS } from '../src/contract';
import * as world from './countries';
import { countryModel, type Country, type CountrySaid } from './kit/country';
import { estimatedBy } from './kit/estimate';
import * as names from './kit/names';
import {
  assumption,
  dollarsAYear,
  estimated,
  joined,
  measured,
  notStated,
  ofGdp,
  people,
  share,
  source,
  statistic,
  type Known,
} from './kit/number';
import { gapMedianPeers } from './methods';
import { factsOf } from './pack';
import * as sources from './sources';
import { normalTaxation } from './taxation/normal';

const { brazil } = world;
const ROOT = join(import.meta.dirname, '..');
const { worldBank } = sources;
const here = worldBank.at('A.CODE', 2025);
const crowd = measured(people(200), here);
const part = measured(share(0.5), here);
const money = measured(dollarsAYear(8000), here);
const tenths = measured(share({ d1: 0.4, d2: 0.6 }), here);

export const mistakes = [
  // @ts-expect-error A plain number says neither its unit nor its source.
  (): Country['work'] => ({ ...brazil.work, unemployed: 0.05 }),
  // @ts-expect-error GDP is not a share of people.
  (): Country['work'] => ({ ...brazil.work, unemployed: measured(ofGdp(0.05), here) }),
  // @ts-expect-error An estimate says how it was made.
  () => estimated(share(0.05), here),
  // @ts-expect-error There is no such fact.
  (): Country['crime'] => ({ ...brazil.crime, robberies: measured(share(0.05), here) }),
  // @ts-expect-error A misspelled tenth.
  () => measured(share({ d1: 0.4, d22: 0.6 }), here),
  () =>
    // @ts-expect-error Two taxes alone are not all the taxes.
    normalTaxation.adjusted({ brings: measured(ofGdp({ income: 0.1, social: 0.1 }), here) }),
  () =>
    normalTaxation.adjusted({
      // @ts-expect-error Two places together still leave out most taxes.
      brings: joined(
        measured(ofGdp({ income: 0.1 }), here),
        measured(ofGdp({ social: 0.1 }), here),
      ),
    }),
  // @ts-expect-error A number put together by hand has no seal, however complete it looks.
  (): Known<'share'> => ({ ...part }),
  // @ts-expect-error A bare number has no unit and no source.
  () => crowd.multiply(0.5),
  // @ts-expect-error Dollars and people don't add up.
  () => money.plus(crowd),
  // @ts-expect-error People times people are nothing.
  () => crowd.multiply(crowd),
  // @ts-expect-error A table is many numbers: take one with cell().
  () => tenths.multiply(part),
  // @ts-expect-error A statistic says its error, or that its source states none.
  () => statistic(share(0.05), here, 'Share of people'),
  // @ts-expect-error Nobody else can state the error of our own assumption.
  () => assumption(share(0.05), notStated, 'We think so'),
  // @ts-expect-error An assumption says why.
  () => assumption(share(0.05), 0.01),
  (): Known<'people'> =>
    // @ts-expect-error People divided by people are a share.
    crowd.divide(crowd),
  // @ts-expect-error A source that isn't in the register.
  () => measured(share(0.05), { source: worldBank, at: 'A.CODE', year: 2025 }),
  // This one is worked out, so it compiles.
  (): Pick<CountrySaid<'BRA'>['state'], 'trusted'> => ({ trusted: estimatedBy(gapMedianPeers) }),
  // @ts-expect-error Nobody has worked out how large a fund the state of Brazil owns.
  (): Pick<CountrySaid<'BRA'>['state'], 'fund'> => ({ fund: estimatedBy(gapMedianPeers) }),
  // @ts-expect-error A country has to say more than its name.
  () => countryModel({ name: 'France', code: 'FRA' }),
];

describe('what types don’t see', () => {
  it('keeps a register of sources: each once, opened on a day, at an address', () => {
    const all = Object.values(sources);
    const today = new Date().toISOString().slice(0, 10);
    const wrong = all.filter(({ url, read }) => {
      const found = /^https?:/.test(url) ? URL.canParse(url) : existsSync(join(ROOT, url));
      return !found || read < '2026-12-01' || read > today;
    });
    expect(wrong.map(({ title }) => title)).toEqual([]);
  });

  it('takes no number of ours for a published one, no day and no year that is none', () => {
    expect(() => measured(share(0.5), sources.teamModel.at('A rule', 2025))).toThrow(/is ours/);
    expect(() => worldBank.at('A.CODE', 20.25)).toThrow(/is no year/);
    expect(() => source({ ...worldBank, read: '2026-02-30' })).toThrow(/the day it was read/);
  });

  it('names every row and column of the large tables as the world does', () => {
    const AXES: Readonly<Record<string, readonly string[]>> = {
      group: names.GROUPS,
      occupation: names.OCCUPATIONS,
      sector: names.INDUSTRIES,
      band: names.TENTHS,
      spending: names.SPENDINGS,
      country: [...names.CODES, 'other'],
    };
    const by = new Map(INDICATORS.map(one => [one.id as string, one.by.split('|')]));
    for (const country of Object.values(world)) {
      const wrong = [...factsOf(country).keys()].filter(key => {
        const [indicator = '', category = ''] = key.split(':');
        return category
          .split('|')
          .some((name, k) => AXES[by.get(indicator)?.[k] ?? '']?.includes(name) === false);
      });
      expect(wrong, country.name).toEqual([]);
    }
  });

  // Seconds depend on what else the computer does, so the budget counts work. Everything takes about 20 seconds. The memory grows with
  // the numbers themselves (the checks added 0.4 GB), the types put together grow when a type of the kit becomes too clever. What it says it
  // used also counts what it hadn't cleared away yet, and swings by 0.3 GB. So it gets 2 GB and ends with an error if it needs more.
  it('checks within its budget: 6 million types put together and 2 GB', () => {
    const said = execFileSync(
      process.execPath,
      [
        '--max-old-space-size=2000',
        'node_modules/typescript/bin/tsc',
        '-p',
        'tsconfig.model.json',
        '--noEmit',
        '--incremental',
        'false',
        '--extendedDiagnostics',
      ],
      { cwd: ROOT, encoding: 'utf8' },
    );
    const of = (name: string): number =>
      Number(new RegExp(`${name}:\\s+([\\d.]+)`).exec(said)?.[1] ?? Number.NaN);
    expect(of('Instantiations')).toBeLessThan(6_000_000);
  });
});
