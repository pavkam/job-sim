/** Money and prices. They have no series of their own here, only studies that the model is held against. */

/** What studies found on questions that the model answers in another way. The reader sees them, no run changes with them. */
export const MONEY_EVIDENCE: readonly string[] = [
  // How banks answer a gap by rule of thumb (the Fed's balanced approach). The bank here works the rate out from rate_on_gdp; this
  // is what its answer is held against.
  'rate_rule_output_gap',
  // Not read by any implementation yet (docs/MONEY.md, 2.2).
  'cost_pass_through',
  'shortage_inflation',
];
