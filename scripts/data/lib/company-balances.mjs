// UNIT_MEASURE identifies the reporting unit. CURRENCY_DENOM identifies
// which contracts are included, even when every amount is in the same unit.
export function allCurrencyBalance(row) {
  return (
    row.UNIT_MEASURE === 'XDC' &&
    row.CURRENCY_DENOM === '_T' &&
    row.OBS_VALUE !== null &&
    row.OBS_VALUE !== undefined &&
    String(row.OBS_VALUE).trim() !== '' &&
    Number.isFinite(Number(row.OBS_VALUE))
  );
}
