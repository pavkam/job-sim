/** Curves that belong to the country on the screen: its own, whenever they come from answers and not from a hand or a link. */
import type { Country, Iso3, Taxonomy } from '../contract';
import type { CurveDraft } from '../curves/shape';
import type { useScenario } from '../curves/useScenario';
import { type Settings } from '../curves/useScenario';
import { fromSearch } from '../share/address';
import { answersOf, drawnFor, useBuilder, whereOf } from './useBuilder';

type State = ReturnType<typeof useScenario.getState>;

interface Address {
  readonly pathname: string;
  readonly search: string;
}

/** The country where the jobs go: the one in the address, or the one whose shock is watched from there. */
export function shockAt({ pathname, search }: Address): Iso3 | undefined {
  return (
    new URLSearchParams(search).get('within') ?? /^\/country\/([A-Z]{3})\//.exec(pathname)?.[1]
  );
}

/** Whether the curves have to be drawn before this address can show them. */
export function needsDrawing({ fresh, curves }: Pick<State, 'fresh' | 'curves'>, to: Address) {
  // What a link says counts as it stands.
  if (fromSearch(to.search) !== undefined) {
    return false;
  }
  // From the map of a world run to one of its countries: the numbers have to be those of the map.
  const goesOn = ['month', 'within'].some(one => new URLSearchParams(to.search).has(one));
  const where = whereOf(curves.draft);
  return fresh || (!goesOn && where !== undefined && where !== shockAt(to));
}

/** The same answers in this country. Without any answers the first ready-made ones. The future beside it comes along. */
export function settingsIn(
  country: Country,
  taxonomy: Taxonomy,
  { fresh, ...state }: Settings & Pick<State, 'fresh'>,
): Settings {
  if (country.cannotRun) {
    return state;
  }
  if (fresh) {
    const { draft } = drawnFor(useBuilder.getState().answers, country, taxonomy);
    return { ...state, curves: { draft, past: [], future: [] }, outputKept: 1 };
  }
  const again = (draft: CurveDraft) => {
    const answers = answersOf(draft);
    return answers ? drawnFor(answers, country, taxonomy).draft : draft;
  };
  const { curves, compared } = state;
  return {
    ...state,
    curves: {
      draft: again(curves.draft),
      past: curves.past.map(again),
      future: curves.future.map(again),
    },
    compared: {
      ...compared,
      watched: compared.watched.map(one => ({ ...one, draft: again(one.draft) })),
      other: compared.other && { ...compared.other, draft: again(compared.other.draft) },
    },
  };
}
