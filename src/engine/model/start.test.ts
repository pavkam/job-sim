import { expect, it } from 'vitest';
import { factKey, GROUP_IDS, type FactKey, type GroupId } from '../../contract';
import { EXAMPLE_EFFECTS, exampleCountry } from '../example';
import { TAXONOMY } from '../taxonomy';
import { readEffects } from './effects';
import { prepare } from './start';

const GROUPS: Readonly<Record<GroupId, number>> = {
  farming: 0.3,
  factory: 0.1,
  trades: 0.2,
  services: 0.2,
  care: 0.1,
  office: 0.05,
  knowledge: 0.04,
  executive: 0.01,
};
const people = Object.fromEntries(
  GROUP_IDS.map((id): [FactKey, number] => [factKey('employment_by_group', id), GROUPS[id]]),
);
const start = (more: Readonly<Record<FactKey, number>>) => {
  const country = exampleCountry('PER', { ...people, ...more });
  return prepare(country, readEffects(EXAMPLE_EFFECTS, country), TAXONOMY);
};

it('puts nobody of a group into a business where the survey found none of them', () => {
  const { jobs, sectors } = start({
    ...Object.fromEntries(
      TAXONOMY.sectors.map(({ id }) => [factKey('employment_by_sector', id), 0]),
    ),
    [factKey('employment_by_sector', 'agri')]: 0.3,
    [factKey('employment_by_sector', 'construction')]: 0.2,
    [factKey('employment_by_sector', 'retail')]: 0.5,
    [factKey('group_by_sector', 'agri', 'farming')]: 1,
    [factKey('group_by_sector', 'construction', 'trades')]: 1,
  });
  const at = (sector: string, group: GroupId): number =>
    sectors.jobs[
      TAXONOMY.sectors.findIndex(({ id }) => id === sector) * GROUP_IDS.length +
        GROUP_IDS.indexOf(group)
    ]!;

  const farmers = jobs[GROUP_IDS.indexOf('farming')]!;
  expect(at('agri', 'farming') / farmers).toBeGreaterThan(0.95);
  expect(at('construction', 'farming') / farmers).toBeCloseTo(0, 3);
  expect(at('agri', 'services') / farmers).toBeCloseTo(0, 3);
  // Nothing is known about shops, so all others find their place there.
  expect(at('retail', 'services') / jobs[GROUP_IDS.indexOf('services')]!).toBeCloseTo(1, 2);
});

it('lets farmers earn no more than farming makes, and gives the rest of all pay to the others', () => {
  const farms = (made: number) =>
    start({
      [factKey('employment_by_sector', 'agri')]: 0.3,
      [factKey('sector_value_added', 'agri')]: made,
      ...Object.fromEntries(GROUP_IDS.map(id => [factKey('pay_by_group', id), 1])),
      [factKey('pay_by_group', 'farming')]: 0.8,
      labour_share: 0.6,
    });
  const farmer = GROUP_IDS.indexOf('farming');
  const nurse = GROUP_IDS.indexOf('care');
  const [poor, rich] = [farms(0.06), farms(0.3)];

  expect(poor.income[farmer]! * poor.jobs[farmer]!).toBeLessThan(0.06 * poor.gdp);
  expect(poor.income[farmer]!).toBeLessThan(rich.income[farmer]! / 3);
  expect(poor.income[nurse]!).toBeGreaterThan(rich.income[nurse]!);
  for (const { income, jobs, labourIncome } of [poor, rich]) {
    expect(income.reduce((sum, own, g) => sum + own * jobs[g]!, 0) / labourIncome).toBeCloseTo(
      1,
      6,
    );
  }
});
