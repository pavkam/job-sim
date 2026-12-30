export const NAMES: string[];
export interface Group {
  agents: string[];
  rules: { allow: boolean; path: string }[];
  delay: number;
}
export function parse(text: string): Group[];
export function fits(rule: string, path: string): boolean;
export function closedBy(text: string, path: string, names?: string[]): string | null;
export function pause(text: string, names?: string[]): number;
