// An existing raw file alone cannot authorise an update. The original, its terms and its
// fingerprint are reviewed together. A local replay keeps the reading date of that release.
import { createHash } from 'node:crypto';
import { lstatSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import releases from '../../sources/releases.json' with { type: 'json' };

const ROOT = 'data/raw/releases';

export function verifyRelease(entry, directory = ROOT) {
  const { file, edition, sha256, terms, read, publisher, scope } = entry;
  if (
    !edition ||
    !publisher ||
    !scope ||
    !terms ||
    !/^\d{4}-\d{2}-\d{2}$/.test(read ?? '') ||
    !/^[a-f0-9]{64}$/.test(sha256 ?? '')
  ) {
    throw new Error(
      'Release unavailable: ' +
        edition +
        ' needs a reviewed original, its reading date, terms and SHA-256.',
    );
  }
  if (basename(file) !== file || !/^[a-zA-Z0-9][\w.-]*$/.test(file)) {
    throw new Error('Invalid release filename');
  }
  const path = join(directory, file);
  if (!lstatSync(path, { throwIfNoEntry: false })?.isFile()) {
    throw new Error(
      'Release unavailable: expected ' +
        file +
        ' for ' +
        edition +
        '. Keep the previous figures and reading dates.',
    );
  }
  const fingerprint = createHash('sha256').update(readFileSync(path)).digest('hex');
  if (fingerprint !== sha256) {
    throw new Error(
      'Release mismatch: ' +
        file +
        ' does not match ' +
        edition +
        '. Check the original and its permissions before replacing the fingerprint.',
    );
  }
  return path;
}

export function localFile(key, directory = ROOT) {
  if (!Object.hasOwn(releases, key)) {
    throw new Error('Unknown release ' + key);
  }
  return verifyRelease(releases[key], directory);
}

export function releaseStatus(key, directory = ROOT) {
  try {
    localFile(key, directory);
    return { state: 'matched', read: releases[key].read };
  } catch (error) {
    if (!/^Release (unavailable|mismatch):/.test(error.message)) {
      throw error;
    }
    return {
      state: error.message.includes('mismatch:') ? 'mismatch' : 'unavailable',
      reason: error.message,
    };
  }
}

// Two batches of the same annual series may span different decades. Check the
// requested range and identity before selecting values from a combined response.
export function blsSeries(reply, ids, period) {
  if (reply?.status !== 'REQUEST_SUCCEEDED' || !Array.isArray(reply.Results?.series)) {
    throw new Error('Missing BLS results');
  }
  const byId = new Map(reply.Results.series.map(item => [item.seriesID, item]));
  if (byId.size !== ids.length || byId.size !== reply.Results.series.length || !ids.length) {
    throw new Error('Unexpected BLS series count');
  }
  return ids.map(id => {
    const series = byId.get(id);
    if (!series?.data?.length) {
      throw new Error('Missing BLS series ' + id);
    }
    const dates = new Set();
    for (const row of series.data) {
      const key = row.year + '-' + row.period;
      if (
        !/^\d{4}$/.test(row.year) ||
        !period.test(row.period) ||
        dates.has(key) ||
        !String(row.value ?? '').trim() ||
        !Number.isFinite(Number(row.value))
      ) {
        throw new Error('Invalid BLS period or observation for ' + id + ' ' + key);
      }
      dates.add(key);
    }
    return series;
  });
}
export function localBls(key, ids, period) {
  return blsSeries(JSON.parse(readFileSync(localFile(key), 'utf8')), ids, period);
}
