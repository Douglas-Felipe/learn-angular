export type DiAccentTone = 'info' | 'purple' | 'warning' | 'success' | 'error';

export type DiTermId =
  | 'di'
  | 'injector'
  | 'provider'
  | 'injectionToken'
  | 'injectionContext'
  | 'elementInjector'
  | 'environmentInjector'
  | 'nullInjector'
  | 'treeShakable'
  | 'autoProvided';

export interface DiTermEntry {
  readonly id: DiTermId;
  readonly label: string;
  readonly title: string;
  readonly description: string;
}

export interface DiOverviewPillar {
  readonly id: 'token' | 'provider' | 'injector';
  readonly badge: string;
  readonly title: string;
  readonly analogy: string;
  readonly description: string;
  readonly highlight: string;
  readonly accent: DiAccentTone;
}

export interface DiDecoratorComparisonCard {
  readonly id: 'service' | 'injectable';
  readonly badge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly ivyInstruction: string;
  readonly defaultBehavior: string;
  readonly fileName: string;
  readonly codeSnippet: string;
  readonly bullets: readonly string[];
  readonly whenToUse: string;
  readonly accent: DiAccentTone;
}

export interface DiDecoratorComparisonRow {
  readonly id: string;
  readonly criterion: string;
  readonly serviceV22: string;
  readonly injectableClassic: string;
}

export interface DiModernPatternsExample {
  readonly fileName: string;
  readonly badge: string;
  readonly classHeader: string;
  readonly breakpointLabel: string;
  readonly caption: string;
}

export interface DiModernPatternBlock {
  readonly id: 'inject' | 'token' | 'modifiers' | 'injectAsync' | 'runInContext';
  readonly signature: string;
  readonly descriptionComment: string;
  readonly exampleLine: string;
  readonly closingBrace?: string;
  readonly omitBraces?: boolean;
  readonly accent: DiAccentTone;
  readonly debugLine: string;
}

export interface DiProviderTypeCard {
  readonly id: 'useClass' | 'useValue' | 'useFactory' | 'useExisting';
  readonly badge: string;
  readonly title: string;
  readonly snippet: string;
  readonly description: string;
  readonly useCase: string;
  readonly accent: DiAccentTone;
}

export interface DiProviderScopeRow {
  readonly id: string;
  readonly where: string;
  readonly injector: string;
  readonly lifetime: string;
  readonly treeShakable: string;
  readonly recommendation: string;
}

export interface DiModifierGuideCard {
  readonly id: keyof DiModifierFlags;
  readonly badge: string;
  readonly legacyDecorator: string;
  readonly title: string;
  readonly snippet: string;
  readonly howItWorks: string;
  readonly treeEffect: string;
  readonly useCase: string;
  readonly accent: DiAccentTone;
}

export interface DiModifierCombinationRow {
  readonly id: string;
  readonly combination: string;
  readonly behavior: string;
}

export interface DiCuriosityNote {
  readonly badge: string;
  readonly title: string;
  readonly explanation: string;
  readonly snippet: string;
  readonly whyNotRecommended: readonly string[];
  readonly preferInstead: string;
}

export interface DiLabCta {
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly route: string;
  readonly buttonLabel: string;
}

export type ServiceDecoratorKind = 'service-auto' | 'service-manual';

export type DiNodeId = 'child' | 'parent' | 'app-root' | 'root-env' | 'null-injector';

export type DiEdgeId =
  | 'child-to-parent'
  | 'parent-to-app-root'
  | 'app-root-to-root-env'
  | 'root-env-to-null';

export type DiNodeLookupState =
  | 'idle'
  | 'checking'
  | 'found'
  | 'skipped'
  | 'missed'
  | 'blocked'
  | 'optional-null'
  | 'error';

export type DiEdgeState = 'idle' | 'active' | 'done' | 'blocked' | 'error';

export type DiParentProviderKind = 'none' | 'providers' | 'viewProviders';

export type DiNotFoundReason =
  | 'not-provided'
  | 'self-boundary'
  | 'host-boundary'
  | 'host-providers-hidden'
  | 'self-skip-conflict';

export type DiCodeBlockId = 'service' | 'providers' | 'consumer';

export interface DiProviderFlags {
  readonly child: boolean;
  readonly parent: DiParentProviderKind;
  readonly appRoot: boolean;
  readonly rootAppConfig: boolean;
}

export interface DiModifierFlags {
  readonly self: boolean;
  readonly skipSelf: boolean;
  readonly host: boolean;
  readonly optional: boolean;
}

export interface DiSimulationConfig {
  readonly decorator: ServiceDecoratorKind;
  readonly providers: DiProviderFlags;
  readonly modifiers: DiModifierFlags;
}

export type DiResolutionOutcome =
  | {
      readonly kind: 'resolved';
      readonly resolvedAt: Exclude<DiNodeId, 'null-injector'>;
      readonly instanceTag: string;
      readonly title: string;
      readonly detail: string;
    }
  | {
      readonly kind: 'optional-null';
      readonly stoppedAt: DiNodeId;
      readonly reason: DiNotFoundReason;
      readonly title: string;
      readonly detail: string;
    }
  | {
      readonly kind: 'provider-not-found';
      readonly code: 'NG0201';
      readonly stoppedAt: DiNodeId;
      readonly reason: DiNotFoundReason;
      readonly title: string;
      readonly detail: string;
    };

export interface DiLookupStep {
  readonly stepNumber: number;
  readonly shortLabel: string;
  readonly title: string;
  readonly explanation: string;
  readonly activeNodeId: DiNodeId;
  readonly activeCodeBlockId: DiCodeBlockId;
  readonly debugLine: string;
  readonly nodeStates: Readonly<Record<DiNodeId, DiNodeLookupState>>;
  readonly edgeStates: Readonly<Record<DiEdgeId, DiEdgeState>>;
  readonly barrierAfterNode: 'child' | 'parent' | null;
  readonly barrierLabel: string | null;
  readonly outcome: DiResolutionOutcome | null;
}

export interface DiPreset {
  readonly id: string;
  readonly label: string;
  readonly badge: string;
  readonly description: string;
  readonly config: DiSimulationConfig;
}

export interface DiTreeNodeMeta {
  readonly id: DiNodeId;
  readonly label: string;
  readonly subtitle: string;
  readonly hierarchy: 'element' | 'environment' | 'null';
  readonly instanceTag: string;
  readonly providerScopeLabel: string;
}

export interface DiModifierMeta {
  readonly key: keyof DiModifierFlags;
  readonly label: string;
  readonly flagSnippet: string;
  readonly description: string;
}
