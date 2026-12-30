/** Every test of the interface fails when React or anyone else complains in the console. */
import { configure } from '@testing-library/react';
import { afterEach, beforeEach, expect, vi } from 'vitest';

// On a busy computer a screen may take longer than the usual second.
configure({ asyncUtilTimeout: 20_000 });

const complaints: string[] = [];

beforeEach(() => {
  complaints.length = 0;
  vi.spyOn(console, 'error').mockImplementation((...words: unknown[]) => {
    complaints.push(words.map(String).join(' '));
  });
});

afterEach(() => {
  expect(complaints, 'complaints in the console').toEqual([]);
});
