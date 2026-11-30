import { Component, computed, DestroyRef, inject, input, signal } from '@angular/core';
import { TermTooltip } from '../../../../shared/components/term-tooltip/term-tooltip';
import { RENDERING_GLOSSARY } from '../../data/rendering-glossary.data';
import {
  METRIC_TWEEN_STEPS,
  METRIC_TWEEN_TICK_MS,
  TREE_SHAKE_BRANCHES,
  TREE_SHAKE_DURATION_MS,
  TREE_SHAKE_ROOT_ID,
} from '../../data/tree-shaking.data';
import { TreeShakeNodeId, TreeShakeNodeView } from '../../interfaces/rendering.interface';
import { buildDisplayedTreeShakeMetrics, interpolateValue } from '../../utils/metric-tween.util';
import {
  buildTreeShakeNodes,
  computeTreeShakeMetrics,
  getDefaultUsedNodeIds,
} from '../../utils/tree-shaking.util';
import { TreeShakeNode } from '../tree-shake-node/tree-shake-node';

const INITIAL_METRICS = computeTreeShakeMetrics(
  buildTreeShakeNodes(getDefaultUsedNodeIds(), false),
  false
);

@Component({
  imports: [TermTooltip, TreeShakeNode],
  selector: 'app-tree-shaking-lab',
  templateUrl: './tree-shaking-lab.html',
})
export class TreeShakingLab {
  readonly sectionBadge = input('Tree Shaking do Angular Ivy');

  private readonly destroyRef = inject(DestroyRef);
  private tweenTimerId: ReturnType<typeof setInterval> | null = null;
  private shakeTimerId: ReturnType<typeof setTimeout> | null = null;

  protected readonly rootId = TREE_SHAKE_ROOT_ID;
  protected readonly branches = TREE_SHAKE_BRANCHES;
  protected readonly ivyInstructionsTerm = RENDERING_GLOSSARY.ivyInstructions;

  protected readonly usedNodeIds = signal<ReadonlySet<TreeShakeNodeId>>(getDefaultUsedNodeIds());
  protected readonly isShaken = signal(false);
  protected readonly isTreeShaking = signal(false);

  protected readonly displayedBundleKb = signal(INITIAL_METRICS.afterBundleKb);
  protected readonly displayedMemoryMb = signal(INITIAL_METRICS.afterMemoryMb);

  protected readonly nodes = computed(() =>
    buildTreeShakeNodes(this.usedNodeIds(), this.isShaken())
  );

  protected readonly nodeMap = computed<ReadonlyMap<TreeShakeNodeId, TreeShakeNodeView>>(
    () => new Map(this.nodes().map((node) => [node.id, node]))
  );

  protected readonly metrics = computed(() =>
    computeTreeShakeMetrics(this.nodes(), this.isShaken())
  );

  protected readonly displayedMetrics = computed(() =>
    buildDisplayedTreeShakeMetrics(
      this.displayedBundleKb(),
      this.displayedMemoryMb(),
      this.metrics().beforeBundleKb,
      this.metrics().beforeMemoryMb
    )
  );

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.clearTweenTimer();
      this.clearShakeTimer();
    });
  }

  protected nodeView(nodeId: TreeShakeNodeId): TreeShakeNodeView {
    return this.nodeMap().get(nodeId)!;
  }

  protected toggleTreeShake(): void {
    const nextShaken = !this.isShaken();
    this.isShaken.set(nextShaken);
    this.clearShakeTimer();

    if (nextShaken) {
      this.isTreeShaking.set(true);
      this.shakeTimerId = setTimeout(() => {
        this.isTreeShaking.set(false);
        this.shakeTimerId = null;
      }, TREE_SHAKE_DURATION_MS);
    } else {
      this.isTreeShaking.set(false);
    }

    this.animateMetricsToTarget();
  }

  protected toggleNodeUsage(nodeId: TreeShakeNodeId): void {
    this.usedNodeIds.update((prev) => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
    this.animateMetricsToTarget();
  }

  protected edgeClass(nodeId: TreeShakeNodeId): string {
    const node = this.nodeView(nodeId);
    if (node.isShaken) {
      return 'border-dashed border-ng-error/35 opacity-35';
    }
    if (node.isUsed) {
      return 'border-ng-success/55';
    }
    return 'border-ng-warning/50';
  }

  protected leafDelayMs(leafIndex: number): number {
    return 60 + leafIndex * 70;
  }

  private animateMetricsToTarget(): void {
    this.clearTweenTimer();
    const target = this.metrics();
    const prefersReducedMotion =
      globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;

    if (prefersReducedMotion) {
      this.displayedBundleKb.set(target.afterBundleKb);
      this.displayedMemoryMb.set(target.afterMemoryMb);
      return;
    }

    const startBundle = this.displayedBundleKb();
    const startMemory = this.displayedMemoryMb();
    let currentStep = 0;

    this.tweenTimerId = setInterval(() => {
      currentStep += 1;
      const progress = currentStep / METRIC_TWEEN_STEPS;
      this.displayedBundleKb.set(
        interpolateValue(startBundle, target.afterBundleKb, progress, 0)
      );
      this.displayedMemoryMb.set(
        interpolateValue(startMemory, target.afterMemoryMb, progress, 1)
      );
      if (currentStep >= METRIC_TWEEN_STEPS) {
        this.clearTweenTimer();
      }
    }, METRIC_TWEEN_TICK_MS);
  }

  private clearTweenTimer(): void {
    if (this.tweenTimerId !== null) {
      clearInterval(this.tweenTimerId);
      this.tweenTimerId = null;
    }
  }

  private clearShakeTimer(): void {
    if (this.shakeTimerId !== null) {
      clearTimeout(this.shakeTimerId);
      this.shakeTimerId = null;
    }
  }
}
