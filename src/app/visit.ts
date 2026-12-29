/** One arrival at an address. The way back to the same address is another visit. */
import { createContext, use } from 'react';
import { useLocation, type Location } from 'react-router';

export const VisitContext = createContext<Location | null>(null);

/** The same object from the arrival at a screen until the next change of address. */
export function useVisit(): Location {
  const location = useLocation();
  return use(VisitContext) ?? location;
}
