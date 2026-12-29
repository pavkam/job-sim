import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import type { SimulatedFigure } from '../contract';
import { Sheet } from './Sheet';
import { SheetContext, SheetStateContext, type SheetRequest } from './openSheet';

/** Stands around the whole app and holds its only sheet. */
export function SheetHost({ children }: { readonly children: ReactNode }) {
  const { pathname } = useLocation();
  const [asked, setAsked] = useState<{ readonly on: string; readonly request: SheetRequest }>();
  const request = asked?.request ?? null;
  const [opened, setOpened] = useState(0);
  const [pointed, setPointed] = useState<SimulatedFigure | null>(null);
  // On another screen, or for another country, it would speak of something that is gone.
  if (asked && asked.on !== pathname) {
    setAsked(undefined);
    setPointed(null);
  }
  const open = useCallback(
    (next: SheetRequest) => {
      setAsked({ on: pathname, request: next });
      setPointed(null);
      setOpened(count => count + 1);
    },
    [pathname],
  );
  const close = useCallback(() => {
    setAsked(undefined);
    setPointed(null);
  }, []);
  const state = useMemo(() => ({ open: request !== null, pointed }), [request, pointed]);
  return (
    <SheetContext value={open}>
      <SheetStateContext value={state}>
        {children}
        {request && <Sheet key={opened} request={request} onPoint={setPointed} onClosed={close} />}
      </SheetStateContext>
    </SheetContext>
  );
}
