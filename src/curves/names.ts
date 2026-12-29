/** Names of curves that aren't one of the stories, such as those drawn from answers about AI. */
import type { CurveDraft } from './shape';
import { storyOf } from './stories';

const names = new WeakMap<CurveDraft, string>();

export const nameDraft = (draft: CurveDraft, name: string): void => void names.set(draft, name);

export const nameOf = (draft: CurveDraft): string | undefined =>
  storyOf(draft)?.name ?? names.get(draft);
