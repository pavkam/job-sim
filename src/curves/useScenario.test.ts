import { beforeEach, expect, test } from 'vitest';
import type { Setup } from '../share/code';
import { choices, spokenName } from './futures';
import { STORIES } from './stories';
import { useScenario } from './useScenario';

const [desk, inTime, robots] = STORIES.map(({ draft }) => draft);
const setup = (draft = desk!): Setup => ({ draft, outputKept: 0.8, benefits: 1 });
const drawn = setup({ ...robots!, to: robots!.to - 1 });
const start = useScenario.getState();
const compared = () => useScenario.getState().compared;

beforeEach(() => useScenario.setState(start, true));

test('one comparison at a time: a country takes the answer and the other future back, and they take the country back', () => {
  const { standBeside, choosePolicy, compareWith } = useScenario.getState();
  const now = () => {
    const { beside, policy, compared } = useScenario.getState();
    return { beside, policy, other: compared.other };
  };
  const { curves, outputKept, benefits } = useScenario.getState();
  const future = { name: 'Another one', draft: curves.draft, outputKept, benefits: benefits + 0.1 };

  choosePolicy('training');
  standBeside('DEU');
  expect(now()).toEqual({ beside: 'DEU', policy: null, other: null });
  choosePolicy('training');
  expect(now()).toMatchObject({ beside: null, policy: 'training' });
  standBeside('DEU');
  compareWith(future);
  expect(now()).toMatchObject({ beside: null, other: future });
  standBeside('DEU');
  expect(now()).toEqual({ beside: 'DEU', policy: null, other: null });
  standBeside(null);
  expect(now()).toEqual({ beside: null, policy: null, other: null });
});

test('the comparison of a link stands beside the run, also after it is watched', () => {
  for (const mine of [setup(), setup(robots)]) {
    useScenario.setState(start, true);
    useScenario.getState().open(mine, setup(inTime));
    useScenario.getState().watch();
    expect(compared().other).toMatchObject({ name: 'New jobs come in time', ...setup(inTime) });
  }
});

test('curves that someone else drew are not called your own, and stand in the menu', () => {
  useScenario.getState().open(setup(), drawn);
  useScenario.getState().watch();
  const other = compared().other!;
  expect(spokenName(other)).toBe('Other curves');
  expect(choices(compared())).toContain(other);
});

test('the same story with other settings says so', () => {
  useScenario.getState().open(setup(), { ...setup(), benefits: 2 });
  expect(compared().other?.name).toBe('Software takes the desk work, other settings');
});

test('the way back to the same address keeps what is compared', () => {
  const { open, watch } = useScenario.getState();
  open(setup(), drawn);
  watch();
  const before = compared();
  open(setup(), { ...drawn });
  expect(compared()).toBe(before);
  open(setup());
  expect(compared()).toBe(before);
});

test('other curves without a comparison bring none', () => {
  const { open } = useScenario.getState();
  open(setup(), drawn);
  open(setup(robots));
  expect(compared().other).toBeNull();
});
