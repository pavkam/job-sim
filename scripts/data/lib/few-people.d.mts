export interface FewPeople {
  people: number;
  by: 'own' | 'similar' | 'smallest';
  years: number[];
}
export function fewPeople(of: {
  surveys: { year: number; part: number }[];
  similar: number[];
  section: number;
  smallest: number;
}): FewPeople;
export function fewNote(few: FewPeople): string;
