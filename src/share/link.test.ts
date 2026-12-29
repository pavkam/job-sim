import { afterEach, expect, test, vi } from 'vitest';
import { STORIES } from '../curves/stories';
import { useScenario } from '../curves/useScenario';
import { fromSearch, shockIn } from './address';
import { linkTo } from './link';

afterEach(() => vi.unstubAllGlobals());

test('a link carries the month, the future beside it and the shock it stands inside', () => {
  vi.stubGlobal('window', { location: { origin: 'https://a.example', pathname: '/app/' } });
  const [, second] = STORIES;
  const other = { draft: second!.draft, outputKept: 0.5, benefits: 1 };
  useScenario.setState(({ compared }) => ({
    compared: { ...compared, other: { ...other, name: '' }, picked: true },
  }));
  const partOf = (link: string) => link.slice(link.indexOf('?'));

  const alone = linkTo('/country/MEX/watch', '', 30);
  expect(alone.startsWith('https://a.example/app/#/country/MEX/watch?')).toBe(true);
  expect(fromSearch(partOf(alone))).toMatchObject({ month: 30, other: { outputKept: 0.5 } });

  // Inside another country's shock there is no other future, but the shock must not get lost.
  const inside = partOf(linkTo('/country/MEX/watch', '?within=USA', 30));
  expect(shockIn(inside)).toBe('USA');
  expect(fromSearch(inside)).not.toHaveProperty('other');
});
