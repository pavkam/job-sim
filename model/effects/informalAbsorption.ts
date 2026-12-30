/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const informalAbsorption: readonly Effect[] = [
  effect({
    id: 'informal_absorption_share',
    cause: 'formal_job_loss',
    outcome: 'informal_employment',
    form: 'share',
    default: 0.4,
    low: 0,
    high: 1,
    unit: 'share of the people who lost formal jobs who work informally some years later; the rest are out of work',
    lagMonths: 60,
    appliesTo: 'WLD',
    locator:
      'Dix-Carneiro and Kovak (2019), Brazil, Table 5 col. 3 and 6: by 2000 informal 0.213 and not employed 0.301 per point of regional tariff cut, so 0.41 of the loss went to informal work; by 2010 0.528 and -0.023, so 1. "by 2000 a region facing a 10 percentage point larger regional tariff reduction exhibited a 3.01 percentage point larger increase in the non-employed share"; "in the long run (1991 to 2010) non-employment does not respond, and informal employment strongly increases"; "transitions to informal employment often occurred following a lengthy spell of non-employment". Ponczek and Ulyssea (2022): "a region with very low enforcement capacity (90th percentile of the distance distribution) would experience an increase of 10 percentage points on informality, but nearly zero effects on non-employment"; "a region with high enforcement capacity (10th percentile of the distance distribution) would experience a 3 percentage points increase in informality but a much stronger increase in non-employment, of 3.9 percentage points" (0.43). Bosch and Maloney (2008), Brazil and Mexico: "flows from formality into informality are not countercyclical, but, if anything, pro-cyclical"; "the share of formal employment is countercyclical because of the difficulty of finding formal jobs from inactivity, unemployment and other informal jobs during recessions rather than because of increased separation from formal jobs". ILOSTAT, net changes: Mexico, the 2009 recession (2008Q3 to 2009Q2): formal -0.61 million, informal +0.61 million; Brazil, the 2015-2016 recession (2015Q4 to 2017Q1): formal -2.95 million, informal -0.48 million; South Africa, the 2009 recession (2009Q2 to 2010Q1): formal -0.52 million, informal -0.03 million; Colombia, 2020 (2019Q4 to 2020Q4): formal -0.57 million, informal -0.86 million; Mexico, 2020 (2019Q4 to 2020Q4): formal -0.51 million, informal -0.82 million; India, survey year 2020-21 against 2019-20 (2019 to 2020): formal -1.33 million, informal +8.20 million.',
    confidence: 'low',
    note: 'Default 0.4 after about five years, as in Brazil in the 1990s and in its regions with strict labour inspection. Within the first year it is near 0 where the informal sector shrinks too (Brazil 2015-2017, South Africa 2009, Colombia and Mexico 2020); near 1 where inspection is weak or after 20 years. That 85% of lost jobs end in informal work at once is not what the evidence shows: in downturns fewer formal workers move to informal work, not more, and the informal share grows because new and jobless people cannot find formal jobs. India 2020: "A year and a half later, only 48% of these permanent salaried workers were able to retain or come back to the same kind of employment. The rest continued in informal work (largely men) or left the workforce (largely women)." The split between informal work and leaving was not published.',
    sources: [
      from.dixCarneiroKovak2019,
      from.ponczekUlyssea2022,
      from.boschMaloney2008,
      from.ilostatInformal,
    ],
  }),
  effect({
    id: 'informal_pay_crowding',
    cause: 'informal_employment',
    outcome: 'informal_earnings',
    form: 'elasticity',
    default: -0.5,
    low: 0,
    high: -0.85,
    unit: 'per cent change of informal earnings per per cent more informal workers outside farming, for some years, fading to nothing (lag_months: the mean time over which it fades)',
    lagMonths: 60,
    appliesTo: 'WLD',
    locator:
      'Dix-Carneiro and Kovak (2019), Brazil, Table 6 panel E col. 1: "a region facing a 10 percentage point larger tariff decline experienced a 4.33 percentage point larger proportional decline in earnings among informal workers. In contrast, by 2010, these effects have largely disappeared"; with Table 5 (informal share of the working-age population +0.213 points per point of tariff cut, on 0.418 in 1991, Table 4)',
    confidence: 'low',
    note: 'High -0.85, the study itself, is an upper bound: regions hit harder also lost demand, so not all of the fall comes from more people competing for informal work. The tariffs were cut from 1990 to 1995; the fall was there in 2000 and had gone by 2010, while informal work was still larger. So it lasts about 5 to 10 years and is gone after 15 to 20: a mean time of 60 months to fade leaves about 5% after 15 years. Default -0.5 halfway, low 0 as in 2010 (the lead, 2026-12-30). Per 1% of the pool, so a larger pool already thins it; nothing shows the elasticity itself changes with the size of the pool. Meant for informal work outside farming (informal_share_nonfarm), where laid-off city workers go.',
    sources: [from.dixCarneiroKovak2019],
  }),
];
