import { TREE_SHAKE_NODES } from '../data/tree-shaking.data';
import {
  TreeShakeMetrics,
  TreeShakeNodeDefinition,
  TreeShakeNodeId,
  TreeShakeNodeView,
} from '../interfaces/rendering.interface';

function roundOneDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}

function computeReductionPct(saved: number, total: number): number {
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
 * Returns the initial set of nodes marked as active in the application template.
 */
export function getDefaultUsedNodeIds(): ReadonlySet<TreeShakeNodeId> {
  return new Set(TREE_SHAKE_NODES.filter((node) => node.defaultUsed).map((node) => node.id));
}

/**
 * Resolves whether a node is effectively reachable from `<app-root>`.
 * A child node becomes unreachable whenever any ancestor is unused.
 */
export function isNodeReachable(
  nodeId: TreeShakeNodeId,
  usedIds: ReadonlySet<TreeShakeNodeId>,
  nodes: readonly TreeShakeNodeDefinition[] = TREE_SHAKE_NODES
): boolean {
  if (nodeId === 'app-root') {
    return true;
  }
  if (!usedIds.has(nodeId)) {
    return false;
  }
  const node = nodes.find((item) => item.id === nodeId);
  return node?.parentId ? isNodeReachable(node.parentId, usedIds, nodes) : false;
}

/**
 * Maps static tree-shake definitions into view nodes indicating effective usage and snap removal.
 */
export function buildTreeShakeNodes(
  usedIds: ReadonlySet<TreeShakeNodeId>,
  isSnapped: boolean,
  nodes: readonly TreeShakeNodeDefinition[] = TREE_SHAKE_NODES
): readonly TreeShakeNodeView[] {
  return nodes.map((node) => {
    const isUsed = isNodeReachable(node.id, usedIds, nodes);
    return {
      ...node,
      isUsed,
      isShaken: isSnapped && !isUsed,
    };
  });
}

/**
 * Computes bundle size (KB) and memory (MB) savings before and after Ivy tree shaking.
 */
export function computeTreeShakeMetrics(
  nodes: readonly TreeShakeNodeView[],
  isSnapped: boolean
): TreeShakeMetrics {
  const beforeBundleKb = roundOneDecimal(nodes.reduce((sum, node) => sum + node.bundleKb, 0));
  const beforeMemoryMb = roundOneDecimal(nodes.reduce((sum, node) => sum + node.memoryMb, 0));
  const activeNodes = isSnapped ? nodes.filter((node) => !node.isShaken) : nodes;

  const afterBundleKb = roundOneDecimal(activeNodes.reduce((sum, node) => sum + node.bundleKb, 0));
  const afterMemoryMb = roundOneDecimal(activeNodes.reduce((sum, node) => sum + node.memoryMb, 0));
  const savedBundleKb = roundOneDecimal(beforeBundleKb - afterBundleKb);
  const savedMemoryMb = roundOneDecimal(beforeMemoryMb - afterMemoryMb);

  return {
    beforeBundleKb,
    afterBundleKb,
    savedBundleKb,
    bundleReductionPct: computeReductionPct(savedBundleKb, beforeBundleKb),
    beforeMemoryMb,
    afterMemoryMb,
    savedMemoryMb,
    memoryReductionPct: computeReductionPct(savedMemoryMb, beforeMemoryMb),
    removedCount: nodes.length - activeNodes.length,
    keptCount: activeNodes.length,
    totalCount: nodes.length,
  };
}
