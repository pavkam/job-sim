/** What someone at work has to earn before tax so that everyone who lives from pay reaches the poverty line of their country. */
import type { Known } from '../kit/number';

export interface LivingFromPay {
  readonly everyone: Known<'people'>;
  /** Without both shares the engine keeps everyone in the count of people living from pay. */
  readonly pensions?: {
    readonly old: Known<'share'>;
    readonly oldWithPension: Known<'share'>;
  };
  /** What one person lives on at the line, after tax. */
  readonly line: Known<'dollars a year each'>;
  readonly gdp: Known<'dollars a year'>;
  readonly pay: Known<'of GDP'>;
  readonly taxes: TaxesOnPay;
  readonly averagePay: Known<'dollars a year each'>;
}
/** The part of just this pay that goes to taxes, where the steps of the law are known. Else what all taxes on pay bring in. */
export type TaxesOnPay =
  | { readonly partOfThisPay: Known<'share'> }
  | { readonly incomeTax: Known<'of GDP'>; readonly contributions: Known<'of GDP'> };

function keptOf(pay: Known<'of GDP'>, taxes: TaxesOnPay): Known<'of GDP'> {
  const all = pay.annotate('All pay before tax');
  if ('partOfThisPay' in taxes) {
    // Two steps, so that no line mixes × and −: people read from left to right.
    const taken = all
      .multiply(taxes.partOfThisPay.annotate('part that goes to taxes at this pay'))
      .annotate('Taxes, if all pay paid this part');
    return all.minus(taken).annotate('All pay less these taxes, as a part of GDP');
  }
  return all
    .minus(taxes.incomeTax.annotate('income tax'))
    .minus(taxes.contributions.annotate('social contributions'))
    .annotate('Pay after tax, as a part of GDP');
}

export function povertyLineAsPay(
  of: LivingFromPay,
  startYear?: string,
): Known<'dollars a year each'> {
  const everyone = of.everyone.annotate('Everyone');
  const livingFromPay = of.pensions
    ? everyone
        .minus(
          everyone
            .multiply(of.pensions.old.annotate('share aged 65 and over'))
            .multiply(of.pensions.oldWithPension.annotate('share of them with a pension'))
            .annotate('People who live from a pension'),
        )
        .annotate('People who live from pay')
    : everyone.annotate('Everyone (number of pensioners unknown)');
  const needed = livingFromPay
    .multiply(of.line.annotate('poverty line for one person'))
    .annotate('What they need in a year');
  const kept = keptOf(of.pay, of.taxes)
    .multiply(of.gdp.annotate('GDP'))
    .annotate('All pay after tax in a year');
  return needed
    .divide(kept)
    .annotate('The part of all pay that they need')
    .multiply(
      of.averagePay.annotate(
        startYear ? 'average pay at the start (' + startYear + ')' : 'average pay at the start',
      ),
    )
    .annotate('Poverty line, as pay before tax');
}
