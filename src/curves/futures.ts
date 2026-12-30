/** What someone has watched during this visit, to compare one future with another. */
import type { Iso3 } from '../contract';
import { sameSetup, type Setup } from '../share/code';
import type { Kept } from '../share/kept';
import type { CurveDraft } from './shape';
import { nameOf } from './names';
import { storyOf } from './stories';
import type { History } from './history';

/** Everything that makes a run, except the country. */
export interface Future {
  readonly name: string;
  readonly draft: CurveDraft;
  readonly outputKept: number;
  readonly benefits: number;
}

export interface Compared {
  /** Newest last. */
  readonly watched: readonly Future[];
  readonly other: Future | null;
  /** Picked by hand, so it stays when the curves change. */
  readonly picked: boolean;
}

export const NOTHING_WATCHED: Compared = { watched: [], other: null, picked: false };

const KEEP = 6;
const OWN = 'Your own';
const LINKED = 'Other curves';

export const sameFuture = (a: Omit<Future, 'name'>, b: Omit<Future, 'name'>) =>
  a.draft === b.draft && a.outputKept === b.outputKept && a.benefits === b.benefits;

/** Drawn by hand, by this person or by whoever sent a link. */
export const isDrawn = ({ name }: Pick<Future, 'name'>) => name.startsWith(OWN) || name === LINKED;

/** How the other of two futures is spoken of while the one on the screen may be one's own as well. */
export const spokenName = ({ name }: Pick<Future, 'name'>) =>
  name.startsWith(OWN) ? 'Your curves from before' : name;

/** The future that a link compares `setup` with. Nobody here has drawn or watched it. */
export function linkedFuture(other: Setup, setup: Setup): Future {
  const story = storyOf(other.draft)?.name;
  const name = story && other.draft === setup.draft ? `${story}, other settings` : story;
  return { ...other, name: name ?? LINKED };
}

/** Two runs of the same story with other dials, or two of one's own, need names that tell them apart. */
function nameFor(wanted: string, watched: readonly Future[]): string {
  const taken = new Set(watched.map(({ name }) => name));
  let name = wanted;
  for (let k = 2; taken.has(name); k += 1) {
    name = `${wanted} ${k}`;
  }
  return name;
}

/** Someone watches these settings. The run before becomes the one to compare with. */
export function watch(
  state: Compared,
  curves: History,
  dials: Pick<Future, 'outputKept' | 'benefits'>,
): Compared {
  const setup = {
    draft: curves.draft,
    outputKept: dials.outputKept,
    benefits: dials.benefits,
  };
  const last = state.watched.at(-1);
  if (last && sameFuture(last, setup)) {
    return state;
  }
  const known = state.watched.find(one => sameFuture(one, setup));
  const now = known ?? {
    ...setup,
    name: nameFor(nameOf(curves.draft) ?? OWN, state.watched),
  };
  const stays = state.picked && state.other !== null && !sameFuture(state.other, setup);
  return {
    watched: [...state.watched.filter(one => one !== known), now].slice(-KEEP),
    other: stays ? state.other : (last ?? null),
    picked: stays,
  };
}

/** Someone went back before these settings had a picture. So the next run isn't compared with one that nobody has seen. */
export function unwatch(state: Compared, setup: Omit<Future, 'name'>): Compared {
  const last = state.watched.at(-1);
  if (!last || !sameFuture(last, setup)) {
    return state;
  }
  const watched = state.watched.slice(0, -1);
  return { ...state, watched, other: state.picked ? state.other : (watched.at(-2) ?? null) };
}

const dayWords = (date: string) =>
  new Date(`${date}T12:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });

/** Curves of one's own from earlier visits, for the same country and years as the run on the screen. */
function fromBefore(
  kept: readonly Kept[],
  { iso3, now, known }: { iso3: Iso3; now: Future; known: readonly Future[] },
): readonly Future[] {
  const found: Future[] = [];
  for (const { setup, iso3: where, date } of kept) {
    const fits =
      where === iso3 && setup.draft.from === now.draft.from && setup.draft.to === now.draft.to;
    if (fits && !known.some(one => sameSetup(one, setup))) {
      found.push({ ...setup, name: nameFor(`${OWN}, ${dayWords(date)}`, found) });
    }
  }
  return found;
}

/** What can be compared with the run on the screen: the ready-made scenarios, then what was watched in this visit, then before it. */
export function choices(
  { watched, other }: Compared,
  before: { readonly kept: readonly Kept[]; readonly iso3: Iso3 } = { kept: [], iso3: '' },
  ready: readonly Pick<Future, 'name' | 'draft'>[] = [],
): readonly Future[] {
  const now = watched.at(-1);
  if (!now) {
    return [];
  }
  const { outputKept, benefits } = now;
  const stories = ready.map(({ name, draft }) => ({ name, draft, outputKept, benefits }));
  const known = [
    ...stories,
    ...watched.toReversed().filter(one => !stories.some(story => sameFuture(story, one))),
  ];
  // It came with a link, so nobody has watched it here.
  if (other && !known.some(one => sameFuture(one, other))) {
    known.push(other);
  }
  return [
    ...known.filter(one => !sameFuture(one, now)),
    ...fromBefore(before.kept, { iso3: before.iso3, now, known }),
  ];
}
