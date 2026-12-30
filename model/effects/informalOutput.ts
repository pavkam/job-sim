/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const informalOutput: readonly Effect[] = [
  effect({
    id: 'informal_output_per_worker',
    cause: 'informal_work',
    outcome: 'output_per_worker',
    form: 'ratio',
    default: 0.25,
    low: 0.2,
    high: 0.7,
    unit: 'output of an informal worker as a share of that of a formal worker in the same country',
    lagMonths: 0,
    appliesTo: 'LMC|LIC|UMC',
    locator:
      'La Porta and Shleifer 2014, section on productivity; World Bank, The Long Shadow of Informality (2022), as summarised on its blog',
    confidence: 'medium',
    note: 'World Bank: "The average informal firm in emerging market and developing economies is only one-quarter as productive as the average firm operating in the formal sector". La Porta and Shleifer, World Bank firm surveys: "across all the surveys, informal firms add only 20 percent the value per employee of formal firms. The ratio of value added by informal firms to that by formal firms ranges from 1 percent in Congo to 70 percent in Cape Verde"; the surveys "they do not cover the proverbial sellers of flowers and vegetables, who are also informal but have even lower productivity". Our check: the informal sector "accounts for about a third of GDP and 70 percent of employment" in these countries, which gives 0.21. We found no split by country group beyond the spread across countries.',
    sources: [from.laportaShleifer2014, from.wbLongShadow2022],
  }),
  effect({
    id: 'informal_output_in_gdp',
    cause: 'informal_work',
    outcome: 'gdp',
    form: 'share',
    default: 0.5,
    low: 0,
    high: 1,
    unit: 'share of what informal workers make that the national accounts count in GDP',
    lagMonths: 0,
    appliesTo: 'LMC|LIC|UMC',
    locator: 'World Bank blog on The Long Shadow of Informality; docs/research/informal_output.md',
    confidence: 'low',
    note: 'Our judgement, awaiting a study: national accounts are meant to count informal work too, and many add estimates for it, but the World Bank gives the informal sector as about a third of GDP in percent of official GDP, so part of it is outside. We found no number by country of how much is counted.',
    sources: [from.wbLongShadow2022],
  }),
  effect({
    id: 'informal_entry_added_output',
    cause: 'informal_employment',
    outcome: 'informal_output',
    form: 'share',
    default: 0.5,
    low: 0.15,
    high: 1,
    unit: 'of the output of an average informal worker, the share a newcomer in a slump adds rather than takes from those already there',
    lagMonths: 60,
    appliesTo: 'WLD',
    locator:
      'Dix-Carneiro and Kovak (2019), Table 6 panel E col. 1 with Table 5, as in informal_pay_crowding',
    confidence: 'low',
    note: 'Mirrors informal_pay_crowding: with its default -0.5, 1% more informal workers lower informal earnings per worker by 0.5%, so all informal earnings rise 0.5%, and a newcomer adds half a worker. At the study\'s -0.85 (the low, 0.15), most of what newcomers earn they take from those already there. By 2010 that fall had gone while informal work stayed larger, so after about ten years a newcomer adds nearly a whole worker (the high, 1). La Porta and Shleifer: "the informal economy is largely disconnected from the formal economy", so its customers are mostly its own.',
    sources: [from.dixCarneiroKovak2019, from.laportaShleifer2014],
  }),
];
