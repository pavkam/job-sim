export function withinSection(rows: { key: string; share: number; estimate?: number }[]): {
  total: number;
  left: number;
  shares: Map<string, number>;
};
export function flagFor(cells: { value: string; status: string }[]): 'absent' | 'unreliable';
