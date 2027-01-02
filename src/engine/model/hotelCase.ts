/**
 * The World Bank's case of a hotel that can't pay a bank with a mortgage on it, as experts described it in 2019. It is a described case and
 * no count of loans, and no run reads it. See docs/model/hotel-case.md.
 */
export type HotelPlace =
  | { readonly practice: false }
  | {
      readonly practice: true;
      /** Cents of a dollar, in the worth of the day it began, after costs. 0 is an answer. */
      readonly recovery: number;
      readonly years: number;
      /** Percent of the estate. */
      readonly cost: number;
      /** The hotel goes on as a business, or its things are sold in parts. */
      readonly goesOn: boolean;
    };
export type HotelAnswer =
  | {
      readonly is: 'described';
      readonly lost: number;
      readonly years: number;
      readonly goesOn: boolean;
    }
  /** Nobody had used such a proceeding for years. The Bank wrote 0 for it, and that is no loss that was seen. */
  | { readonly is: 'no practice' }
  | { readonly is: 'not in the report' };

export function hotelCaseOf(
  places: Readonly<Record<string, HotelPlace>>,
  iso3: string,
): HotelAnswer {
  const place = Object.hasOwn(places, iso3) ? places[iso3] : undefined;
  if (!place) {
    return { is: 'not in the report' };
  }
  return place.practice
    ? { is: 'described', lost: 1 - place.recovery / 100, years: place.years, goesOn: place.goesOn }
    : { is: 'no practice' };
}

/** The most that can come back by the rules of the case, in cents: all of the worth if the hotel goes on, 70 if not, less the costs. */
export const mostBack = ({ goesOn, cost }: { readonly goesOn: boolean; readonly cost: number }) =>
  Math.max(0, (goesOn ? 100 : 70) - cost);
