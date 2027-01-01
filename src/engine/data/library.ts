/** Loads the files of public/data once each and gives them the shape of the contract. */
import { SUMMARY_INDICATORS, WORLD, type Country, type Fact, type FactKey } from '../../contract';
import type {
  AllCountriesFile,
  CountryFile,
  LibraryFile,
  PackedCountry,
  PackedEffect,
  PackedEpisode,
  PackedRecord,
} from '../files';
import { ALL_COUNTRIES } from '../files';
import type { PackedTie } from '../ties';

/** Gets a file below public/data. */
export type Load = (path: string) => Promise<unknown>;

export interface Library {
  /** Every country that can run, WORLD first. */
  list(): Promise<readonly PackedCountry[]>;
  country(iso3: string): Promise<Country>;
  /** Every country that can run, without WORLD, in the order of the list. One file, because one of 180 that fails ends a world run. */
  all(): Promise<readonly Country[]>;
  effects(): Promise<readonly PackedEffect[]>;
  /** Groups of effects that are likely wrong together, for the ranges. */
  ties(): Promise<readonly PackedTie[]>;
  episodes(): Promise<readonly PackedEpisode[]>;
  records(iso3: string): Promise<Readonly<Record<FactKey, PackedRecord>>>;
  sources(): Promise<LibraryFile>;
}

export function openLibrary(load: Load): Library {
  const files = new Map<string, Promise<unknown>>();
  const get = <T>(path: string): Promise<T> => {
    const found = files.get(path) ?? load(path);
    files.set(path, found);
    // A failed download may work the next time.
    found.catch(() => files.delete(path));
    return found as Promise<T>;
  };
  const countries = new Map<string, Promise<Country>>();
  // Successive edits to a story combine the same large tables.
  let together: Promise<readonly Country[]> | undefined;
  const list = async (): Promise<readonly PackedCountry[]> => {
    const all = await get<PackedCountry[]>('countries.json');
    return all.filter(canRun).sort((a, b) => Number(b.iso3 === WORLD) - Number(a.iso3 === WORLD));
  };
  const open = async (iso3: string): Promise<Country> => {
    const [all, own, world] = await Promise.all([
      get<PackedCountry[]>('countries.json'),
      get<CountryFile>(`country/${iso3}.json`),
      get<CountryFile>(`country/${WORLD}.json`),
    ]);
    const found = all.find(one => one.iso3 === iso3);
    if (found === undefined) {
      throw new Error(`No country with the code ${iso3}`);
    }
    return toCountry(found, withShared(own, world));
  };
  return {
    list,
    country: iso3 => {
      const found = countries.get(iso3) ?? open(iso3);
      countries.set(iso3, found);
      found.catch(() => countries.delete(iso3));
      return found;
    },
    all: () => {
      together ??= Promise.all([list(), get<AllCountriesFile>(ALL_COUNTRIES)])
        .then(([places, files]) =>
          places
            .filter(({ iso3 }) => iso3 !== WORLD)
            .map(one => toCountry(one, withShared(files[one.iso3]!, files[WORLD]!))),
        )
        .catch((error: unknown) => {
          together = undefined;
          throw error;
        });
      return together;
    },
    effects: () => get('effects.json'),
    ties: () => get('ties.json'),
    episodes: () => get('episodes.json'),
    records: async iso3 => {
      const [own, world] = await Promise.all([
        get<Readonly<Record<FactKey, PackedRecord>>>(`records/${iso3}.json`),
        get<Readonly<Record<FactKey, PackedRecord>>>(`records/${WORLD}.json`),
      ]);
      return withShared(own, world);
    },
    sources: () => get('library.json'),
  };
}

/** Tables too large to repeat for every country. Who has none of its own uses the one of WORLD, which is marked as estimated. */
const SHARED = ['sector_inputs', 'automation_exposure', 'robot_exposure'];

/**
 * Numbers by kind of business that few countries count, for places that close (closingOf.ts). Each kind stands alone, so a country keeps
 * those it has and borrows the others, one by one.
 */
export const LENT: ReadonlySet<string> = new Set([
  'employers_closing',
  'closings_for_money',
  'cash_months',
  'business_lease_years',
  'company_cost_rent',
  'company_cost_interest',
  'own_business_start_work',
]);

/** What a country lacks of the shared tables and of the lent numbers, from the same kind of file of WORLD. */
export function withShared<T>(
  own: Readonly<Record<FactKey, T>>,
  world: Readonly<Record<FactKey, T>>,
): Readonly<Record<FactKey, T>> {
  const lacking = new Set(SHARED);
  for (const key in own) {
    lacking.delete(tableOf(key));
  }
  let all: Record<FactKey, T> | undefined;
  for (const key in world) {
    const table = tableOf(key);
    if (lacking.has(table) || (LENT.has(table) && !(key in own))) {
      all ??= { ...own };
      all[key] = world[key]!;
    }
  }
  return all ?? own;
}

/** Indicator shared by the app and model packer. A scalar has no category separator. */
export const tableOf = (key: FactKey): string => {
  const end = key.indexOf(':');
  return end < 0 ? key : key.slice(0, end);
};

/** No country has none of these. Where a publisher says 0 it has no figure, as the World Bank for Venezuela. */
const NEVER_ZERO: ReadonlySet<FactKey> = new Set([
  'workforce',
  'employment',
  'gdp',
  'labour_share',
  'average_pay',
  'household_consumption',
  'government_consumption',
  'investment',
]);

const canRun = ({ facts }: PackedCountry): boolean => 'workforce' in facts;

/** In one pass, since all countries together have some hundred thousand facts, and nothing can start before they are read. */
function toCountry(packed: PackedCountry, file: CountryFile): Country {
  const known: Record<FactKey, Fact> = {};
  for (const key in file) {
    const [value, year, quality, counts] = file[key]!;
    if (value !== 0 || !NEVER_ZERO.has(key)) {
      known[key] = counts ? { value, year, quality, counts } : { value, year, quality };
    }
  }
  const { iso3, name, region, incomeLevel, detail } = packed;
  if (!canRun(packed)) {
    return { iso3, name, region, incomeLevel, detail, cannotRun: true, facts: known };
  }
  return { iso3, name, region, incomeLevel, detail, facts: known };
}

/** The same country with only the facts of the overview. */
export function summaryOf(country: Country): Country {
  const wanted: readonly string[] = SUMMARY_INDICATORS;
  return {
    ...country,
    facts: Object.fromEntries(
      Object.entries(country.facts).filter(([key]) => wanted.includes(key.split(':')[0]!)),
    ),
  };
}

export function summaryFrom(packed: PackedCountry): Country {
  return summaryOf(toCountry(packed, packed.facts));
}
