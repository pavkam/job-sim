/**
 * Who works for an employer. Nobody can lay off people who work for themselves: a company lets go only those it employs. Read under the
 * new rules only (NewRules in simulation.ts). Equations: docs/model/equations.md, W14 to W18.
 */
export interface Employed {
  /** For each kind of business, the part of its people who have an employer. */
  readonly ofKind: Float64Array;
  /** The same for each group of workers. */
  readonly ofGroup: Float64Array;
  /** People of a group who work for themselves at the start. */
  readonly forThemselves: Float64Array;
  /** How much more of a group's lost jobs a kind loses than its share of the group: more where more have an employer. */
  readonly losesMore: (kind: number, group: number) => number;
}

/**
 * `jobs` by kind and group, all groups of the first kind first. Who works for themselves is known for each kind of business, not for each
 * group in it, so every group of a kind has the same part.
 */
export function employedOf(
  jobs: ArrayLike<number>,
  forThemselves: readonly number[],
  jobs0: ArrayLike<number>,
): Employed {
  const groups = jobs0.length;
  const ofKind = Float64Array.from(forThemselves, own => 1 - Math.min(1, Math.max(0, own)));
  const ofGroup = Float64Array.from({ length: groups }, (_, g) => {
    let all = 0;
    let own = 0;
    ofKind.forEach((employed, s) => {
      all += jobs[s * groups + g]!;
      own += jobs[s * groups + g]! * (1 - employed);
    });
    return all > 0 ? Math.max(0, 1 - own / all) : 1;
  });
  return {
    ofKind,
    ofGroup,
    forThemselves: ofGroup.map((employed, g) => (1 - employed) * jobs0[g]!),
    losesMore: (kind, group) => (ofGroup[group]! > 0 ? ofKind[kind]! / ofGroup[group]! : 1),
  };
}
