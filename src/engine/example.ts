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
import effectsCsv from '../../data/effects/effects.csv?raw';
import modelCsv from '../../data/effects/model.csv?raw';
import moneyCsv from '../../data/effects/money.csv?raw';
import bankRescuesCsv from '../../data/effects/bank_rescues.csv?raw';
import labourSpendingCsv from '../../data/effects/labour_spending.csv?raw';
import labourWorryCsv from '../../data/effects/labour_worry.csv?raw';
import spendingCsv from '../../data/effects/spending.csv?raw';
import informalCsv from '../../data/effects/informal_absorption.csv?raw';
import profitsAbroadCsv from '../../data/effects/profits_abroad.csv?raw';
import profitsReceivedCsv from '../../data/effects/profits_received.csv?raw';
import informalPayCsv from '../../data/effects/informal_pay.csv?raw';
import nonworkCsv from '../../data/effects/nonwork.csv?raw';
import labourBuysCsv from '../../data/effects/labour_buys.csv?raw';
import labourCapitalCsv from '../../data/effects/labour_capital.csv?raw';
import labourLongrunCsv from '../../data/effects/labour_longrun.csv?raw';
import spendingTiersCsv from '../../data/effects/spending_tiers.csv?raw';
import infantDeathsCsv from '../../data/effects/infant_deaths.csv?raw';
import labourBuildingCsv from '../../data/effects/labour_building.csv?raw';
import costsCsv from '../../data/effects/costs_technology.csv?raw';
import automationCsv from '../../data/effects/automation_cost.csv?raw';
import debtServiceCsv from '../../data/effects/debt_service.csv?raw';
import earlyExitCsv from '../../data/effects/early_exit.csv?raw';
import tradePricesCsv from '../../data/effects/trade_prices.csv?raw';
import rateGapCsv from '../../data/effects/rate_gap.csv?raw';
import debtAbroadCsv from '../../data/effects/debt_abroad.csv?raw';
import rentsCsv from '../../data/effects/economy_rents.csv?raw';
import { parseCsv } from './csv';
import { withExampleFacts } from './exampleFacts';
import {
  ALL_COUNTRIES,
  toEffect,
  type PackedCountry,
  type PackedEffect,
  type PackedFact,
} from './files';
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
  ...parseCsv(effectsCsv),
  ...parseCsv(moneyCsv),
  ...parseCsv(spendingCsv),
  ...parseCsv(labourSpendingCsv),
  ...parseCsv(labourWorryCsv),
  ...parseCsv(bankRescuesCsv),
  ...parseCsv(informalCsv),
  ...parseCsv(profitsAbroadCsv),
  ...parseCsv(profitsReceivedCsv),
  ...parseCsv(informalPayCsv),
  ...parseCsv(nonworkCsv),
  ...parseCsv(labourBuysCsv),
  ...parseCsv(infantDeathsCsv),
  ...parseCsv(labourBuildingCsv),
  ...parseCsv(costsCsv),
  ...parseCsv(automationCsv),
  ...parseCsv(debtServiceCsv),
  ...parseCsv(tradePricesCsv),
  ...parseCsv(rateGapCsv),
  ...parseCsv(debtAbroadCsv),
  ...parseCsv(labourCapitalCsv),
  ...parseCsv(labourLongrunCsv),
  ...parseCsv(earlyExitCsv),
  ...parseCsv(rentsCsv),
  ...parseCsv(spendingTiersCsv),
].map(toEffect);
export const EXAMPLE_EFFECTS: readonly PackedEffect[] = [
  ...sourced,
  ...parseCsv(modelCsv)
    .map(toEffect)
    .filter(own => !sourced.some(({ id }) => id === own.id)),
];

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
