/** What someone at work has to earn before tax so that everyone who lives from pay reaches the poverty line of their country. */
import type { Known } from '../kit/number';

export interface LivingFromPay {
  readonly everyone: Known<'people'>;
  readonly old: Known<'share'>;
  readonly oldWithPension: Known<'share'>;
  /** What one person lives on at the line, after tax. */
  readonly line: Known<'dollars a year each'>;
  readonly gdp: Known<'dollars a year'>;
  readonly pay: Known<'of GDP'>;
  readonly incomeTax: Known<'of GDP'>;
  readonly contributions: Known<'of GDP'>;
  readonly averagePay: Known<'dollars a year each'>;
}

export function povertyLineAsPay(of: LivingFromPay): Known<'dollars a year each'> {
  const everyone = of.everyone.annotate('Everyone');
  const pensioners = everyone
    .multiply(of.old.annotate('share aged 65 and over'))
    .multiply(of.oldWithPension.annotate('share of them with a pension'))
    .annotate('People who live from a pension');
  const needed = everyone
    .minus(pensioners)
    .annotate('People who live from pay')
    .multiply(of.line.annotate('poverty line for one person'))
    .annotate('What they need in a year');
  const kept = of.pay
    .annotate('All pay before tax')
    .minus(of.incomeTax.annotate('income tax'))
    .minus(of.contributions.annotate('social contributions'))
    .annotate('Pay after tax, as a part of GDP')
    .multiply(of.gdp.annotate('GDP'))
    .annotate('All pay after tax in a year');
  return needed
    .divide(kept)
    .annotate('The part of all pay that they need')
    .multiply(of.averagePay.annotate('average pay'))
    .annotate('Poverty line, as pay before tax');
}
