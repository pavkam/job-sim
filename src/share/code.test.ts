import { describe, expect, test } from 'vitest';
import { GROUP_IDS, LAST_YEAR } from '../contract';
import { pullLine, respanDraft, type CurveDraft } from '../curves/shape';
import { STORIES } from '../curves/stories';
import { scenarioFor } from '../curves/useScenario';
import { besideIn, fromSearch, policyIn, shockIn, toSearch } from './address';
import { TAXONOMY } from '../engine/taxonomy';
import { decode, encode, sameSetup, type Setup } from './code';
import firstLinks from './firstLinks.json';

const setup = (draft: CurveDraft): Setup => ({ draft, outputKept: 0.8, benefits: 1 });
const first = STORIES[0]!.draft;
const pulled: CurveDraft = {
  ...first,
  groups: {
    ...first.groups,
    office: {
      ...first.groups.office,
      lost: pullLine(first.groups.office.lost, first, 2033, 0.123456789, 2),
    },
  },
};

describe('the text of a link', () => {
  test.each([...STORIES.map(({ draft }) => draft), pulled])(
    'gives the engine the very same scenario',
    draft => {
      const [sent, got] = [setup(draft), decode(encode(setup(draft)))!];
      expect(JSON.stringify(scenarioFor('PRT', got))).toBe(
        JSON.stringify(scenarioFor('PRT', sent)),
      );
    },
  );

  test.each(STORIES.map(story => [story.name, story] as const))(
    '%s comes back as the very same story',
    (_, { draft }) => {
      expect(decode(encode(setup(draft)))).toEqual(setup(draft));
      expect(decode(encode(setup(draft)))?.draft).toBe(draft);
    },
  );

  test('drawn curves come back within half a step, and stay the same from then on', () => {
    const once = decode(encode(setup(pulled)))!;
    for (const id of GROUP_IDS) {
      for (const which of ['lost', 'created'] as const) {
        const [now, before] = [once.draft.groups[id][which], pulled.groups[id][which]];
        expect([now.start, now.end]).toEqual([before.start, before.end]);
        now.values.forEach((value, k) =>
          expect(Math.abs(value - before.values[k]!)).toBeLessThanOrEqual(0.0000051),
        );
      }
    }
    expect(decode(encode(once))).toEqual(once);
  });

  test('which occupations lose the jobs comes along, and a link without it means evenly', () => {
    const evenly = STORIES.find(({ draft }) => draft.lossesWithin === undefined)!.draft;
    const exposed: CurveDraft = { ...evenly, lossesWithin: 'exposure' };
    const [sent, got] = [setup(exposed), decode(encode(setup(exposed)))!];
    expect(scenarioFor('PRT', got)).toEqual(scenarioFor('PRT', sent));
    expect(scenarioFor('PRT', got).lossesWithin).toBe('exposure');
    expect(decode(encode(setup(evenly)))!.draft.lossesWithin).toBeUndefined();
  });

  test('every occupation has its place in a link', () => {
    const top = TAXONOMY.occupations.filter(({ parent }) => parent === undefined);
    const weights = Object.fromEntries(top.map(({ id }, k) => [id, (k + 1) / 63]));
    const weighed: CurveDraft = { ...STORIES[0]!.draft, lossesByOccupation: weights };
    expect(decode(encode(setup(weighed)))!.draft.lossesByOccupation).toEqual(weights);
    expect(sameSetup(setup(weighed), setup(STORIES[0]!.draft))).toBe(false);
  });

  test.each(STORIES.map(({ id, draft }) => [id, draft] as const))(
    'a link to %s that somebody sent before still opens that story, and the new one is short',
    (id, draft) => {
      const sent = decode(firstLinks[id])!;
      expect(sent.draft).toBe(draft);
      expect(sent).toMatchObject({ outputKept: 0.8, benefits: 1 });
      expect(encode(sent)).toHaveLength(3);
    },
  );

  test('a link to drawn curves that somebody sent before opens the same run, and says only what was drawn now', () => {
    const sent = decode(firstLinks.drawn)!;
    const got = decode(encode(sent))!;
    expect(got).toMatchObject({ outputKept: 0.5, benefits: 0.6 });
    expect(JSON.stringify(scenarioFor('PRT', got))).toBe(
      JSON.stringify(scenarioFor('PRT', { ...setup(pulled), outputKept: 0.5, benefits: 0.6 })),
    );
    expect(encode(sent).length).toBeLessThan(80);
  });

  test('curves that no story has come back too, whichever groups are alike', () => {
    const [desk, robots] = [STORIES[0]!.draft, STORIES[2]!.draft];
    const mixed: CurveDraft = {
      ...desk,
      groups: { ...desk.groups, trades: robots.groups.factory, factory: robots.groups.factory },
    };
    const pay = first.groups.office.pay.map(() => 1.2);
    const paid: CurveDraft = {
      ...desk,
      groups: {
        ...desk.groups,
        office: { ...desk.groups.office, pay },
        knowledge: { ...desk.groups.knowledge, pay },
      },
    };
    const years = respanDraft(mixed, { from: 2026, to: 2033 });
    for (const draft of [mixed, paid, years]) {
      const got = decode(encode(setup(draft)))!;
      expect(JSON.stringify(scenarioFor('PRT', got))).toBe(
        JSON.stringify(scenarioFor('PRT', setup(draft))),
      );
    }
  });

  test('companies that make more than before come back from a link', () => {
    const sent = { ...setup(pulled), outputKept: 1.5, benefits: 2 };
    expect(decode(encode(sent))).toMatchObject({ outputKept: 1.5, benefits: 2 });
  });

  test('the longest span fits into an address', () => {
    const long = respanDraft(pulled, { from: 2026, to: LAST_YEAR });
    expect(encode(setup(long)).length).toBeLessThan(2500);
  });

  test('a cut, longer or changed text is refused', () => {
    const text = encode(setup(pulled));
    const damaged = [
      '',
      '1',
      '2',
      '2A',
      '2AA',
      '2AABT',
      '2H',
      '2BZ',
      text.slice(0, -1),
      `${text}A`,
      `1${text.slice(1)}`,
      `3${text.slice(1)}`,
      `${text.slice(0, 9)}*${text.slice(10)}`,
    ];
    for (const one of damaged) {
      expect(decode(one)).toBeUndefined();
    }
  });

  test('a share above everyone is refused', () => {
    const text = firstLinks.drawn.replace('~', '');
    // Version, two years and two dials, then start and end of the first line, then its first share.
    expect(decode(`${text.slice(0, 9)}___${text.slice(12)}`)).toBeUndefined();
  });
});

describe('the address', () => {
  test('holds the month that the stage names', () => {
    const search = toSearch(setup(first), 78);
    expect(search).toMatch(/&at=2033-07$/);
    expect(fromSearch(search)).toEqual({ setup: setup(first), month: 78, older: false });
  });

  test('knows the end of the run, and leaves out its start', () => {
    expect(fromSearch(toSearch(setup(first), 228))).toMatchObject({ month: 228 });
    expect(toSearch(setup(first), 0)).toBe(toSearch(setup(first)));
  });

  test('keeps the country with the shock, when the screen shows another one', () => {
    const search = toSearch(setup(first), 78, 'USA');
    expect(shockIn(search)).toBe('USA');
    expect(fromSearch(search)).toMatchObject({ month: 78 });
    expect(shockIn('?within=nonsense')).toBeUndefined();
  });

  test('carries the future it is compared with, also its dials, and refuses a damaged one', () => {
    const other: Setup = { ...setup(pulled), benefits: 0.5 };
    const search = toSearch(setup(first), 78, undefined, other);
    const got = fromSearch(search);
    expect(got).toMatchObject({ setup: setup(first), month: 78, other: { benefits: 0.5 } });
    expect(got !== 'damaged' && got?.other && encode(got.other)).toBe(encode(other));
    expect(fromSearch(toSearch(setup(first), 78))).not.toHaveProperty('other');
    expect(fromSearch(search.replace(/&c=.*/, '&c=nonsense'))).toBe('damaged');
  });

  test('knows when the data is another one', () => {
    const search = toSearch(setup(first)).replace(/&v=.*/, '&v=before');
    expect(fromSearch(search)).toMatchObject({ older: true });
  });

  test('without curves says nothing, and with bad ones that it is damaged', () => {
    expect(fromSearch('')).toBeUndefined();
    expect(fromSearch('?s=nonsense')).toBe('damaged');
    expect(fromSearch(`${toSearch(setup(first))}&at=2046-01`)).toBe('damaged');
    expect(fromSearch(`${toSearch(setup(first))}&at=2033-13`)).toBe('damaged');
  });
});

describe('the answer from "What could be done?" in a link (task 230)', () => {
  test('it comes back as it went, and an old link without it opens without one', () => {
    const answered = toSearch(setup(first), 40, undefined, undefined, 'shortTime');
    expect(answered).toMatch(/&p=shortTime$/);
    expect(fromSearch(answered)).toMatchObject({ policy: 'shortTime', month: 40 });
    expect(fromSearch(toSearch(setup(first), 40))).not.toHaveProperty('policy');
  });

  test('an answer nobody knows makes the link damaged, never a run without it', () => {
    expect(fromSearch(`${toSearch(setup(first), 40)}&p=moonTax`)).toBe('damaged');
  });

  test('it is kept only on Watch for one country', () => {
    expect(policyIn('/country/DEU/watch', undefined, 'training')).toBe('training');
    expect(policyIn('/country/DEU/shape', undefined, 'training')).toBeUndefined();
    expect(policyIn('/country/WLD/watch', undefined, 'training')).toBeUndefined();
    expect(policyIn('/country/MEX/watch', 'USA', 'training')).toBeUndefined();
  });
});

describe('another country in a link (task 313)', () => {
  test('with=ISO3 comes back, only on Watch for one country, and a broken one is damaged', () => {
    const [first] = STORIES;
    const own = { draft: first!.draft, outputKept: 0.8, benefits: 1 };
    const search = toSearch(own, 40, undefined, undefined, undefined, 'DEU');
    expect(search).toContain('&with=DEU');
    expect(fromSearch(search)).toMatchObject({ beside: 'DEU', month: 40 });
    expect(fromSearch(toSearch(own, 40))).not.toHaveProperty('beside');
    expect(fromSearch(search.replace('with=DEU', 'with=de'))).toBe('damaged');
    expect(besideIn('/country/USA/watch', undefined, 'DEU')).toBe('DEU');
    expect(besideIn('/country/USA/shape', undefined, 'DEU')).toBeUndefined();
    expect(besideIn('/country/WLD/watch', undefined, 'DEU')).toBeUndefined();
    expect(besideIn('/country/MEX/watch', 'USA', 'DEU')).toBeUndefined();
  });
});
