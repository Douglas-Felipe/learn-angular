export type TreeShakeNodeId =
  | 'app-root'
  | 'header-bar'
  | 'counter-card'
  | 'legacy-modal'
  | 'chart-widget'
  | 'unused-date-pipe'
  | 'ng-form-dir';

export type TreeShakeNodeCategory = 'component' | 'pipe' | 'directive';

export interface TreeShakeNodeDefinition {
  readonly id: TreeShakeNodeId;
  readonly name: string;
  readonly selector: string;
  readonly category: TreeShakeNodeCategory;
  readonly parentId: TreeShakeNodeId | null;
  readonly defaultUsed: boolean;
  readonly bundleKb: number;
  readonly memoryMb: number;
  readonly instructions: readonly string[];
  readonly summary: string;
}

export interface TreeShakeNodeView extends TreeShakeNodeDefinition {
  readonly isUsed: boolean;
  readonly isShaken: boolean;
}

export interface TreeShakeBranch {
  readonly branchId: TreeShakeNodeId;
  readonly leafIds: readonly TreeShakeNodeId[];
}

export interface TreeShakeMetrics {
  readonly beforeBundleKb: number;
  readonly afterBundleKb: number;
  readonly savedBundleKb: number;
  readonly bundleReductionPct: number;
  readonly beforeMemoryMb: number;
  readonly afterMemoryMb: number;
  readonly savedMemoryMb: number;
  readonly memoryReductionPct: number;
  readonly removedCount: number;
  readonly keptCount: number;
  readonly totalCount: number;
}

export interface DomConceptCard {
  readonly id: 'real-dom' | 'virtual-dom' | 'angular-ivy' | 'shadow-dom';
  readonly badge: string;
  readonly title: string;
  readonly analogyTitle: string;
  readonly analogy: string;
  readonly howItWorks: string;
  readonly highlight: string;
  readonly badgeClasses: string;
  readonly analogySteps?: readonly string[];
  readonly futureNote?: string;
}

export interface DomComparisonRow {
  readonly id: string;
  readonly technology: string;
  readonly analogy: string;
  readonly updateStrategy: string;
  readonly memoryCost: string;
  readonly treeShakingNote: string;
}

export interface IvyStructureCard {
  readonly id: 'tview' | 'lview' | 'render-tree';
  readonly badge: string;
  readonly title: string;
  readonly formalName: string;
  readonly analogy: string;
  readonly description: string;
  readonly lifecycleNote: string;
  readonly badgeClasses: string;
}

export interface RenderingLabCta {
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly route: string;
  readonly buttonLabel: string;
}

export interface IvyActivationStep {
  readonly id: 'trigger' | 'template' | 'memory' | 'dom';
  readonly step: string;
  readonly title: string;
  readonly ivyFn: string;
  readonly description: string;
  readonly accentClasses: string;
}

export type IvyFlowStepId = 'trigger' | 'template' | 'memory' | 'dom';
export type LayerHighlightState = 'active' | 'done' | 'idle';

export interface TemplateMoldPoint {
  readonly id: 'title' | 'clicks';
  readonly badge: string;
  readonly label: string;
  readonly detail: string;
  readonly isDynamic: boolean;
}

export interface MemoryComparisonRow {
  readonly id: 'title' | 'clicks';
  readonly label: string;
  readonly prevValue: string;
  readonly nextValue: string;
  readonly changed: boolean;
  readonly statusBadge: string;
}

export interface IvyFlowStep {
  readonly stepId: IvyFlowStepId;
  readonly stepNumber: number;
  readonly shortLabel: string;
  readonly title: string;
  readonly explanation: string;
  readonly detailedExplanation: string;
  readonly keyTakeaway: string;
  readonly ivyFunction: string;
  readonly ivyFunctionNote: string;
  readonly layerStates: Readonly<Record<IvyFlowStepId, LayerHighlightState>>;
  readonly arrowStates: readonly LayerHighlightState[];
  readonly triggerClicks: number;
  readonly domClicks: number;
  readonly domUpdatedNow: boolean;
  readonly memoryRows: readonly MemoryComparisonRow[];
}
