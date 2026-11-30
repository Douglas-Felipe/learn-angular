import { Component, computed, input, output } from '@angular/core';
import { TREE_CATEGORY_CLASSES } from '../../data/ivy-visual.config';
import { TreeShakeNodeId, TreeShakeNodeView } from '../../interfaces/rendering.interface';

@Component({
  selector: 'app-tree-shake-node',
  templateUrl: './tree-shake-node.html',
})
export class TreeShakeNode {
  readonly node = input.required<TreeShakeNodeView>();
  readonly roleLabel = input.required<string>();
  readonly delayMs = input(0);
  readonly isRoot = input(false);

  readonly toggleUsage = output<TreeShakeNodeId>();

  protected readonly cardClass = computed(() => {
    const current = this.node();
    if (current.isShaken) {
      return 'ivy-leaf-falling border-dashed border-ng-error/50 bg-ng-bg/60';
    }
    if (current.isUsed) {
      return 'border-ng-success/45 bg-ng-success/10';
    }
    return 'border-ng-warning/40 bg-ng-warning/10';
  });

  protected readonly categoryMeta = computed(() => TREE_CATEGORY_CLASSES[this.node().category]);
}
