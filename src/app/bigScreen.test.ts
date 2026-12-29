import { describe, expect, it } from 'vitest';
import { hasLargeText, scaleFor } from './bigScreen';

/** A window with tabs and an address bar, zoomed by the visitor. */
const zoomed = (width: number, height: number, zoom = 1, bars = 90) => ({
  innerWidth: Math.floor(width / zoom),
  innerHeight: Math.floor(height / zoom),
  outerWidth: width,
  outerHeight: height + bars,
});

it('draws nothing larger unless somebody asked for it', () => {
  expect(hasLargeText()).toBe(false);
});

describe('the scale of a page with large text', () => {
  it.each([
    [1440, 900],
    [1366, 650],
    [768, 1024],
    [390, 844],
    [1920, 800],
  ])('leaves a window of %i by %i alone', (width, height) => {
    expect(scaleFor(zoomed(width, height))).toBe(1);
  });

  it.each([
    [1600, 900, 1.111],
    [1920, 950, 1.173],
    [1920, 1080, 1.333],
    [2560, 1440, 1.778],
  ])('fills %i by %i with a larger page', (width, height, scale) => {
    expect(scaleFor(zoomed(width, height))).toBeCloseTo(scale, 3);
  });

  it.each([
    [1600, 900],
    [1920, 950],
    [1920, 1080],
    [2560, 1300],
    [2560, 1440],
  ])('never takes back what a visitor zooms, at %i by %i', (width, height) => {
    const steps = [1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3];
    const seen = steps.map(zoom => zoom * scaleFor(zoomed(width, height, zoom)));
    expect(seen[1]).toBeGreaterThan(seen[0]! * 1.05);
    seen.slice(1).forEach((size, k) => expect(size).toBeGreaterThan(seen[k]! * 0.995));
  });

  it('does not take a bar at the side for a zoom', () => {
    const withBar = { innerWidth: 1620, innerHeight: 950, outerWidth: 1920, outerHeight: 1040 };
    expect(scaleFor(withBar)).toBeCloseTo(1620 / 1440, 3);
  });
});
