import { TREE_SHAKE_NODES } from '../data/tree-shaking.data';
import {
  TreeShakeMetrics,
  TreeShakeNodeDefinition,
  TreeShakeNodeId,
  TreeShakeNodeView,
} from '../interfaces/rendering.interface';
import { computeReductionPct, roundOneDecimal } from './metric-tween.util';

/**
 * Returns the initial set of nodes marked as active in the application template.
 */
export function getDefaultUsedNodeIds(): ReadonlySet<TreeShakeNodeId> {
  return new Set(TREE_SHAKE_NODES.filter((node) => node.defaultUsed).map((node) => node.id));
}

/**
 * Resolves whether a node is effectively reachable from a root node (`parentId === null`).
 * A child node becomes unreachable whenever any ancestor is unused or a cycle is detected.
 */
export function isNodeReachable(
  nodeId: TreeShakeNodeId,
  usedIds: ReadonlySet<TreeShakeNodeId>,
  nodes: readonly TreeShakeNodeDefinition[] = TREE_SHAKE_NODES,
  visited: Set<TreeShakeNodeId> = new Set()
): boolean {
  if (visited.has(nodeId)) {
    return false;
  }

  const node = nodes.find((item) => item.id === nodeId);
  if (!node) {
    return false;
  }

  if (node.parentId === null) {
    return true;
  }

  if (!usedIds.has(nodeId)) {
    return false;
  }

  visited.add(nodeId);
  return isNodeReachable(node.parentId, usedIds, nodes, visited);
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
