import { expect, test, vi } from 'vitest';
import { download } from './download';

const good = { ok: true, status: 200, json: () => Promise.resolve({ gdp: 1 }) };
const bad = (status: number) => ({ ok: false, status, json: () => Promise.resolve(null) });
const AT_ONCE = [0, 0, 0];

test('a file that fails twice comes with the third try', async () => {
  const get = vi
    .fn()
    .mockRejectedValueOnce(new TypeError('Failed to fetch'))
    .mockResolvedValueOnce(bad(429))
    .mockResolvedValueOnce(good);
  await expect(download('a.json', get, AT_ONCE)).resolves.toEqual({ gdp: 1 });
  expect(get).toHaveBeenCalledTimes(3);
});

test('a body that breaks off is asked for again', async () => {
  const broken = { ...good, json: () => Promise.reject(new SyntaxError('Unexpected end')) };
  const get = vi.fn().mockResolvedValueOnce(broken).mockResolvedValueOnce(good);
  await expect(download('a.json', get, AT_ONCE)).resolves.toEqual({ gdp: 1 });
});

test('a file that never comes is named with the reason', async () => {
  const get = vi.fn().mockResolvedValue(bad(503));
  await expect(download('a.json', get, AT_ONCE)).rejects.toThrow('Could not load a.json: 503');
  expect(get).toHaveBeenCalledTimes(4);
});

test('a file that does not exist is not asked for again', async () => {
  const get = vi.fn().mockResolvedValue(bad(404));
  await expect(download('a.json', get, AT_ONCE)).rejects.toThrow('Could not load a.json: 404');
  expect(get).toHaveBeenCalledTimes(1);
});
