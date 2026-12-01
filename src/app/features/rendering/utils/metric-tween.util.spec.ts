import {
  buildDisplayedTreeShakeMetrics,
  computeBarRatio,
  computeReductionPct,
  easeOutCubic,
  interpolateValue,
  roundOneDecimal,
} from './metric-tween.util';

describe('metric-tween.util', () => {
  it('should round to one decimal and compute reduction percentages safely', () => {
    expect(roundOneDecimal(8.94)).toBe(8.9);
    expect(roundOneDecimal(8.96)).toBe(9);
    expect(computeReductionPct(133, 225)).toBe(59);
    expect(computeReductionPct(10, 0)).toBe(0);
  });

  it('should ease, interpolate values with 0 or 1 decimal, and compute clamped bar ratios', () => {
    expect(easeOutCubic(-0.5)).toBe(0);
    expect(easeOutCubic(0)).toBe(0);
    expect(easeOutCubic(0.5)).toBeCloseTo(0.875, 5);
    expect(easeOutCubic(1)).toBe(1);
    expect(easeOutCubic(1.5)).toBe(1);

    expect(interpolateValue(225, 64, 0, 0)).toBe(225);
    expect(interpolateValue(225, 64, 0.5, 0)).toBe(84);
    expect(interpolateValue(225, 64, 1, 0)).toBe(64);
    expect(interpolateValue(14.8, 4.3, 0.5, 1)).toBe(5.6);
    expect(interpolateValue(14.8, 4.3, 1, 1)).toBe(4.3);

    expect(computeBarRatio(112.5, 225)).toBe(0.5);
    expect(computeBarRatio(-10, 225)).toBe(0);
    expect(computeBarRatio(300, 225)).toBe(1);
    expect(computeBarRatio(50, 0)).toBe(0);
    expect(computeBarRatio(50, -5)).toBe(0);
  });

  it('should build displayed bundle and memory metrics including savings and bar ratios', () => {
    const metrics = buildDisplayedTreeShakeMetrics(92, 5.9, 225, 14.8);
    expect(metrics).toEqual({
      bundleKb: 92,
      memoryMb: 5.9,
      savedBundleKb: 133,
      savedMemoryMb: 8.9,
      bundlePct: 59,
      memoryPct: 60,
      bundleBarRatio: 0.409,
      memoryBarRatio: 0.399,
    });

    const clampedMetrics = buildDisplayedTreeShakeMetrics(250, 20, 225, 14.8);
    expect(clampedMetrics.savedBundleKb).toBe(0);
    expect(clampedMetrics.savedMemoryMb).toBe(0);
    expect(clampedMetrics.bundleBarRatio).toBe(1);
    expect(clampedMetrics.memoryBarRatio).toBe(1);
  });
});
