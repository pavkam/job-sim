/** Where the short story is, and whether this window can show it. */
import { windowSize } from '../app/bigScreen';
import { isNarrow } from './layout';

export const WELCOME = '/welcome';

/** The story needs the room of the whole stage. */
export const hasRoom = () => !isNarrow(windowSize().width);
