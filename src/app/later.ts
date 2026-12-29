/** A screen whose code comes on its own, so that the first one doesn't wait for the others. */
import { createElement, use, useState, type ComponentType, type ReactNode } from 'react';

export interface Later {
  readonly Screen: () => ReactNode;
  /** Loads the code. Once it is there, the screen stands in the same moment in which it is asked for. */
  readonly load: () => Promise<unknown>;
}

export function later(get: () => Promise<ComponentType>): Later {
  let found: ComponentType | undefined;
  let loading: Promise<ComponentType> | undefined;
  const load = (): Promise<ComponentType> => {
    loading ??= get().then(
      screen => (found = screen),
      (error: unknown) => {
        // The next one who asks tries again.
        loading = undefined;
        throw error;
      },
    );
    return loading;
  };
  /** Always asks React to wait. Whether the code is there may change between two attempts to draw the same screen. */
  function Waiting() {
    return createElement(use(load()));
  }
  // React's own lazy() leaves the screen empty for a moment, also when the code has been there for long.
  function Screen() {
    // Chosen once, or the screen would begin anew when the code has come.
    const [chosen] = useState({ part: found ?? Waiting });
    return createElement(chosen.part);
  }
  return { Screen, load };
}
