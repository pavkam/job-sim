import { formatMoney } from '../app/format';
import type { DebtRange } from '../policies/words';
import { POLICIES } from '../contract';
import type { Run } from '../contract';
import { NAME_IN_FILES } from '../app/name';

/** The answer chosen in "What could be done?", by name, or undefined. */
export const answerName = (run: Run) =>
  POLICIES.find(answer => answer.id === run.scenario.policy)?.name;

const slug = (words: string) =>
  words
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** "if-ai-works-ind-the-state-hires-people-2045-12.png": the file names the answer too (task 270). */
export function fileName(run: Run, month: number, ending: string): string {
  // The month the stage names: at the end the last month stays, as in the picture.
  const months = run.scenario.from * 12 + Math.min(Math.max(0, Math.floor(month)), run.months - 1);
  const at = `${Math.floor(months / 12)}-${String((months % 12) + 1).padStart(2, '0')}`;
  const answer = answerName(run);
  return `${NAME_IN_FILES}-${run.scenario.where.toLowerCase()}${answer ? `-${slug(answer)}` : ''}-${ending === 'csv' ? `${run.scenario.from}-${run.scenario.to}` : at}.${ending}`;
}

/** The bill under the title of a picture with an answer: "$481bn paid by 2045, $521bn more debt in the end". */
export function billLine(
  paid: number,
  debt: number,
  until: number,
  range: DebtRange | undefined,
): string {
  const money = (value: number) => formatMoney(Math.abs(value), 'short');
  const head = `${money(paid)} paid by ${until}, `;
  if (!range) {
    return `${head}the debt still being worked out`;
  }
  // A number only when the whole range says more; otherwise open (UX, task 270).
  return range.low > 0 ? `${head}${money(debt)} more debt in the end` : `${head}the debt is open`;
}
