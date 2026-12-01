import { DisplayedTreeShakeMetrics } from '../interfaces/rendering.interface';

export function roundOneDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}

export function computeReductionPct(saved: number, total: number): number {
  return total > 0 ? Math.round((saved / total) * 100) : 0;
}

/**
 * Applies a strong cubic ease-out curve clamped to [0, 1].
 */
export function easeOutCubic(progress: number): number {
  const clamped = Math.min(1, Math.max(0, progress));
  return 1 - Math.pow(1 - clamped, 3);
}

/**
 * Interpolates gradually between `from` and `to` using ease-out easing and fixed decimal precision.
 */
export function interpolateValue(
  from: number,
  to: number,
  progress: number,
  decimals: 0 | 1
): number {
  const raw = from + (to - from) * easeOutCubic(progress);
  return decimals === 0 ? Math.round(raw) : roundOneDecimal(raw);
}

/**
 * Computes a normalized [0, 1] scale ratio for GPU-composited progress bars.
 */
export function computeBarRatio(current: number, max: number): number {
  if (max <= 0) {
    return 0;
  }
  return Math.min(1, Math.max(0, Math.round((current / max) * 1000) / 1000));
}

/**
 * Builds all derived display metrics and progress bar ratios from currently displayed bundle and memory values.
 */
export function buildDisplayedTreeShakeMetrics(
  displayedBundleKb: number,
  displayedMemoryMb: number,
  beforeBundleKb: number,
  beforeMemoryMb: number
): DisplayedTreeShakeMetrics {
  const savedBundleKb = Math.max(0, Math.round(beforeBundleKb - displayedBundleKb));
  const savedMemoryMb = Math.max(0, roundOneDecimal(beforeMemoryMb - displayedMemoryMb));

  return {
    bundleKb: displayedBundleKb,
    memoryMb: displayedMemoryMb,
    savedBundleKb,
    savedMemoryMb,
    bundlePct: computeReductionPct(savedBundleKb, beforeBundleKb),
    memoryPct: computeReductionPct(savedMemoryMb, beforeMemoryMb),
    bundleBarRatio: computeBarRatio(displayedBundleKb, beforeBundleKb),
    memoryBarRatio: computeBarRatio(displayedMemoryMb, beforeMemoryMb),
  };
}
