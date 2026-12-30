export const UA: string;
export interface Rules {
  status: number;
  text: string;
}
export function rulesOf(url: string): Rules;
export function originalOf(url: string): string | null;
export function verdict(url: string, rules: Rules): string | null;
export function termsOf(host: string): string[];
export function split(args: string[]): { url: string; follow: boolean; rest: string[] };
export function curl(args: string[], options?: import('node:child_process').ExecFileSyncOptions): Buffer;
export function fetchOpen(address: string | URL, init?: RequestInit): Promise<Response>;
