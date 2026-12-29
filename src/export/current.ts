/** The run on screen in Watch, so that the top bar can save it. Set by the route that computed it. */
import { useEffect } from 'react';
import { create } from 'zustand';
import type { Run } from '../contract';

/** The run it is compared with on the screen, by the name that it has there. */
export interface Beside {
  readonly name: string;
  readonly run: Run;
}

interface Current {
  readonly run: Run | null;
  readonly beside: Beside | null;
}

const NOTHING: Current = { run: null, beside: null };

export const useCurrentRun = create<Current>(() => NOTHING);

/** Offers this run to "Save this run" while the component is on screen. */
export function useOfferRun(run: Run | undefined, beside: Beside | null = null): void {
  useEffect(() => {
    if (!run) {
      return;
    }
    useCurrentRun.setState({ run, beside });
    return () => {
      if (useCurrentRun.getState().run === run) {
        useCurrentRun.setState(NOTHING);
      }
    };
  }, [run, beside]);
}
