/** Smooth cubic interpolation along a horizontal ribbon connecting two cards. */
export function ribbonY(
  ribbon: { x0: number; y0: number; x1: number; y1: number },
  x: number,
): number {
  const t = ribbon.x1 === ribbon.x0 ? 0 : Math.max(0, Math.min(1, (x - ribbon.x0) / (ribbon.x1 - ribbon.x0)));
  return ribbon.y0 + (ribbon.y1 - ribbon.y0) * t * t * (3 - 2 * t);
}
