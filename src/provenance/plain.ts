/** Takes names of files, codes and variables out of what a person reads. The exact codes stand in "Exact place and checks". */
import { INDICATORS, type FactRecord, type SourceRecord } from '../contract';

const WHAT = new Map<string, string>(
  INDICATORS.map(({ id, what }) => [id, what.charAt(0).toLowerCase() + what.slice(1)]),
);

/** A name of a file or a folder of ours, or of a file that we loaded. */
const FILE =
  /(?:\b(?:docs|data|src|scripts)\/)?[\w./-]*\b[\w-]+\.(?:csv|md|ts|json|mjs|py|xlsx?|zip)\b/;
const CODE = /\b[a-z][a-z0-9]*(?:_[a-z0-9]+)+\b/g;

/** What nobody should have to read. The tests hold every text against it. */
export const UNREADABLE =
  /\b[a-z][a-z0-9]*(?:_[a-z0-9]+)+\b|\.(?:csv|md|ts|json|xlsx)\b|\blog odds\b|awaiting a study|→|\b[a-z]{4,}[A-Z][a-z]+/;

/** "d1" and "top10" are names of bands in our tables. */
const bands = (text: string) =>
  text
    .replace(/\bd(10|[1-9]) ?(?:-|–|to) ?d(10|[1-9])\b/g, 'tenths $1 to $2')
    .replace(/\bd(10|[1-9])\b/g, 'tenth $1')
    .replace(/\btop(10|1)\b/g, 'top $1%')
    .replace(/\bbottom(\d0)\b/g, 'lowest $1%');

/** Our notes and methods, as sentences without code. */
export function plainText(text: string): string {
  return bands(text)
    .replace(/\s*\((?:method|see) [^()]*\)/g, '')
    .replace(/,? awaiting a study/g, '')
    .replace(/ by method m_\w+/g, '')
    .split(/(?<=[.!?;])\s+/)
    .filter(sentence => !FILE.test(sentence))
    .join(' ')
    .replace(/, as in m_\w+/g, '')
    .replace(/ as in m_\w+/g, '')
    .replace(CODE, code => WHAT.get(code) ?? code.replace(/^m_/, '').replaceAll('_', ' '))
    .replace(/\b[a-z]{4,}[A-Z][a-z]+/g, word =>
      word.replace(/[A-Z]/g, letter => ` ${letter.toLowerCase()}`),
    )
    .trim();
}

/** A formula keeps its form, with words for its parts. */
export const plainFormula = (formula: string) =>
  bands(formula).replace(CODE, code => code.replaceAll('_', ' '));

const BRACKET_WITH_CODE =
  /\s*\([^()]*(?:_|::|@|dataflow|LNS\d|\b\d{5}\b|endpoint|https?:)[^()]*\)/g;
const TAIL_WITH_CODE =
  /(?:,| series| as published in ILOSTAT indicators| \(?indicators?)\s*[A-Z][A-Z0-9]*(?:[._][A-Z0-9]+)+.*$|, (?:SDGSUICIDE|via the .*)$/;

/** A study is named by its authors, so its publisher says nothing more. */
const isStudy = (title: string) => /\(\d{4}\)\. /.test(title);

/** Who says a number. For what we worked out ourselves, how: the source is only our own table. */
export function originName({
  source,
  method,
  locator,
}: Pick<FactRecord, 'source' | 'method' | 'locator'>): string | undefined {
  if (!source || !method || !isOwn(source)) {
    return source && sourceName(source);
  }
  // Nobody is similar to the world. There, and where too few similar countries have a figure, all that have one were taken.
  return method.id === 'm_fill_median' && /\ball (?:\d+ |measured )?countries\b/i.test(locator)
    ? 'Middle value of all countries that have a figure'
    : plainText(method.title);
}

/** The source gives fifths of the people. We gave both tenths of a fifth the same, so they aren't published numbers. */
export const isSplit = ({ method }: Pick<FactRecord, 'method'>) =>
  method?.id === 'm_quintile_to_decile';

export const isOwn = ({ publisher }: Pick<SourceRecord, 'publisher'>) =>
  publisher.startsWith('If AI Works');

/** One plain name: "World Bank, World Development Indicators". Codes stand in the exact place. */
export function sourceName({
  title,
  publisher,
}: Pick<SourceRecord, 'title' | 'publisher'>): string {
  if (isStudy(title)) {
    return title;
  }
  const plain = title
    .replace(BRACKET_WITH_CODE, '')
    .replace(TAIL_WITH_CODE, '')
    .replace(/ database, series from: .*$/, '')
    .replace(/, pip endpoint.*$/, '')
    .replace(/^ILOSTAT, /, '')
    .trim();
  const [house = ''] = publisher.replace(/\s*\([^()]*\)/g, '').split(', ');
  if (isOwn({ publisher }) || plain.startsWith(house)) {
    return plain;
  }
  return `${house}, ${plain.charAt(0).toUpperCase()}${plain.slice(1)}`;
}

const MONEY_KIND: Readonly<Record<string, string>> = {
  target: 'its central bank sets its own rate',
  union: 'it shares a currency with other countries',
  peg: 'its currency is held to another one',
  basket: 'its currency is steered against several others',
  dollarised: 'it uses the money of another country',
  none: 'none of the kinds that we can model',
};

/** A record that says which kind something is has a 1 as its number. This is what it means, or nothing for a real number. */
export const kindWords = ({
  indicator,
  category,
}: Pick<FactRecord, 'indicator' | 'category'>): string | undefined => {
  const words =
    indicator === 'monetary_regime' ? MONEY_KIND[category.split('|')[0] ?? ''] : undefined;
  return words && `How its money works: ${words}`;
};
