/** Every number of a value, by the names of its cell. */
export function* cellsOf(
  value: unknown,
  names: readonly string[] = [],
): Generator<[string[], number]> {
  if (typeof value === 'number') {
    yield [[...names], value];
    return;
  }
  for (const [name, own] of Object.entries(value as Readonly<Record<string, unknown>>)) {
    yield* cellsOf(own, [...names, name]);
  }
}
