/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const labourAiCountries: readonly Effect[] = [
  effect({
    id: 'ai_start_per_preparedness',
    cause: 'ai_preparedness',
    outcome: 'technology_use',
    form: 'log_slope',
    default: 5.29,
    low: 3.95,
    high: 7.79,
    unit: 'change of the log of the share of work in firms using AI per point of the AI Preparedness Index',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Our calculation (scripts/data/labour_ai_countries.mjs): log share of firms using AI (Eurostat isoc_eb_ai E_AI_TANY, 10 or more employed, 2025) on the IMF AI Preparedness Index 2023 across 33 countries, slope 5.29 (se 0.67, r 0.82); log Claude conversations per person aged 15-64 against the US (IMF AI hub, CLAUDE_USAGE, week 6 of 2026; World Bank SP.POP.1564.TO 2024) across 140 countries, slope 7.79 (se 0.35, r 0.89)',
    confidence: 'medium',
    note: 'Start of a country = US start x exp(slope x (its index - 0.771)). Default firms (Eurostat, mostly rich countries), low two standard errors below, high people using Claude, which also covers poor countries. At the same speed as in the US a lower start means a later curve, and nothing else is added for lateness. Check: the internet reached 10% use 3.81 years later per 0.1 of the index below the US (r -0.86, 161 countries), mobile phones 2.24 (r -0.84); this effect makes Chile about 3 to 4 years later, less than the internet, because AI needs no new cables or phones. Comin and Mestieri (AEJ Macro 2018 abstract) find that lags between poor and rich countries have converged while the intensity of use in poor countries has diverged.',
    sources: [from.imfAipi, from.eurostatIsocEbAi, from.anthropicClaudeUsageImf, from.worldBank],
  }),
];
