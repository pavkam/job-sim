/**
 * The month: what each stage hands to the next, and the order in which they run. The order matters to the last bit, so stages
 * don't sort themselves. See docs/ARCHITECTURE.md.
 */
import type { MoneyNow } from './month/moneyNow';
import type { Wanted } from './month/wanted';
import type { Work } from './month/work';

// What crosses from part to part. Each has a file of its own and one part that writes it: people and work, buyers and companies, money.
export type { MoneyNow } from './month/moneyNow';
export type { PeopleNow } from './month/peopleNow';
export type { Wanted } from './month/wanted';
export type { Work } from './month/work';

/** Who buys: the 8 groups first, then owners, then what everyone shares alike. */
export const OWNERS = 8;
export const EVERYONE = 9;
export const BUYERS = 10;

/** The stages of one month, as the run of a country implements them. */
export interface Stages {
  /** What the state does about it, if anything. */
  answer(month: number): void;
  /** Jobs that end or open: drawn, after last month's sales, and because pay fell. */
  loseJobs(month: number): void;
  /** Who applies where. Returns the chance that someone else's place comes free. */
  fillOpenings(month: number): number;
  findWork(month: number, turnover: number): void;
  /** Benefits run out, people give up, fall ill, turn to crime or die early. */
  leaveOrWait(month: number): void;
  /** Closes the month of the ledger of people. */
  closePeople(month: number): void;
  movePay(month: number): void;
  countWork(month: number): Work;
  /** How much people fear for their jobs, and what follows from it for those who have one. */
  moveWorry(month: number): void;
  /** Prices and the central bank's rate. */
  moveMoney(month: number, work: Work): MoneyNow;
  /** What homes are worth and how many mortgages go unpaid. */
  moveHomes(month: number, work: Work): void;
  /** Offices, loans and banks. Returns the share of bad loans. */
  moveDebts(month: number, work: Work): number;
  /** What the state pays when too many loans fail. Lending doesn't loosen by it. */
  rescueBanks(month: number): void;
  /** Inequality, resentment and unrest. */
  moveSociety(month: number, work: Work): void;
  askFor(month: number, work: Work, badLoans: number, money: MoneyNow): Wanted;
  makeAndSell(month: number, wanted: Wanted): void;
  keepTheBooks(month: number, work: Work, wanted: Wanted): void;
  /** How hard people look, which some answers change. */
  effort(): number;
}

/** One month, in today's order. */
export function runMonth(month: number, stages: Stages): void {
  stages.answer(month);
  stages.loseJobs(month);
  const turnover = stages.fillOpenings(month);
  stages.findWork(month, turnover * stages.effort());
  stages.leaveOrWait(month);
  stages.closePeople(month);
  stages.movePay(month);
  const work = stages.countWork(month);
  stages.moveWorry(month);
  const money = stages.moveMoney(month, work);
  stages.moveHomes(month, work);
  const badLoans = stages.moveDebts(month, work);
  stages.rescueBanks(month);
  stages.moveSociety(month, work);
  const wanted = stages.askFor(month, work, badLoans, money);
  stages.makeAndSell(month, wanted);
  stages.keepTheBooks(month, work, wanted);
}
