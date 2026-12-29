import { cleanup, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, expect, test } from 'vitest';
import { SheetHost } from '../provenance/SheetHost';
import { MapLegend } from './MapLegend';
import { MAP_TOPICS, type Colouring } from './mapTopics';

afterEach(cleanup);

test('the legend names every border between two colours, not only both ends', () => {
  // Out of work: a country with 9% must not read like one with 39%.
  const colouring: Colouring = {
    paints: new Map([['USA', { step: 1, estimated: false } as never]]),
    breaks: [0.03, 0.045, 0.06, 0.089],
    lowest: 0.001,
    highest: 0.39,
    anyEstimated: false,
    spending: 0,
  };
  const topic = MAP_TOPICS.find(({ name }) => name === 'Out of work')!;
  const { container } = render(
    <MemoryRouter>
      <SheetHost>
        <MapLegend topic={topic} colouring={colouring} onTopic={() => undefined} />
      </SheetHost>
    </MemoryRouter>,
  );
  const ticks = [...container.querySelectorAll('ol[aria-hidden] li')].map(li => li.textContent);
  expect(ticks).toEqual(['0.1%', '3', '4.5', '6', '8.9', '39%']);
});

test('money in thousands stands on one line, and long ends get more room (UX, task 208)', () => {
  const show = (name: string, colouring: Colouring) => {
    const topic = MAP_TOPICS.find(t => t.name === name)!;
    const { container } = render(
      <MemoryRouter>
        <SheetHost>
          <MapLegend topic={topic} colouring={colouring} onTopic={() => undefined} />
        </SheetHost>
      </MemoryRouter>,
    );
    const legend = container.firstElementChild as HTMLElement;
    const ticks = [...container.querySelectorAll('ol[aria-hidden] li')].map(li => li.textContent);
    cleanup();
    return { ticks, wide: legend.dataset.wide, roomy: legend.dataset.roomy };
  };
  const base = {
    paints: new Map([['USA', { step: 1, estimated: false } as never]]),
    anyEstimated: false,
    spending: 0,
  };
  expect(
    show('Economy per person', {
      ...base,
      breaks: [2330, 5500, 13900, 34400],
      lowest: 254,
      highest: 147000,
    }),
  ).toEqual({
    ticks: ['$254', '2.3k', '5.5k', '14k', '34k', '$147k'],
    wide: undefined,
    roomy: 'true',
  });
  expect(
    show('State debt', { ...base, breaks: [0.35, 0.49, 0.6, 0.84], lowest: 0.016, highest: 2.05 })
      .roomy,
  ).toBe('true');
});
