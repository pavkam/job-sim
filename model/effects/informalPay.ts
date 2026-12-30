/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const informalPay: readonly Effect[] = [
  effect({
    id: 'informal_pay_gap',
    cause: 'informal_work',
    outcome: 'personal_income',
    form: 'share',
    default: 0.07,
    low: 0,
    high: 0.3,
    unit: 'share of formal pay that the same person earns less an hour in informal work',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Bargain and Kwenda, IZA DP 4711, Table 3, fixed effects (log hourly earnings, mean; 0.2 quantile): Brazil informal employees -0.052 (-0.078), self-employed -0.002 (-0.060); Mexico -0.038 (-0.082), +0.161 (+0.017); South Africa -0.213 (-0.322), -0.151 (-0.407)',
    confidence: 'medium',
    note: 'Only the difference between informal and formal work for the same person; what losing the job costs whatever comes next is lasting_pay_loss, which must not be counted again for the same people. Default 0.07: Brazil and Mexico about 0.05. High 0.3: South Africa, and the bottom fifth there. Low 0: Mexico\'s self-employed earn more. "In the lower end of the earnings distribution, both informal wage earners and independent (own account) workers face significant earnings penalties vis-à-vis the formal sector"; "More consistent with the competitive view, earnings differentials are small at all levels in Brazil". Without fixed effects the gaps are far larger (South Africa -0.63), so most of the raw gap is who works informally. Badaoui, Strobl and Walsh, South African men: "once we reduce our sample to a group for which we can reasonably calculate earnings net of taxes and control for time invariant unobservables the wage penalty disappears". Bargain and Kwenda compare gross pay, before the taxes that formal workers pay. Hourly pay; in the first months after a job loss, fewer hours cut monthly pay further (Brazil: "hours recover fully within one year of displacement, while wages remain about a third lower"). Mexico, plant closings: "the difference in differences estimates reduce the magnitude of the average impacts of plant closing on wages, from −7.5 to −4.7 percent". Three middle-income countries; poorer countries towards the high end only by a stated rule.',
    sources: [from.bargainKwenda2010, from.badaouiStroblWalsh2007],
  }),
];
