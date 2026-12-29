import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { followWindow, setLargeText, windowSize } from './bigScreen';
import { LargeText } from './LargeText';

const root = document.documentElement;

function resizeTo(innerWidth: number, innerHeight: number) {
  Object.assign(window, {
    innerWidth,
    innerHeight,
    outerWidth: innerWidth,
    outerHeight: innerHeight + 90,
  });
  act(() => void window.dispatchEvent(new Event('resize')));
}

afterEach(() => act(() => setLargeText(false)));

it('makes the whole page larger at once and keeps that for the next visit', () => {
  followWindow();
  resizeTo(1920, 1080);
  render(<LargeText />);
  const large = screen.getByRole('switch', { name: 'Large text' });
  expect(large.getAttribute('aria-checked')).toBe('false');
  expect(root.dataset.wide).toBe('true');

  fireEvent.click(large);
  expect(large.getAttribute('aria-checked')).toBe('true');
  expect(windowSize()).toEqual({ width: 1440, height: 810 });
  expect(root.dataset.wide).toBe('false');
  expect(localStorage.getItem('large-text')).toBe('yes');

  fireEvent.click(large);
  expect(windowSize()).toEqual({ width: 1920, height: 1080 });
  expect(localStorage.getItem('large-text')).toBeNull();
});

it('is not there where the window has no room for larger text', () => {
  followWindow();
  resizeTo(1440, 900);
  render(<LargeText />);
  expect(screen.queryByRole('switch')).toBeNull();
});
