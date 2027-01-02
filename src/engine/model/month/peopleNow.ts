import type { RentNow } from '../tenants';

/**
 * What the labour market and the state's answers hold this month, for the blocks that follow. Read only: the arrays are those of
 * the labour market itself, by group, so nothing is copied.
 */
export interface PeopleNow {
  readonly atWork: Float64Array;
  readonly sentHome?: Float64Array;
  readonly onBenefits: Float64Array;
  /** On benefits that an answer pays for longer. */
  readonly onLonger: Float64Array;
  readonly onSupport: Float64Array;
  readonly stillLooking: Float64Array;
  /** Who lost their job and lives from informal work. They are among `atWork`. */
  readonly informal: Float64Array;
  readonly hiredByState: Float64Array;
  readonly onHours: Float64Array;
  readonly away: {
    readonly leftWorkforce: Float64Array;
    readonly ill: Float64Array;
    readonly crime: Float64Array;
  };
  /**
   * Who retired after a layoff and gets a pension, and who is too ill to work and gets a disability benefit, by group, and what one
   * of them gets a year, after tax. They are among away.leftWorkforce and away.ill, never on benefits.
   */
  readonly leftForGood: {
    readonly onPension: Float64Array;
    readonly onDisability: Float64Array;
    readonly pensionPay: readonly number[];
    readonly disabilityPay: readonly number[];
  };
  /** Out of work before the shock. */
  readonly before: {
    readonly benefits: number;
    readonly support: number;
    readonly noIncome: number;
  };
  /** Share of pay after tax that benefits replace now. */
  readonly benefitRate: number;
  /** Means over recipients in a group. Ordinary pay excludes the policy top-up, rates include it. */
  readonly payments?: {
    readonly ordinaryPay: Float64Array;
    readonly rates: Float64Array;
  };
  /** What the chosen answer pays out this month, and takes in as a levy, dollars a year. */
  readonly paidOut: number;
  readonly levy: number;
  /** Basic support paid to those who an answer keeps on benefits for longer. */
  readonly supportInLonger: number;
  /** What households of people out of work spend less than at the start, by group, dollars a year. */
  readonly spendingLost: Float64Array;
  /** Part of what people at work earn that is left after tax, by group. Labour's own array, read only. */
  readonly keptPart: Float64Array;
  /** Push on investment from the answer that taxes profits, in log points. */
  readonly taxPush: number;
  /** What owners have got so far of a change in profits after tax. Written by society. */
  readonly payoutMoved: number;
  /** What those who hold the state's debt here have more to spend from its interest, after tax, dollars a year. Written by that debt. */
  readonly interestHere: (month: number) => number;
  /** What a change in rents moves between tenants, landlords and the state. Written by tenants.ts. */
  readonly rent: Pick<RentNow, 'tenantsSpend' | 'landlordsCut' | 'taxLost'>;
  /** What is stolen from companies more than at the start, dollars a year. Those who steal have it. Written by theft. */
  readonly stolen: number;
  /** What those in work save more because they fear for their jobs, by group, dollars a year. Written by worry. */
  readonly savedOutOfWorry: Float64Array;
  /** Share less that each person in work gets done, for the same reason. Written by worry. */
  readonly lessDone: number;
}
