export type TreeShakeNodeId =
  | 'app-root'
  | 'header-bar'
  | 'counter-card'
  | 'legacy-modal'
  | 'chart-widget'
  | 'fancy-date-pipe'
  | 'tooltip-legacy-dir';

export type TreeShakeNodeCategory = 'component' | 'pipe' | 'directive';

export type RenderingAccentTone = 'info' | 'purple' | 'warning' | 'success';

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

export interface DisplayedTreeShakeMetrics {
  readonly bundleKb: number;
  readonly memoryMb: number;
  readonly savedBundleKb: number;
  readonly savedMemoryMb: number;
  readonly bundlePct: number;
  readonly memoryPct: number;
  readonly bundleBarRatio: number;
  readonly memoryBarRatio: number;
}

export type RenderingTermId =
  | 'aot'
  | 'cmpDef'
  | 'tview'
  | 'lview'
  | 'lcontainer'
  | 'rnode'
  | 'firstCreatePass'
  | 'renderFlags'
  | 'ivyInstructions'
  | 'bindingUpdated'
  | 'reactiveConsumer'
  | 'afterNextRender'
  | 'afterEveryRender';

export interface RenderingTermEntry {
  readonly id: RenderingTermId;
  readonly label: string;
  readonly title: string;
  readonly description: string;
}

export interface DomConceptCard {
  readonly id: 'real-dom' | 'virtual-dom' | 'angular-ivy' | 'shadow-dom';
  readonly badge: string;
  readonly title: string;
  readonly analogyTitle: string;
  readonly analogy: string;
  readonly howItWorks: string;
  readonly highlight: string;
  readonly accent: RenderingAccentTone;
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
  readonly accent: RenderingAccentTone;
}

export interface RenderingLabCta {
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly route: string;
  readonly buttonLabel: string;
}

export type IvyFlowStepId = 'trigger' | 'template' | 'memory' | 'dom' | 'browser';
export type IvyCycleMode = 'initial' | 'update';
export type LayerHighlightState = 'active' | 'done' | 'idle';

export interface IvyActivationStep {
  readonly id: IvyFlowStepId;
  readonly step: string;
  readonly title: string;
  readonly ivyFn: string;
  readonly description: string;
  readonly accent: RenderingAccentTone;
}

export interface IvyActivationCodeExample {
  readonly classHeader: string;
  readonly fileName: string;
  readonly badge: string;
  readonly breakpointLabel: string;
  readonly caption: string;
}

export interface IvyActivationExampleBlock {
  readonly id: 'incrementar' | 'afterNextRender' | 'afterEveryRender';
  readonly signature: string;
  readonly descriptionComment: string;
  readonly exampleLine: string;
  readonly closingBrace?: string;
  readonly accent: RenderingAccentTone;
  readonly debugLine: string;
}

export interface TemplateMoldPoint {
  readonly id: 'title' | 'clicks' | 'button';
  readonly slotIndex: number;
  readonly badge: string;
  readonly label: string;
  readonly detail: string;
  readonly isDynamic: boolean;
}

export interface MemoryComparisonRow {
  readonly id: 'title' | 'clicks';
  readonly slotIndex: number;
  readonly label: string;
  readonly prevValue: string;
  readonly nextValue: string;
  readonly changed: boolean;
  readonly statusBadge: string;
}

export interface BrowserRenderHookState {
  readonly id: 'afterNextRender' | 'afterEveryRender';
  readonly name: string;
  readonly frequency: string;
  readonly executed: boolean;
  readonly statusBadge: string;
  readonly description: string;
}

export interface IvyFlowStep {
  readonly mode: IvyCycleMode;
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
  readonly memoryRevealed: boolean;
  readonly titleUpdatedNow: boolean;
  readonly staticNodesCreatedNow: boolean;
  readonly domUpdatedNow: boolean;
  readonly browserPaintActive: boolean;
  readonly memoryRows: readonly MemoryComparisonRow[];
  readonly browserHooks: readonly BrowserRenderHookState[];
  readonly activeDebuggerBlockId: IvyFlowStepId;
  readonly debuggerDebugLine: string;
}
