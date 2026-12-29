import { create } from 'zustand';
import { factOf, type Country, type Iso3, type Taxonomy } from '../contract';
import { nameDraft } from '../curves/names';
import type { CurveDraft } from '../curves/shape';
import { drawScenario, type Answers, type Drawn } from './draw';
import { startAt } from './judgements';
import { FIRST_READY, READY, readyOf } from './ready';
import { workOf } from './workOf';

interface Builder {
  /** They stay when someone changes the country, to compare. */
  readonly answers: Answers;
  readonly give: (answers: Answers) => void;
}

export const useBuilder = create<Builder>()(set => ({
  answers: FIRST_READY.answers,
  // The ready-made ones are always the same object, so that their curves are too.
  give: answers => set({ answers: readyOf(answers)?.answers ?? answers }),
}));

const answersBehind = new WeakMap<
  CurveDraft,
  { readonly answers: Answers; readonly where: Iso3 }
>();

/** These curves came out of these answers. A link says both, and Watch calls them by name. */
export function remember(draft: CurveDraft, answers: Answers, where: Iso3): void {
  const ready = readyOf(answers);
  answersBehind.set(draft, { answers, where });
  nameDraft(draft, ready?.name ?? 'Your scenario', ready !== undefined, where);
}

/** The answers that drew these curves. None if a hand has changed them since. */
export const answersOf = (draft: CurveDraft): Answers | undefined =>
  answersBehind.get(draft)?.answers;

/** The country that the answers were drawn for. */
export const whereOf = (draft: CurveDraft): Iso3 | undefined => answersBehind.get(draft)?.where;

const known = new WeakMap<Answers, WeakMap<Country, Drawn>>();

/** The same curves every time for the same answers and country, so that they are recognised as one future. */
export function drawnFor(answers: Answers, country: Country, taxonomy: Taxonomy): Drawn {
  const byCountry = known.get(answers) ?? new WeakMap<Country, Drawn>();
  known.set(answers, byCountry);
  const drawn =
    byCountry.get(country) ??
    drawScenario(
      answers,
      workOf(country, taxonomy),
      startAt(factOf(country, 'ai_preparedness')?.value),
    );
  byCountry.set(country, drawn);
  remember(drawn.draft, answers, country.iso3);
  return drawn;
}

/** The ready-made answers as they come out in this country. */
export const readyIn = (country: Country, taxonomy: Taxonomy) =>
  READY.map(ready => ({ ...ready, draft: drawnFor(ready.answers, country, taxonomy).draft }));
