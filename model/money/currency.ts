/**
 * Money and the banks that decide about it. A currency is an object with its facts and its rule: it tells the engine how it works in
 * the country that uses it, so the engine never asks which kind it is.
 */
import * as engine from '../../src/engine/model/currency';
import type { Code } from '../kit/names';
import { measured, share, type Known, type Place } from '../kit/number';
import { monetaryRegime, policyRateCurrency } from '../methods';

export interface CentralBank {
  readonly name: string;
  readonly rate?: Known<'share'>;
  /** The rise of prices it aims at, a year. */
  readonly target?: Known<'share'>;
}
/** Money, and how it works where it is used. */
export interface Currency {
  readonly name: string;
  /** As traders write it: USD. Needed where others hold on to it or use it. */
  readonly code?: string;
  readonly bank: CentralBank;
  /** Its rule in a country, for the engine. */
  readonly usedIn: (country: Code) => engine.Currency;
  /** The same as facts, by the names the app still reads them by. */
  readonly facts: (country: Code) => Readonly<Record<string, Known<'share'>>>;
}
const the = (name: string) => `the ${name}`;
const rateOf = ({ rate }: { readonly rate: Known<'share'> }): number => rate.value;
const factsOf = (kind: string, seen: Place, { rate, target }: CentralBank) => ({
  [`monetary_regime:${kind}`]: measured(share(1), seen, monetaryRegime),
  ...(rate && { policy_rate: rate }),
  ...(target && { inflation_target: target }),
});

/** Its price is set by the market, and its bank decides for one country: it leans against inflation and lost sales there. */
export const floatingCurrency = (own: {
  readonly name: string;
  readonly code?: string;
  readonly bank: CentralBank & { readonly rate: Known<'share'> };
  /** Where it says that the currency floats. */
  readonly seen: Place;
}): Currency => ({
  ...own,
  usedIn: () => engine.ownCurrency(rateOf(own.bank), own.code),
  facts: () => factsOf('target|none|none', own.seen, own.bank),
});

/** Several countries share it. Its bank looks at all members together, each by its part of their GDP. */
export const sharedCurrency = (own: {
  readonly name: string;
  readonly code: string;
  /** The union, as the IMF names it. */
  readonly union: string;
  readonly bank: CentralBank & { readonly rate: Known<'share'> };
  readonly members: Known<'share', Readonly<Partial<Record<Code, number>>>>;
  readonly seen: Place;
}): Currency => {
  const weightOf = (country: Code): number => {
    const weight = own.members.value[country];
    if (weight === undefined) {
      throw new Error(`${country} is no member of ${the(own.name)}`);
    }
    return weight;
  };
  return {
    name: own.name,
    code: own.code,
    bank: own.bank,
    usedIn: country =>
      engine.sharedCurrency(
        rateOf(own.bank),
        weightOf(country),
        {
          decidedBy: the(own.bank.name),
          members: the(own.name),
        },
        own.code,
      ),
    facts: country => ({
      ...factsOf(`union|none|${own.union}`, own.seen, own.bank),
      union_gdp_weight: {
        unit: 'share',
        value: weightOf(country),
        parts: own.members.parts.map(part => ({ ...part, value: weightOf(country) })),
      },
    }),
  };
};

const codeOf = ({ name, code }: Currency): string => {
  if (code === undefined) {
    throw new Error(`Others hold on to ${the(name)}, so it needs its code`);
  }
  return code;
};

/** Held to other money at a fixed price, so its bank has to follow the bank of that money and can't answer a slump at home. */
export const peggedCurrency = (own: {
  readonly name: string;
  readonly to: Currency;
  readonly bank: CentralBank;
  readonly seen: Place;
}): Currency => ({
  name: own.name,
  bank: own.bank,
  usedIn: () =>
    engine.followingCurrency(
      'peg',
      own.bank.rate?.value,
      { decidedBy: the(own.to.bank.name) },
      { follows: codeOf(own.to) },
    ),
  facts: () => factsOf(`peg|${codeOf(own.to)}|none`, own.seen, own.bank),
});

/** The rate of the money that people pay with here, as a fact of this country. */
const lentBy = ({ name }: Currency, rate: Known<'share'>): Known<'share'> => ({
  ...rate,
  parts: rate.parts.map(part => ({
    ...part,
    from: {
      ...part.from,
      note: `People here pay with ${the(name)}, so this is the rate of the bank that issues it.`,
    },
    method: policyRateCurrency,
  })),
});

/** Another country's money, used here as if it were one's own. Its rate comes along, and its bank doesn't look at this country. */
export const foreignMoney = (money: Currency, seen: Place): Currency => ({
  ...money,
  usedIn: () =>
    engine.followingCurrency(
      'dollarised',
      money.bank.rate?.value,
      {
        decidedBy: the(money.bank.name),
        members: the(money.name),
      },
      { follows: codeOf(money) },
    ),
  facts: () =>
    factsOf(`dollarised|${codeOf(money)}|none`, seen, {
      name: money.bank.name,
      ...(money.bank.rate && { rate: lentBy(money, money.bank.rate) }),
    }),
});
