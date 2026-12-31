/** Need of child care (../model/needOfCare.ts), as a pure function. The rule and these proofs: docs/model/need.md. */
import { describe, expect, it } from 'vitest';
import { beginChildCare, type ChildCareNews, type ChildCareSetup } from '../model/needOfCare';
import { random } from '../random';

const SEED = 1268;
const off = (a: number, b: number): number => Math.abs(a - b);
/** The same part of all people at work lose their job. */
const lost = (part: number, change: Partial<ChildCareNews> = {}): ChildCareNews => ({
  jobs: { men: 1 - part, women: 1 - part, parentAlone: 1 - part },
  state: 1,
  buy: 1,
  ...change,
});

interface Drawn {
  readonly seen: string;
  readonly setup: ChildCareSetup;
  readonly draw: () => number;
}
function drawn(count: number, change: Partial<ChildCareSetup> = {}): Drawn[] {
  const draw = random(SEED);
  return Array.from({ length: count }, (_, k) => {
    const [couples, men, women, parentAlone] = [
      draw(),
      0.05 + 0.95 * draw(),
      0.05 + 0.95 * draw(),
      0.05 + 0.95 * draw(),
    ];
    const families = { couples, alone: 1 - couples, men, women, parentAlone };
    const setup = { families, staysHome: draw(), statePays: draw(), ...change };
    return { seen: `seed ${SEED}, case ${k}: ${JSON.stringify(setup)}`, setup, draw };
  });
}

describe('need of child care', () => {
  // Identity.
  it('ND1 without a shock as many places are wanted as at the start', () => {
    for (const { seen, setup } of drawn(200)) {
      const now = beginChildCare(setup)(lost(0));
      expect(off(now.places, 1), seen).toBeLessThan(1e-12);
      expect(off(now.atHome, 0), seen).toBeLessThan(1e-12);
      expect(off(now.free, 0), seen).toBeLessThan(1e-12);
    }
  });

  // Identity.
  it('ND2 where nobody stays at home and the state pays nothing, it is what families buy', () => {
    for (const { seen, setup, draw } of drawn(200, { staysHome: 0, statePays: 0 })) {
      const buy = 0.3 + draw();
      expect(
        off(beginChildCare(setup)(lost(0.6 * draw(), { buy })).places, buy),
        seen,
      ).toBeLessThan(1e-12);
    }
  });

  // Against counting: 200,000 families one by one, each parent with the same chance as anybody else to lose the job.
  it('ND3 a child is with a parent or in a place, never both, as counting families one by one gives', () => {
    for (const { seen, setup, draw } of drawn(3, { staysHome: 1, statePays: 0 })) {
      const { couples, men, women, parentAlone } = setup.families;
      const part = 0.1 + 0.4 * draw();
      let [before, after] = [0, 0];
      for (let k = 0; k < 200_000; k++) {
        const parents = draw() < couples ? [men, women] : [parentAlone];
        const work = parents.map(chance => draw() < chance);
        const still = work.map(atWork => atWork && draw() >= part);
        before += work.every(Boolean) ? 1 : 0;
        after += still.every(Boolean) ? 1 : 0;
      }
      const now = beginChildCare(setup)(lost(part));
      expect(off(now.places, after / before), seen).toBeLessThan(0.01);
      expect(off(now.places + now.atHome, 1), seen).toBeLessThan(1e-12);
    }
  });

  // Consequence: a couple has two jobs to lose, a parent alone one.
  it('ND4 for each 1% of jobs lost between 1 and 2% fewer places are wanted, where all those children stay at home', () => {
    for (const { seen, setup } of drawn(200, { staysHome: 1 })) {
      const fewer = 1 - beginChildCare(setup)(lost(1e-4)).places;
      expect(fewer, seen).toBeGreaterThanOrEqual(1e-4 - 1e-12);
      expect(fewer, seen).toBeLessThanOrEqual(2e-4 + 1e-12);
    }
  });

  // Theory: a child whose parents both lost the job is counted once.
  it('ND5 twice the shock never takes more than twice the places', () => {
    for (const { seen, setup, draw } of drawn(200)) {
      const part = 0.5 * draw();
      const wanted = beginChildCare(setup);
      const [once, twice] = [part, 2 * part].map(one => 1 - wanted(lost(one)).places);
      expect(twice, seen).toBeLessThanOrEqual(2 * once! + 1e-12);
      expect(twice, seen).toBeGreaterThanOrEqual(once! - 1e-12);
    }
  });

  // Identity: every dollar of the bill of the start is paid by families, is left to them, or was the state's.
  it('ND6 what families no longer pay for places they have for other things', () => {
    for (const { seen, setup, draw } of drawn(200)) {
      const now = beginChildCare(setup)(
        lost(0.5 * draw(), { state: 0.5 + draw(), buy: 0.3 + 0.7 * draw() }),
      );
      expect(off(now.paid.families + now.free, 1 - setup.statePays), seen).toBeLessThan(1e-12);
      expect(off(now.paid.families + now.paid.state, now.places), seen).toBeLessThan(1e-12);
      expect(now.free, seen).toBeGreaterThanOrEqual(-1e-12);
    }
  });

  it('ND7 where the state pays all and goes on paying, lower incomes move nothing', () => {
    for (const { seen, setup, draw } of drawn(200, { statePays: 1 })) {
      const wanted = beginChildCare(setup);
      const part = 0.5 * draw();
      expect(
        off(wanted(lost(part, { buy: 0.2 })).places, wanted(lost(part)).places),
        seen,
      ).toBeLessThan(1e-12);
    }
  });

  it('ND8 when all jobs are back so are all children, whatever was before', () => {
    for (const { seen, setup, draw } of drawn(50)) {
      const wanted = beginChildCare(setup);
      wanted(lost(draw()));
      expect(off(wanted(lost(0)).places, 1), seen).toBeLessThan(1e-12);
    }
  });

  it('ND9 more jobs than at the start never ask for more places than there are children', () => {
    for (const { seen, setup, draw } of drawn(200)) {
      const { couples, alone, men, women, parentAlone } = setup.families;
      const all = (couples + alone) / (couples * men * women + alone * parentAlone);
      expect(beginChildCare(setup)(lost(-3 * draw())).places, seen).toBeLessThanOrEqual(all + 1e-9);
    }
  });

  it('refuses families where no parents work', () => {
    const families = { couples: 1, alone: 0, men: 0.9, women: 0, parentAlone: 0.5 };
    expect(() => beginChildCare({ families, staysHome: 1, statePays: 0 })).toThrow('No family');
  });
});
