/** Only the inputs, before a method fills any gaps. Never read a filled fact to estimate another country. */
const declarations = new WeakMap<object, object>();
export function remember(country: object, declaration: object): void {
  declarations.set(country, declaration);
}
export function declared(country: object, section: string, fact: string): unknown {
  const said = declarations.get(country) as
    Readonly<Record<string, Readonly<Record<string, unknown>>>> | undefined;
  if (!said) {
    throw new Error('A donor country has no declaration');
  }
  return said[section]?.[fact];
}
