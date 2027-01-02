/** Each fifth uses the combined rent share (including owner-occupied housing) in its upper tenth. */
export function rentCaps(shares, iso3) {
  const limits = [2, 4, 6, 8, 10].map(d => shares.get(iso3 + 'd' + d));
  return limits.every(limit => Number.isFinite(limit) && limit >= 0 && limit <= 1)
    ? limits
    : undefined;
}
