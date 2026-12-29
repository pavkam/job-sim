import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { color, groupColor, mapNone, mapRamp } from '../../src/design/tokens.ts';

const css = readFileSync(new URL('../../src/design/tokens.css', import.meta.url), 'utf8');
const kebab = (name: string) => name.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);

function cssColor(name: string): string | undefined {
  return new RegExp(`--${name}: (#[0-9a-f]{6});`).exec(css)?.[1];
}

test('tokens.ts and tokens.css name the same colours', () => {
  for (const [name, value] of Object.entries(color)) {
    expect(cssColor(kebab(name)), name).toBe(value);
  }
  for (const [group, value] of Object.entries(groupColor)) {
    expect(cssColor(`group-${group}`), group).toBe(value);
  }
  mapRamp.forEach((value, step) => expect(cssColor(`map-${step + 1}`)).toBe(value));
  expect(cssColor('map-none')).toBe(mapNone);
});
