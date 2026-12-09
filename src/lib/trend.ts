/** Last `span` days vs the `span` days before. `pct` is null when there's nothing to compare against. */
export function periodTrend(values: number[], span = 7) {
  const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
  const current = sum(values.slice(-span));
  const previous = sum(values.slice(-2 * span, -span));
  const pct = previous === 0 ? null : Math.round(((current - previous) / previous) * 100);
  return { current, previous, pct };
}
