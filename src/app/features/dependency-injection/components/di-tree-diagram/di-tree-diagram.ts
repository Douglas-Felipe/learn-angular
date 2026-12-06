import { Component, input, output } from '@angular/core';
import { DI_TREE_NODES } from '../../data/di-tree.data';
import {
  DI_EDGE_STATE_CLASSES,
  DI_PROVIDER_PILL_BASE_CLASS,
  DI_PROVIDER_PILL_STATE_CLASSES,
} from '../../data/di-visual.config';
import {
  DiLookupStep,
  DiParentProviderKind,
  DiProviderFlags,
} from '../../interfaces/dependency-injection.interface';
import { DiTreeNodeCard } from '../di-tree-node-card/di-tree-node-card';

@Component({
  selector: 'app-di-tree-diagram',
  imports: [DiTreeNodeCard],
  templateUrl: './di-tree-diagram.html',
})
export class DiTreeDiagram {
  readonly step = input.required<DiLookupStep>();
  readonly providers = input.required<DiProviderFlags>();
  readonly isAutoProvided = input.required<boolean>();
  readonly isRootActive = input.required<boolean>();

  readonly toggleProvider = output<'child' | 'appRoot' | 'rootAppConfig'>();
  readonly cycleParentProvider = output<void>();

  protected readonly treeNodes = DI_TREE_NODES;
  protected readonly edgeStateClasses = DI_EDGE_STATE_CLASSES;

  protected providerPillClass(isActive: boolean, locked = false): string {
    const state = locked ? 'locked' : isActive ? 'active' : 'idle';
    return DI_PROVIDER_PILL_BASE_CLASS + DI_PROVIDER_PILL_STATE_CLASSES[state];
  }

  protected parentPillClass(kind: DiParentProviderKind): string {
    const state =
      kind === 'viewProviders' ? 'viewProviders' : kind === 'providers' ? 'active' : 'idle';
    return DI_PROVIDER_PILL_BASE_CLASS + DI_PROVIDER_PILL_STATE_CLASSES[state];
  }

  protected parentPillLabel(kind: DiParentProviderKind): string {
    if (kind === 'providers') {
      return 'providers: ON';
    }
    if (kind === 'viewProviders') {
      return 'viewProviders: ON';
    }
    return '+ Provider';
  }
}
