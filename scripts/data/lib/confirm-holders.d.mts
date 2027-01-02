type Local = { central_bank: number; banks: number; funds: number };
export function bookShares(
  abroad: number,
  claims: Local,
): Local & { abroad: number; others: number };
