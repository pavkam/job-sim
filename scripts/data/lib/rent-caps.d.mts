export function rentCaps(shares: ReadonlyMap<string, number>, iso3: string): number[] | undefined;
type RentFact={iso3:string;indicator:string;category?:string;year:number|string;value:number|string;source_id:string};
export function compareRent(previous:readonly RentFact[],rebuilt:readonly RentFact[]):void;
