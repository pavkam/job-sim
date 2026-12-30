/** What the state's savings and stabilisation funds are worth, at market value, against GDP. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'of GDP',
  from.usIcs2025,
  'section 6, Sovereign Wealth Funds, {code}: "is the largest with assets of approximately $1.1 trillion" and "has an estimated $302 billion in total assets"',
  {
    error: noneKnown,
    note: 'Abu Dhabi Investment Authority and Mubadala. Two funds of Abu Dhabi together, 1,100 and 302 billion dollars; a third one is left out. The fund does not publish its size: this is an estimate of others. The true size may well be half as large or half as large again, which is our own judgement.',
    method: method.swfOutsideEstimate,
  },
);

export const fund = {
  ARE: list.of(2.282, 2025),
  BRN: list.of(3.666, 2025, {
    at: 'section 6, Sovereign Wealth Funds, BRN: "are estimated to range between $35 billion and $75 billion"',
    note: 'Brunei Investment Agency. The middle of the range from 35 to 75 billion dollars. The fund does not publish its size: this is an estimate of others. The true size may well be half as large or half as large again, which is our own judgement.',
  }),
  KWT: list.of(6.361, 2025, {
    at: 'section 6, Sovereign Wealth Funds, KWT: "with assets estimated at more than $1 trillion as of February 2025"',
    note: 'Kuwait Investment Authority. By law the fund may not say how much it has. The fund does not publish its size: this is an estimate of others. The true size may well be half as large or half as large again, which is our own judgement.',
  }),
  LBY: list.of(1.449, 2024, {
    at: 'section 6, Sovereign Wealth Funds, LBY: "estimated LIA assets to total $71.5 billion"',
    note: 'Libya Investment Authority. By the UN Panel of Experts. Much of it is frozen under UN sanctions. The fund does not publish its size: this is an estimate of others. The true size may well be half as large or half as large again, which is our own judgement.',
  }),
  QAT: list.of(2.44, 2025, {
    at: 'section 6, Sovereign Wealth Funds, QAT: "estimates their assets under management to be $526 billion"',
    note: 'Qatar Investment Authority. The fund does not publish its size: this is an estimate of others. The true size may well be half as large or half as large again, which is our own judgement.',
  }),
  SGP: list.of(1.159, 2025, {
    at: 'section 6, Sovereign Wealth Funds, SGP: "some industry observers estimate its managed assets may exceed $700 billion"',
    note: "GIC. Only GIC, which invests the state's money abroad. Temasek, the state's holding company, and the central bank come on top. The fund does not publish its size: this is an estimate of others. The true size may well be half as large or half as large again, which is our own judgement.",
  }),
} satisfies ByCountry;
