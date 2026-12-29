import { useScenario } from '../curves/useScenario';
import { answersOf } from '../scenario/useBuilder';
import { besideIn, comparedIn, policyIn, shockIn, toSearch } from './address';

/** The link to a screen with curves: country, dials, month, the shock it stands inside and the future or country beside it. */
export function linkTo(pathname: string, search: string, month: number): string {
  const { curves, outputKept, benefits, compared, policy, beside } = useScenario.getState();
  const { origin, pathname: page } = window.location;
  const within = shockIn(search);
  const setup = { draft: curves.draft, outputKept, benefits };
  const other = comparedIn(pathname, within, compared.other);
  const answer = policyIn(pathname, within, policy);
  const country = besideIn(pathname, within, beside);
  const answers = answersOf(curves.draft);
  return `${origin}${page}#${pathname}${toSearch(setup, month, within, other, answer, country, answers)}`;
}
