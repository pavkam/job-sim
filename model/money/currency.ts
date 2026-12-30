/**
 * Money and the banks that decide about it. A currency is an object with its facts and its rule: it tells the engine how it works in
 * the country that uses it, so the engine never asks which kind it is.
 */
import * as engine from '../../src/engine/model/currency';
import type { Code } from '../kit/names';
import {
  estimated,
  lent,
  measured,
  share,
  wordsAt,
  type Known,
  type Method,
  type Place,
} from '../kit/number';
import { anchorCurrency, monetaryRegime, policyRateCurrency } from '../methods';

export interface CentralBank {
  /** Needed where other countries follow it. */
  readonly name?: string;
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
/** How a source speaks of one country, where it has a line for each. */
const inCountry = (place: Place, country: Code): Place => ({
  ...place,
  at: wordsAt(place.at, country),
  note: wordsAt(place.note, country),
});
const theBank = ({ name, bank }: Currency): string => {
  if (bank.name === undefined) {
    throw new Error(`Others follow the bank of ${the(name)}, so it needs its name`);
  }
  return the(bank.name);
};
const regimeOf = (kind: string, seen: Place, judgedBy?: Method) => ({
  [`monetary_regime:${kind}`]: judgedBy
    ? estimated(share(1), judgedBy, seen)
    : measured(share(1), seen, monetaryRegime),
});
const bankOf = ({ rate, target }: CentralBank) => ({
  ...(rate && { policy_rate: rate }),
  ...(target && { inflation_target: target }),
});
const factsOf = (kind: string, seen: Place, bank: CentralBank) => ({
  ...regimeOf(kind, seen),
  ...bankOf(bank),
});

/** Its price is set by the market, and its bank decides for one country: it leans against inflation and lost sales there. */
export const floatingCurrency = (own: {
  readonly name: string;
  readonly code?: string;
  /** Without a rate that anybody publishes, the rate stays as it is. */
  readonly bank: CentralBank;
  /** Where it says that the currency floats. */
  readonly seen: Place;
  /** How we came to say so, where nobody publishes it. */
  readonly judgedBy?: Method;
}): Currency => ({
  ...own,
  usedIn: () =>
    own.bank.rate ? engine.ownCurrency(own.bank.rate.value, own.code) : engine.stillMoney,
  facts: () => ({
    ...regimeOf('target|none|none', own.seen, own.judgedBy),
    ...bankOf(own.bank),
  }),
});

/** What the members of a union say of the money that they share. */
interface Shared {
  readonly name: string;
  /** The union, as the IMF names it. */
  readonly union: string;
  /** Each member's part of the GDP of all. */
  readonly members: Known<'share', Readonly<Partial<Record<Code, number>>>>;
  /** Where it says that they share it, with a line for each member. */
  readonly seen: Place;
  /** Members of which another source knows more. */
  readonly seenElsewhere?: Readonly<Partial<Record<Code, Place>>>;
}
const factsOfMember = (own: Shared, held: string, bank: CentralBank, country: Code) => ({
  ...factsOf(
    `union|${held}|${own.union}`,
    own.seenElsewhere?.[country] ?? inCountry(own.seen, country),
    bank,
  ),
  union_gdp_weight: own.members.cell(country),
});
const weightOf = (own: Shared, country: Code): number => {
  const weight = own.members.value[country];
  if (weight === undefined) {
    throw new Error(`${country} is no member of ${the(own.name)}`);
  }
  return weight;
};

/** Several countries share it. Its bank looks at all members together, each by its part of their GDP. */
export const sharedCurrency = (
  own: Shared & {
    readonly code: string;
    readonly bank: CentralBank & { readonly name: string; readonly rate: Known<'share'> };
  },
): Currency => ({
  name: own.name,
  code: own.code,
  bank: own.bank,
  usedIn: country =>
    engine.sharedCurrency(
      own.bank.rate.value,
      weightOf(own, country),
      { decidedBy: the(own.bank.name), members: the(own.name) },
      own.code,
    ),
  facts: country => factsOfMember(own, 'none', own.bank, country),
});

const codeOf = ({ name, code }: Currency): string => {
  if (code === undefined) {
    throw new Error(`Others hold on to ${the(name)}, so it needs its code`);
  }
  return code;
};

/** Several countries share it, and their bank holds it to other money. So it follows that money's bank and can't look at its members. */
export const sharedPeggedCurrency = (
  own: Shared & { readonly to: Currency; readonly bank: CentralBank },
): Currency => ({
  name: own.name,
  bank: own.bank,
  usedIn: country => {
    weightOf(own, country);
    return engine.followingCurrency(
      'peg',
      own.bank.rate?.value,
      { decidedBy: theBank(own.to), members: the(own.name) },
      { follows: codeOf(own.to) },
    );
  },
  facts: country => factsOfMember(own, codeOf(own.to), own.bank, country),
});

/** The IMF's list says "other" for money that few hold on to. Then the price itself shows which one it is. */
const heldTo = (money: Currency, price: Place | undefined) => ({
  word: price ? 'other' : codeOf(money),
  shown: price && {
    [`anchor_currency:${codeOf(money)}`]: measured(share(1), price, anchorCurrency),
  },
});

/** Held to other money at a fixed price, so its bank has to follow the bank of that money and can't answer a slump at home. */
export const peggedCurrency = (own: {
  readonly name: string;
  readonly code?: string;
  /** The money it is held to, or several together. */
  readonly to: Currency | 'a basket';
  readonly bank: CentralBank;
  readonly seen: Place;
  /** Where its price shows which money it is held to, if the IMF doesn't say. */
  readonly price?: Place;
}): Currency => {
  const { to, seen, bank } = own;
  const code = own.code !== undefined && { code: own.code };
  // A bank without a name is one that nobody can follow: it holds on to others itself.
  const leads = to !== 'a basket' && to.bank.name !== undefined;
  return {
    name: own.name,
    ...code,
    bank,
    usedIn: () =>
      engine.followingCurrency('peg', bank.rate?.value, leads ? { decidedBy: theBank(to) } : {}, {
        ...(leads && { follows: codeOf(to) }),
        ...code,
      }),
    facts: () => {
      const { word, shown } =
        to === 'a basket' ? { word: 'composite', shown: undefined } : heldTo(to, own.price);
      return { ...factsOf(`peg|${word}|none`, seen, bank), ...shown };
    },
  };
};

/** Steered against several currencies together. Its bank follows them and can't answer a slump at home. */
export const basketCurrency = (own: {
  readonly name: string;
  readonly code?: string;
  readonly bank: CentralBank;
  readonly seen: Place;
}): Currency => ({
  ...own,
  usedIn: () => engine.followingCurrency('basket', own.bank.rate?.value, {}),
  facts: () => factsOf('basket|composite|none', own.seen, own.bank),
});

/** Nothing is known of how its bank decides, so its rate stays as it is. */
export const stillCurrency = (own: {
  readonly name: string;
  readonly bank: CentralBank;
  /** Left out where the IMF doesn't list it. */
  readonly seen?: Place;
}): Currency => ({
  ...own,
  usedIn: () => engine.stillMoney,
  facts: () => ({
    ...(own.seen && regimeOf('none|none|none', own.seen)),
    ...bankOf(own.bank),
  }),
});

/** The rate of the money that people pay with here, as a fact of this country. */
const lentBy = ({ name }: Currency, rate: Known<'share'>): Known<'share'> =>
  lent(
    rate,
    `People here pay with ${the(name)}, so this is the rate of the bank that issues it.`,
    policyRateCurrency,
  );

/** Another country's money, used here as if it were one's own. Its rate comes along, and its bank doesn't look at this country. */
export const foreignMoney = (money: Currency, seen: Place, price?: Place): Currency => ({
  ...money,
  usedIn: () =>
    engine.followingCurrency(
      'dollarised',
      money.bank.rate?.value,
      {
        decidedBy: theBank(money),
        members: the(money.name),
      },
      { follows: codeOf(money), paysIn: codeOf(money) },
    ),
  facts: () => ({
    ...factsOf(`dollarised|${heldTo(money, price).word}|none`, seen, {
      ...(money.bank.rate && { rate: lentBy(money, money.bank.rate) }),
    }),
    ...heldTo(money, price).shown,
  }),
});
