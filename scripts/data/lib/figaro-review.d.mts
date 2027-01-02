export function content(inputs: number[], foreign: number[], domestic: number[][]): number[];
export function households(
  input: {
    uses: string[];
    visit: (callback: (p: string, u: string, o: string, v: number) => void) => void;
  },
  dest: string,
): number;
