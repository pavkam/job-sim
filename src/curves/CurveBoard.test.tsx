import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { useEffect, useReducer } from 'react';
import { CurveBoard } from './CurveBoard';
import { historyReducer, startHistory } from './history';
import type { CurveDraft } from './shape';
import { GROUP_IDS } from '../contract';
import { FIRST_STORY } from './stories';

function Board({ employees }: { readonly employees?: Float64Array } = {}) {
  const [curves, dispatch] = useReducer(historyReducer, FIRST_STORY.draft, startHistory);
  return <CurveBoard employees={employees} curves={curves} dispatch={dispatch} />;
}

beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      private report: (entries: object[]) => void;
      constructor(report: (entries: object[]) => void) {
        this.report = report;
      }
      observe() {
        this.report([{ contentRect: { width: 320, height: 180 } }]);
      }
      disconnect() {
        this.report = () => undefined;
      }
    },
  );
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
});

afterEach(cleanup);

const officeLosses = () =>
  screen.getByRole('slider', { name: /^Jobs lost, Office and clerical\./ });
const percentIn = (text: string | null) => Number(/: ([\d.]+)%/.exec(text ?? '')?.[1]);

test('a line can be shaped with the keyboard, and undone', () => {
  render(<Board />);
  const before = officeLosses().getAttribute('aria-valuetext');
  fireEvent.keyDown(officeLosses(), { key: 'ArrowUp', shiftKey: true });
  // To the next five, so that round numbers are reached.
  expect(percentIn(officeLosses().getAttribute('aria-valuetext'))).toBe(5);
  fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
  expect(officeLosses().getAttribute('aria-valuetext')).toBe(before);
});

test('a drawing separates jobs from own work only with the starting split', () => {
  render(<Board employees={new Float64Array(GROUP_IDS.length).fill(0.6)} />);
  const office = screen.getByRole('slider', { name: /^Work taken over, Office and clerical\./ });
  expect(office.getAttribute('aria-valuetext')).toContain('of work taken over');
  fireEvent.keyDown(office, { key: 'Delete' });
  fireEvent.keyDown(office, { key: 'ArrowUp', shiftKey: true });
  const group = office.closest('section')!;
  expect(group.textContent).toContain('risk lower earnings');
  expect(group.textContent).toContain('in new jobs');
  expect(group.textContent).not.toContain('of its jobs lost');
});

test('a shape keeps the scale it was drawn at, and all graphs grow together when it needs more', () => {
  render(<Board />);
  const scales = () => screen.getAllByText(/a year$/).map(label => label.textContent);
  const first = scales();
  // Far lower losses would fit a closer look, and then everything just drawn would jump.
  for (let i = 0; i < 4; i += 1) {
    fireEvent.keyDown(officeLosses(), { key: 'ArrowDown' });
  }
  fireEvent.keyDown(officeLosses(), { key: 'Delete' });
  expect(scales()).toEqual(first);
  for (let i = 0; i < 5; i += 1) {
    fireEvent.keyDown(officeLosses(), { key: 'ArrowUp', shiftKey: true });
  }
  const grown = scales();
  expect(parseFloat(grown[0]!)).toBeGreaterThan(parseFloat(first[0]!));
  expect(new Set(grown).size).toBe(1);
  // Undo leads back to the picture that was there, not only to its curves.
  for (let i = 0; i < 5; i += 1) {
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
  }
  expect(scales()).toEqual(first);
});

test('a year handle sent to one end and back by keys leaves the curve and the scale as they were', () => {
  render(<Board />);
  const start = screen.getByRole('slider', { name: /^Jobs lost, Office and clerical: first year/ });
  const picture = () => [
    ...[2027, 2030, 2034, 2038, 2040].map(valueIn),
    ...screen.getAllByText(/a year$/).map(label => label.textContent),
  ];
  const before = picture();
  fireEvent.focus(start);
  fireEvent.keyDown(start, { key: 'End' });
  fireEvent.keyDown(start, { key: 'Home' });
  expect(picture()).toEqual(before);
  // Also after an undo in between.
  fireEvent.keyDown(start, { key: 'End' });
  fireEvent.keyDown(start, { key: 'ArrowLeft' });
  fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
  fireEvent.keyDown(start, { key: 'Home' });
  expect(picture()).toEqual(before);
});

test('the end of a line can be moved, and stays behind its start', () => {
  render(<Board />);
  const end = () =>
    screen.getByRole('slider', { name: /Jobs lost, Office and clerical: last year/ });
  fireEvent.keyDown(end(), { key: 'ArrowLeft' });
  expect(end().getAttribute('aria-valuenow')).toBe('2039');
  for (let i = 0; i < 20; i += 1) {
    fireEvent.keyDown(end(), { key: 'ArrowLeft' });
  }
  expect(end().getAttribute('aria-valuenow')).toBe('2027');
});

test('a loss of 2% and then 5% fits exactly, year by year, and stays', () => {
  let draft: CurveDraft | undefined;
  function Told() {
    const [curves, dispatch] = useReducer(historyReducer, FIRST_STORY.draft, startHistory);
    useEffect(() => {
      draft = curves.draft;
    }, [curves]);
    return <CurveBoard curves={curves} dispatch={dispatch} />;
  }
  render(<Told />);
  const all = screen.getAllByRole('group', { name: 'Ready-made curves' })[0]!;
  fireEvent.click(within(all).getByRole('button', { name: 'None' }));
  fireEvent.click(screen.getByRole('radio', { name: 'New jobs' }));
  fireEvent.click(within(all).getByRole('button', { name: 'None' }));

  const name = 'Professionals and knowledge workers';
  const slider = (line: string) =>
    screen.getByRole('slider', { name: new RegExp(`^${line}, ${name}\\.`) });
  const set = (line: string, year: number, presses: number, key = 'ArrowUp') => {
    fireEvent.focus(slider(line));
    fireEvent.keyDown(slider(line), { key: 'Home' });
    let at = Number(/^\d+/.exec(slider(line).getAttribute('aria-valuetext')!)![0]);
    for (; at !== year; at += Math.sign(year - at)) {
      fireEvent.keyDown(slider(line), { key: at < year ? 'ArrowRight' : 'ArrowLeft' });
    }
    for (let i = 0; i < presses; i += 1) {
      fireEvent.keyDown(slider(line), { key });
    }
  };
  set('Jobs lost', 2027, 4);
  set('Jobs lost', 2028, 10);
  set('New jobs', 2030, 2);
  set('New jobs', 2031, 6);
  const { pay } = draft!.groups.knowledge;
  const toPay = (year: number, wanted: number) => {
    const now = pay[year - 2027]!;
    const steps = Math.ceil(Math.abs(now - wanted) * 20 - 1e-6);
    set('Pay of new jobs', year, steps, now > wanted ? 'ArrowDown' : 'ArrowUp');
  };
  toPay(2030, 0.5);
  toPay(2031, 0.6);

  const { lost, created, pay: paid } = draft!.groups.knowledge;
  const years = (values: readonly number[]) =>
    Object.fromEntries(values.flatMap((value, k) => (value === 0 ? [] : [[2027 + k, value]])));
  expect(years(lost.values)).toEqual({ 2027: 0.02, 2028: 0.05 });
  expect(years(created.values)).toEqual({ 2030: 0.01, 2031: 0.03 });
  expect([paid[3], paid[4]]).toEqual([0.5, 0.6]);
});

const card = () => screen.getByRole('region', { name: 'Office and clerical' });
/** 320 wide with 20 on each side and 19 years, so 2027 is at 20 and every year is 15.6 further. */
const xOf = (year: number) => 20 + ((year - 2027) / 18) * 280;
const valueIn = (year: number) => {
  fireEvent.focus(officeLosses());
  fireEvent.keyDown(officeLosses(), { key: 'Home' });
  for (let k = 2027; k < year; k += 1) {
    fireEvent.keyDown(officeLosses(), { key: 'ArrowRight' });
  }
  return percentIn(officeLosses().getAttribute('aria-valuetext'));
};

test('a hand that moves sideways paints a flat stretch, in one step to undo', () => {
  render(<Board />);
  const plot = card().querySelector('[data-dragging]')!;
  Object.assign(plot, { setPointerCapture: () => undefined });
  const before = [2031, 2034, 2037].map(valueIn);
  fireEvent.pointerDown(plot, { button: 0, clientX: xOf(2031), clientY: 150 });
  for (const year of [2032, 2034, 2037]) {
    fireEvent.pointerMove(plot, { clientX: xOf(year), clientY: 151 });
  }
  fireEvent.pointerUp(plot);
  const after = [2031, 2034, 2037].map(valueIn);
  expect(new Set(after).size).toBe(1);
  expect(after).not.toEqual(before);
  fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
  expect([2031, 2034, 2037].map(valueIn)).toEqual(before);
});

test('a click only chooses the year, and minus and plus change that year alone', () => {
  render(<Board />);
  const plot = card().querySelector('[data-dragging]')!;
  Object.assign(plot, { setPointerCapture: () => undefined });
  const before = [2031, 2032, 2033].map(valueIn);
  // Far below the line, where a pull would bring it.
  fireEvent.pointerDown(plot, { button: 0, clientX: xOf(2032), clientY: 150 });
  fireEvent.pointerMove(plot, { clientX: xOf(2032) + 2, clientY: 151 });
  fireEvent.pointerUp(plot);
  expect(screen.getByRole('button', { name: 'Undo' })).toHaveProperty('disabled', true);
  fireEvent.click(screen.getByRole('button', { name: '2032: more jobs lost' }));
  fireEvent.click(screen.getByRole('button', { name: '2032: more jobs lost' }));
  const after = [2031, 2032, 2033].map(valueIn);
  expect([after[0], after[2]]).toEqual([before[0], before[2]]);
  expect(after[1]! * 2).toBe(Math.floor(before[1]! * 2) + 2);
});

test('"None" clears the chosen line of all groups, and of one card in its menu', () => {
  render(<Board />);
  const words = () =>
    screen.getAllByRole('region').map(one => one.querySelector('footer')!.textContent);
  const before = words();
  fireEvent.click(within(card()).getByRole('button', { name: /^Ready-made curves/ }));
  const lost = within(card()).getByRole('group', { name: 'Jobs lost' });
  fireEvent.click(within(lost).getByRole('button', { name: 'None' }));
  expect(words().filter(one => one?.startsWith('0% of its jobs lost'))).toHaveLength(1);
  fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
  expect(words()).toEqual(before);
  const all = screen.getAllByRole('group', { name: 'Ready-made curves' })[0]!;
  fireEvent.click(within(all).getByRole('button', { name: 'None' }));
  expect(words().every(one => one?.startsWith('0% of its jobs lost'))).toBe(true);
  expect(words().some(one => /[1-9]\d*% new by 2045/.test(one))).toBe(true);
  fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
  expect(words()).toEqual(before);
});

test('a ready-made shape is marked only while all eight curves are that shape', () => {
  render(<Board />);
  const all = screen.getAllByRole('group', { name: 'Ready-made curves' })[0]!;
  const marked = () =>
    within(all)
      .getAllByRole('button')
      .filter(one => one.getAttribute('aria-pressed') === 'true')
      .map(one => one.textContent);
  fireEvent.click(within(all).getByRole('button', { name: 'None' }));
  expect(marked()).toEqual(['None']);
  fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
  expect(marked()).toEqual([]);
  fireEvent.click(screen.getByRole('button', { name: 'Redo' }));
  expect(marked()).toEqual(['None']);
  fireEvent.keyDown(officeLosses(), { key: 'ArrowUp' });
  expect(marked()).toEqual([]);
});

test('a year says what goes in that year alone, and in all years', () => {
  render(<Board />);
  const total = /(\d+)%/.exec(card().querySelector('footer')!.textContent)![1];
  expect(officeLosses().getAttribute('aria-valuetext')).toMatch(
    new RegExp(`^2027 alone: [\\d.]+% of jobs\\. All years: ${total}%$`),
  );
});
