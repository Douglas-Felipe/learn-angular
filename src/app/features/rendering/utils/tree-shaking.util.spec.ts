import { TREE_SHAKE_NODES } from '../data/tree-shaking.data';
import {
  buildTreeShakeNodes,
  computeBarRatio,
  computeTreeShakeMetrics,
  easeOutCubic,
  getDefaultUsedNodeIds,
  interpolateValue,
  isNodeReachable,
} from './tree-shaking.util';

describe('tree-shaking.util', () => {
  it('should return default used node ids (app-root, header-bar, counter-card, unused-date-pipe)', () => {
    const used = getDefaultUsedNodeIds();
    expect(Array.from(used).sort()).toEqual([
      'app-root',
      'counter-card',
      'header-bar',
      'unused-date-pipe',
    ]);
  });

  it('should always keep app-root reachable and cascade unreachability to leaves when branch is unused', () => {
    const emptyUsed = new Set<'app-root' | 'header-bar'>();
    expect(isNodeReachable('app-root', emptyUsed)).toBe(true);
    expect(isNodeReachable('header-bar', emptyUsed)).toBe(false);

    // Leaf legacy-modal marked as used, but its branch header-bar is not used
    const orphanHeaderLeaf = new Set<'legacy-modal'>(['legacy-modal']);
    expect(isNodeReachable('legacy-modal', orphanHeaderLeaf)).toBe(false);

    // Leaf chart-widget marked as used, but its branch counter-card is not used
    const orphanCardLeaf = new Set<'chart-widget'>(['chart-widget']);
    expect(isNodeReachable('chart-widget', orphanCardLeaf)).toBe(false);

    // When header-bar is also marked used, legacy-modal becomes reachable via app-root -> header-bar
    const connectedUsed = new Set<'header-bar' | 'legacy-modal'>(['header-bar', 'legacy-modal']);
    expect(isNodeReachable('legacy-modal', connectedUsed)).toBe(true);

    // Missing node definition returns false safely
    expect(isNodeReachable('header-bar', new Set(['header-bar']), [])).toBe(false);
  });

  it('should mark unused leaf nodes as shaken while keeping used leaf attached after tree shake', () => {
    const used = getDefaultUsedNodeIds();

    const beforeShake = buildTreeShakeNodes(used, false);
    expect(beforeShake).toHaveLength(TREE_SHAKE_NODES.length);
    expect(beforeShake.every((n) => n.isShaken === false)).toBe(true);
    expect(beforeShake.filter((n) => n.isUsed).map((n) => n.id)).toEqual([
      'app-root',
      'header-bar',
      'counter-card',
      'unused-date-pipe',
    ]);

    const afterShake = buildTreeShakeNodes(used, true);
    expect(afterShake.filter((n) => n.isShaken).map((n) => n.id)).toEqual([
      'ng-form-dir',
      'legacy-modal',
      'chart-widget',
    ]);
    expect(afterShake.filter((n) => !n.isShaken).map((n) => n.id)).toEqual([
      'app-root',
      'header-bar',
      'counter-card',
      'unused-date-pipe',
    ]);
  });

  it('should compute accurate bundle KB and memory MB reductions before and after tree shake', () => {
    const used = getDefaultUsedNodeIds();

    const beforeNodes = buildTreeShakeNodes(used, false);
    const beforeMetrics = computeTreeShakeMetrics(beforeNodes, false);
    expect(beforeMetrics).toEqual({
      beforeBundleKb: 225,
      afterBundleKb: 225,
      savedBundleKb: 0,
      bundleReductionPct: 0,
      beforeMemoryMb: 14.8,
      afterMemoryMb: 14.8,
      savedMemoryMb: 0,
      memoryReductionPct: 0,
      removedCount: 0,
      keptCount: 7,
      totalCount: 7,
    });

    const afterNodes = buildTreeShakeNodes(used, true);
    const afterMetrics = computeTreeShakeMetrics(afterNodes, true);
    expect(afterMetrics).toEqual({
      beforeBundleKb: 225,
      afterBundleKb: 92,
      savedBundleKb: 133,
      bundleReductionPct: 59,
      beforeMemoryMb: 14.8,
      afterMemoryMb: 5.9,
      savedMemoryMb: 8.9,
      memoryReductionPct: 60,
      removedCount: 3,
      keptCount: 4,
      totalCount: 7,
    });
  });

  it('should handle all nodes used (0% reduction) and empty node list safely', () => {
    const allUsed = new Set(TREE_SHAKE_NODES.map((n) => n.id));
    const allKeptNodes = buildTreeShakeNodes(allUsed, true);
    const allKeptMetrics = computeTreeShakeMetrics(allKeptNodes, true);
    expect(allKeptMetrics.removedCount).toBe(0);
    expect(allKeptMetrics.bundleReductionPct).toBe(0);
    expect(allKeptMetrics.memoryReductionPct).toBe(0);

    const emptyMetrics = computeTreeShakeMetrics([], true);
    expect(emptyMetrics.bundleReductionPct).toBe(0);
    expect(emptyMetrics.memoryReductionPct).toBe(0);
    expect(emptyMetrics.totalCount).toBe(0);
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
});
