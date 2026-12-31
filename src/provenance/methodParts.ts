/** The words of a method, cut into parts that a person can read one by one. */
import { plainText } from './plain';

export interface MethodPart {
  readonly title?: string;
  readonly text: string;
}

/** So long a paragraph may get where the data set no breaks of its own. */
const LONG = 300;

/** Sentences that stand together until the paragraph is long enough. */
function paragraphs(text: string): string[] {
  const parts: string[] = [];
  for (const sentence of text.split(/(?<=[.!?])\s+(?=[A-Z])/)) {
    const last = parts.at(-1);
    if (last !== undefined && last.length + sentence.length < LONG) {
      parts[parts.length - 1] = `${last} ${sentence}`;
    } else {
      parts.push(sentence);
    }
  }
  return parts;
}

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/**
 * In model/methods.ts a blank line begins a new paragraph, and a first line of its own, without a point at its end, is its title.
 * A text without blank lines is cut at "Step 1:", "Step 2:", and where a paragraph gets too long.
 */
export function methodParts(explanation: string): MethodPart[] {
  const blocks = explanation.trim().split(/\r?\n[ \t]*\r?\n/);
  const isSet = blocks.length > 1;
  const parts = isSet
    ? blocks.map((block): MethodPart => {
        const [first = '', ...rest] = block.trim().split(/\r?\n/);
        return rest.length > 0 && !/[.!?]$/.test(first.trim())
          ? { title: first.trim(), text: rest.join(' ') }
          : { text: [first, ...rest].join(' ') };
      })
    : explanation.split(/\b(?=Step \d+:)/).map((block): MethodPart => {
        const [, title, text = block] = /^(Step \d+):\s*(.*)$/s.exec(block) ?? [];
        return title ? { title, text } : { text };
      });
  return parts.flatMap(({ title, text }) => {
    const plain = capital(plainText(text));
    return (isSet ? [plain] : paragraphs(plain))
      .filter(one => one !== '')
      .map((one, index) =>
        title && index === 0 ? { title: plainText(title), text: one } : { text: one },
      );
  });
}

/** The first sentence, without what stands in brackets, such as names of files and codes. */
function gist(text: string): string {
  const plain = text.replace(/\s*\([^()]*\)/g, '').trim();
  return capital(/^.*?[.!?](?=\s+[A-Z]|$)/s.exec(plain)?.[0] ?? plain);
}

/** The gist of a method: the first sentence of each step, or of the whole where it has no steps. */
export function shortSteps(explanation: string): string[] {
  const parts = methodParts(explanation);
  const steps = parts.filter(({ title }) => /^Step \d/.test(title ?? ''));
  const intro = parts.slice(0, 1).filter(({ title }) => title === undefined);
  return (steps.length > 0 ? [...intro, ...steps] : parts.slice(0, 1))
    .map(({ text }) => gist(text))
    .filter(step => step !== '');
}
