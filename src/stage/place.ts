/** Name of the country on the stage, for the titles of the sheet: "Tax income, Portugal". */
import { createContext, use } from 'react';

export const PlaceContext = createContext('');

export function usePlaceIn(): (name: string) => string {
  const place = use(PlaceContext);
  return name => (place ? `${name}, ${place}` : name);
}
