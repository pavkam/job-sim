/** "the United States", "the Netherlands", but "Spain". For names in the middle of a sentence. */
export function withArticle(name: string): string {
  return /^(United|Netherlands|Philippines|Czech|Dominican|Central African|Democratic|Bahamas|Gambia|Republic)/.test(
    name,
  )
    ? `the ${name}`
    : name;
}
