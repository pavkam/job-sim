export function shareOf(
  divisions: readonly string[],
  kindOf: (division: string) => string | undefined,
  size: (division: string) => number | undefined,
): Record<string, number>;
