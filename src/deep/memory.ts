import type { ViewId } from './logic';

/** The four views of a run, and the comparison while there is one. */
export type TabId = ViewId | 'futures';

/** The last view stays chosen for the next time the panel opens, until the page is left. */
const memory: { view: TabId } = { view: 'business' };

export const rememberedView = (): TabId => memory.view;

export function rememberView(view: TabId): void {
  memory.view = view;
}
