/** The most any of these reaches over the whole run, as times its start. */
export const mostOf = (series: readonly ArrayLike<number>[], from?: number): number =>
  series.reduce((most, values) => {
    const start = from ?? values[0] ?? 0;
    return start > 0
      ? Array.from(values).reduce((top, value) => Math.max(top, value / start), most)
      : most;
  }, 1);
