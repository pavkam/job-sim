export const UA: string;
export const MAX: number;
export function noRoom(free: number, max: number): string | null;
export function stops(version: string): boolean;
export function load(
  url: string,
  args: string[],
  max?: number,
  options?: import('node:child_process').ExecFileSyncOptions & Observe,
): Buffer;
export function limited(answer: Response, max?: number): Response;
export interface Decision {
  at: string;
  script: string;
  url: string;
  stage: 'policy' | 'data';
  state: string;
  status: number;
  policyDate?: string;
  to?: string;
}
interface Observe {
  onDecision?: (entry: Decision) => void;
}
export interface Rules {
  type?: string;
  read?: string;
  status: number;
  text: string;
}
export function rulesOf(url: string): Rules;
export function originalOf(url: string): string | null;
export function verdict(url: string, rules: Rules): string | null;
export function termsOf(host: string): string[];
export function split(args: string[]): {
  url: string;
  follow: boolean;
  max: number;
  rest: string[];
};
export function curl(
  args: string[],
  options?: import('node:child_process').ExecFileSyncOptions & Observe,
): Buffer;
export function fetchOpen(
  address: string | URL,
  init?: RequestInit & Observe & { max?: number },
): Promise<Response>;
