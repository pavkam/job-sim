/** Invented countries for tests, so that they need neither files nor a worker. Never shown in the app. */
import {
  BAND_IDS,
  factKey,
  WORLD,
  type Country,
  type Fact,
  type FactKey,
  type Run,
  type Scenario,
} from '../contract';
import { automationCost } from '../../model/effects/automationCost';
import { bankRescues } from '../../model/effects/bankRescues';
import { costsTechnology } from '../../model/effects/costsTechnology';
import { debtAbroad } from '../../model/effects/debtAbroad';
import { debtService } from '../../model/effects/debtService';
import { earlyExit } from '../../model/effects/earlyExit';
import { economyCapitalCost } from '../../model/effects/economyCapitalCost';
import { economyRents } from '../../model/effects/economyRents';
import { effects } from '../../model/effects/effects';
import { infantDeaths } from '../../model/effects/infantDeaths';
import { informalAbsorption } from '../../model/effects/informalAbsorption';
import { informalPay } from '../../model/effects/informalPay';
import { labourBuilding } from '../../model/effects/labourBuilding';
import { labourBuys } from '../../model/effects/labourBuys';
import { labourCapital } from '../../model/effects/labourCapital';
import { labourLongrun } from '../../model/effects/labourLongrun';
import { labourSpending } from '../../model/effects/labourSpending';
import { labourWorry } from '../../model/effects/labourWorry';
import { model } from '../../model/effects/model';
import { money } from '../../model/effects/money';
import { nonwork } from '../../model/effects/nonwork';
import { profitsAbroad } from '../../model/effects/profitsAbroad';
import { profitsReceived } from '../../model/effects/profitsReceived';
import { rateGap } from '../../model/effects/rateGap';
import { spending } from '../../model/effects/spending';
import { spendingTiers } from '../../model/effects/spendingTiers';
import { commodityElasticities } from '../../model/effects/commodityElasticities';
import { tradePrices } from '../../model/effects/tradePrices';
import { packed } from '../../model/kit/effect';
import { withExampleFacts } from './exampleFacts';
import { ALL_COUNTRIES, type PackedCountry, type PackedEffect, type PackedFact } from './files';
import type { Port, PortEvents } from './client';
import { createHost, type Host } from './host';
import type { Response } from './messages';
import { simulate } from './model/run';
import type { Abroad } from './model/simulation';
import { TAXONOMY } from './taxonomy';

const NAMES: Readonly<Record<string, string>> = {
  [WORLD]: 'World',
  USA: 'United States',
  DEU: 'Germany',
  PRT: 'Portugal',
  ETH: 'Ethiopia',
};

/** As the build does it: a sourced effect replaces our own rule with the same ID. */
const sourced = [
  ...effects,
  ...money,
  ...bankRescues,
  ...labourSpending,
  ...labourWorry,
  ...spending,
  ...informalAbsorption,
  ...profitsAbroad,
  ...profitsReceived,
  ...informalPay,
  ...nonwork,
  ...labourBuys,
  ...labourCapital,
  ...labourLongrun,
  ...spendingTiers,
  ...infantDeaths,
  ...labourBuilding,
  ...costsTechnology,
  ...automationCost,
  ...debtService,
  ...earlyExit,
  ...tradePrices,
  ...commodityElasticities,
  ...rateGap,
  ...debtAbroad,
  ...economyRents,
  ...economyCapitalCost,
];
export const EXAMPLE_EFFECTS: readonly PackedEffect[] = [
  ...sourced,
  ...model.filter(own => !sourced.some(({ id }) => id === own.id)),
].map(packed);

export function exampleCountry(
  iso3: string,
  changes: Readonly<Record<FactKey, number>> = {},
): Country {
  const known: Record<FactKey, Fact> = {};
  const set = (key: FactKey, value: number): void => {
    known[key] = { value, year: 2025, quality: 'estimated' };
  };
  BAND_IDS.filter(id => id !== 'top1').forEach((id, k) => {
    set(factKey('wealth_share_by_band', id), (k + 1) / 55);
    set(factKey('tax_share_by_band', id), (k + 1) / 55);
  });
  Object.entries(changes).forEach(([key, value]) => set(key, value));
  return {
    iso3,
    name: NAMES[iso3] ?? iso3,
    region: 'Example region',
    incomeLevel: 'High income',
    detail: 'filled',
    facts: withExampleFacts(iso3, known),
  };
}

export function exampleRun(country: Country, scenario: Scenario, abroad?: Abroad): Run {
  return simulate(country, scenario, EXAMPLE_EFFECTS, TAXONOMY, abroad);
}

/** Stands in for the worker, whose side the test plays: it answers or breaks. */
export function examplePort(postMessage: Port['postMessage'] = () => undefined): {
  readonly port: Port;
  readonly answer: (response: Response) => void;
  readonly fail: (message: string) => void;
} {
  const listeners: { [Type in keyof PortEvents]?: (event: PortEvents[Type]) => void } = {};
  return {
    port: {
      postMessage,
      terminate: () => undefined,
      addEventListener: (type, listener) => {
        Object.assign(listeners, { [type]: listener });
      },
    },
    answer: data => listeners.message?.({ data }),
    fail: message => listeners.error?.({ message }),
  };
}

/** The whole engine over the invented countries. */
export function exampleHost(): Host {
  const pack = (iso3: string): PackedCountry => {
    const { facts, region, incomeLevel, name, detail } = exampleCountry(iso3);
    const packed = Object.entries(facts).map(([key, fact]): [string, PackedFact] => [
      key,
      [fact.value, fact.year, fact.quality],
    ]);
    return {
      iso3,
      name,
      region,
      incomeLevel,
      detail,
      facts: Object.fromEntries(packed),
    };
  };
  return createHost(path => {
    const iso3 = /([A-Z]{3})\.json$/.exec(path)?.[1] ?? '';
    const files: Readonly<Record<string, () => unknown>> = {
      'countries.json': () => Object.keys(NAMES).map(pack),
      'effects.json': () => EXAMPLE_EFFECTS,
      'ties.json': () => [],
      'library.json': () => ({ sources: {}, methods: {} }),
      [`country/${iso3}.json`]: () => pack(iso3).facts,
      [ALL_COUNTRIES]: () =>
        Object.fromEntries(Object.keys(NAMES).map(one => [one, pack(one).facts])),
      [`records/${iso3}.json`]: () => ({}),
    };
    const file = files[path];
    return file === undefined
      ? Promise.reject(new Error(`No file ${path}`))
      : Promise.resolve(file());
  });
}
