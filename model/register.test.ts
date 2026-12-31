import { describe, expect, it } from 'vitest';
import * as methods from './methods';
import * as sources from './sources';

describe('sources and methods in model/', () => {
  it('each have a name of their own', () => {
    for (const all of [Object.values(sources), Object.values(methods)]) {
      expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
    }
  });
});
