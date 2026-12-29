/** Names of curves that aren't one of the first stories: those that answers about AI have drawn. */
import type { CurveDraft } from './shape';
import { STORIES, storyOf } from './stories';

interface Named {
  readonly name: string;
  readonly draft: CurveDraft;
  /** Drawn from ready-made answers, not from someone's own. */
  readonly isReady: boolean;
}

const names = new WeakMap<CurveDraft, string>();
/** The newest curves under each name, for each country they were drawn for. */
const drawn = new Map<string, Named>();

export function nameDraft(draft: CurveDraft, name: string, isReady: boolean, where: string): void {
  names.set(draft, name);
  drawn.set(`${where} ${name}`, { name, draft, isReady });
}

export const nameOf = (draft: CurveDraft): string | undefined =>
  storyOf(draft)?.name ?? names.get(draft);

/** All curves that have a name, to find that of a run. The first stories too, because old links still open them. */
export const namedDrafts = (): readonly Named[] => [
  ...STORIES.map(({ name, draft }) => ({ name, draft, isReady: true })),
  ...drawn.values(),
];
