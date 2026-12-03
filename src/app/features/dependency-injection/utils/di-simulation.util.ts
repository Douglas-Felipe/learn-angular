import { DebuggerCodeBlockView } from '../../../shared/components/code-debugger-shell/code-debugger-shell.interface';
import {
  DI_DECORATOR_CODE_SNIPPETS,
  DI_EDGE_TRANSITION_LABELS,
  DI_MODIFIER_OPTIONS,
  DI_NODE_SHORT_LABELS,
  DI_NOT_FOUND_REASON_TEXT,
  DI_STEP_COPY,
  DI_TREE_NODES,
} from '../data/di-tree.data';
import { DI_ACCENT_DEBUGGER_BLOCK_CLASSES } from '../data/di-visual.config';
import {
  DiAccentTone,
  DiCodeBlockId,
  DiEdgeId,
  DiEdgeState,
  DiLookupStep,
  DiModifierFlags,
  DiNodeId,
  DiNodeLookupState,
  DiNotFoundReason,
  DiParentProviderKind,
  DiResolutionOutcome,
  DiSimulationConfig,
  ServiceDecoratorKind,
} from '../interfaces/dependency-injection.interface';

const INITIAL_NODE_STATES: Readonly<Record<DiNodeId, DiNodeLookupState>> = {
  child: 'idle',
  parent: 'idle',
  'app-root': 'idle',
  'root-env': 'idle',
  'null-injector': 'idle',
};

const INITIAL_EDGE_STATES: Readonly<Record<DiEdgeId, DiEdgeState>> = {
  'child-to-parent': 'idle',
  'parent-to-app-root': 'idle',
  'app-root-to-root-env': 'idle',
  'root-env-to-null': 'idle',
};

function createNotFoundOutcome(
  stoppedAt: DiNodeId,
  reason: DiNotFoundReason,
  optional: boolean
): DiResolutionOutcome {
  const nodeLabel = DI_TREE_NODES[stoppedAt].label;

  if (optional) {
    return {
      kind: 'optional-null',
      stoppedAt,
      reason,
      title: DI_STEP_COPY.optionalNullTitle,
      detail: `Parou em ${nodeLabel}: ${DI_NOT_FOUND_REASON_TEXT[reason]}. Como optional: true está ativo, inject() retorna null sem lançar erro.`,
    };
  }

  return {
    kind: 'provider-not-found',
    code: 'NG0201',
    stoppedAt,
    reason,
    title: DI_STEP_COPY.ng0201Title,
    detail: `Parou em ${nodeLabel} porque ${DI_NOT_FOUND_REASON_TEXT[reason]}.`,
  };
}

function createResolvedOutcome(
  resolvedAt: Exclude<DiNodeId, 'null-injector'>,
  scopeSuffix = ''
): DiResolutionOutcome {
  const node = DI_TREE_NODES[resolvedAt];
  return {
    kind: 'resolved',
    resolvedAt,
    instanceTag: node.instanceTag,
    title: `Instância entregue por ${node.label}`,
    detail: `O Injector localizou o provider de LoggerService em ${node.label}${scopeSuffix} e entregou ${node.instanceTag}.`,
  };
}

export function cycleParentProviderKind(current: DiParentProviderKind): DiParentProviderKind {
  if (current === 'none') {
    return 'providers';
  }
  if (current === 'providers') {
    return 'viewProviders';
  }
  return 'none';
}

export function isAutoProvidedDecorator(decorator: ServiceDecoratorKind): boolean {
  return decorator === 'service-auto';
}

export function isRootProvided(config: DiSimulationConfig): boolean {
  return isAutoProvidedDecorator(config.decorator) || config.providers.rootAppConfig;
}

export function isSameDiConfig(a: DiSimulationConfig, b: DiSimulationConfig): boolean {
  return (
    a.decorator === b.decorator &&
    a.providers.child === b.providers.child &&
    a.providers.parent === b.providers.parent &&
    a.providers.appRoot === b.providers.appRoot &&
    a.providers.rootAppConfig === b.providers.rootAppConfig &&
    a.modifiers.self === b.modifiers.self &&
    a.modifiers.skipSelf === b.modifiers.skipSelf &&
    a.modifiers.host === b.modifiers.host &&
    a.modifiers.optional === b.modifiers.optional
  );
}

export function formatInjectCall(modifiers: DiModifierFlags): string {
  const activeFlags = DI_MODIFIER_OPTIONS.filter((entry) => modifiers[entry.key]).map(
    (entry) => entry.flagSnippet
  );

  if (activeFlags.length === 0) {
    return 'inject(LoggerService)';
  }

  return `inject(LoggerService, { ${activeFlags.join(', ')} })`;
}

export function buildDiLookupSteps(config: DiSimulationConfig): readonly DiLookupStep[] {
  const steps: DiLookupStep[] = [];
  const nodeStates: Record<DiNodeId, DiNodeLookupState> = { ...INITIAL_NODE_STATES };
  const edgeStates: Record<DiEdgeId, DiEdgeState> = { ...INITIAL_EDGE_STATES };
  const { modifiers, providers } = config;

  const pushStep = (params: {
    shortLabel: string;
    title: string;
    explanation: string;
    activeNodeId: DiNodeId;
    activeCodeBlockId: DiCodeBlockId;
    debugLine: string;
    barrierAfterNode?: 'child' | 'parent' | null;
    barrierLabel?: string | null;
    outcome?: DiResolutionOutcome | null;
  }): void => {
    steps.push({
      stepNumber: steps.length,
      shortLabel: params.shortLabel,
      title: params.title,
      explanation: params.explanation,
      activeNodeId: params.activeNodeId,
      activeCodeBlockId: params.activeCodeBlockId,
      debugLine: params.debugLine,
      nodeStates: { ...nodeStates },
      edgeStates: { ...edgeStates },
      barrierAfterNode: params.barrierAfterNode ?? null,
      barrierLabel: params.barrierLabel ?? null,
      outcome: params.outcome ?? null,
    });
  };

  if (modifiers.skipSelf) {
    nodeStates.child = 'skipped';
    pushStep({
      shortLabel: DI_STEP_COPY.skipSelfShortLabel,
      title: DI_STEP_COPY.skipSelfTitle,
      explanation: DI_STEP_COPY.skipSelfExplanation,
      activeNodeId: 'child',
      activeCodeBlockId: 'consumer',
      debugLine: DI_STEP_COPY.skipSelfDebugLine,
    });

    if (modifiers.self) {
      nodeStates.child = 'blocked';
      edgeStates['child-to-parent'] = 'blocked';
      const outcome = createNotFoundOutcome('child', 'self-skip-conflict', modifiers.optional);
      pushStep({
        shortLabel: modifiers.optional
          ? DI_STEP_COPY.selfSkipShortOptional
          : DI_STEP_COPY.selfSkipShortError,
        title: outcome.title,
        explanation: outcome.detail,
        activeNodeId: 'child',
        activeCodeBlockId: 'consumer',
        debugLine: modifiers.optional
          ? DI_STEP_COPY.selfSkipDebugOptional
          : DI_STEP_COPY.selfSkipDebugError,
        barrierAfterNode: 'child',
        barrierLabel: DI_STEP_COPY.selfSkipBarrierLabel,
        outcome,
      });
      return steps;
    }
  } else {
    nodeStates.child = 'checking';
    pushStep({
      shortLabel: DI_STEP_COPY.childCheckShortLabel,
      title: DI_STEP_COPY.childCheckTitle,
      explanation: DI_STEP_COPY.childCheckExplanation,
      activeNodeId: 'child',
      activeCodeBlockId: 'consumer',
      debugLine: `${formatInjectCall(modifiers)} -> consultando ChildComponent`,
    });

    if (providers.child) {
      nodeStates.child = 'found';
      const outcome = createResolvedOutcome('child');
      pushStep({
        shortLabel: `Achou (${DI_NODE_SHORT_LABELS.child})`,
        title: outcome.title,
        explanation: outcome.detail,
        activeNodeId: 'child',
        activeCodeBlockId: 'providers',
        debugLine: `HIT em ChildComponent -> entrega ${DI_TREE_NODES.child.instanceTag}`,
        outcome,
      });
      return steps;
    }

    nodeStates.child = 'missed';

    if (modifiers.self) {
      nodeStates.child = 'blocked';
      edgeStates['child-to-parent'] = 'blocked';
      const outcome = createNotFoundOutcome('child', 'self-boundary', modifiers.optional);
      pushStep({
        shortLabel: modifiers.optional
          ? DI_STEP_COPY.selfShortOptional
          : DI_STEP_COPY.selfShortError,
        title: outcome.title,
        explanation: outcome.detail,
        activeNodeId: 'child',
        activeCodeBlockId: 'consumer',
        debugLine: modifiers.optional
          ? DI_STEP_COPY.selfDebugOptional
          : DI_STEP_COPY.selfDebugError,
        barrierAfterNode: 'child',
        barrierLabel: DI_STEP_COPY.selfBarrierLabel,
        outcome,
      });
      return steps;
    }
  }

  const climbStep = (params: {
    nodeId: Exclude<DiNodeId, 'child' | 'null-injector'>;
    edgeFromPrev: DiEdgeId;
    hasProvider: boolean;
    codeBlock: DiCodeBlockId;
    explanation?: string;
    scopeSuffix?: string;
    hostBarrier?: boolean;
    hostProvidersHidden?: boolean;
  }): boolean => {
    const node = DI_TREE_NODES[params.nodeId];
    edgeStates[params.edgeFromPrev] = 'active';
    nodeStates[params.nodeId] = 'checking';
    pushStep({
      shortLabel: DI_NODE_SHORT_LABELS[params.nodeId],
      title: `${steps.length}. Verifica ${node.label}`,
      explanation:
        params.explanation ??
        `Não encontrou abaixo; o Injector sobe do ${DI_EDGE_TRANSITION_LABELS[params.edgeFromPrev]}.`,
      activeNodeId: params.nodeId,
      activeCodeBlockId: params.codeBlock,
      debugLine: `Buscando LoggerService em ${node.label}...`,
    });

    edgeStates[params.edgeFromPrev] = 'done';

    if (params.hasProvider) {
      nodeStates[params.nodeId] = 'found';
      const outcome = createResolvedOutcome(params.nodeId, params.scopeSuffix ?? '');
      pushStep({
        shortLabel: `Achou (${DI_NODE_SHORT_LABELS[params.nodeId]})`,
        title: outcome.title,
        explanation: outcome.detail,
        activeNodeId: params.nodeId,
        activeCodeBlockId: params.codeBlock,
        debugLine: `HIT em ${node.label}${params.scopeSuffix ?? ''} -> entrega ${node.instanceTag}`,
        outcome,
      });
      return true;
    }

    nodeStates[params.nodeId] = 'missed';

    if (params.hostBarrier) {
      nodeStates[params.nodeId] = 'blocked';
      edgeStates['parent-to-app-root'] = 'blocked';
      const reason: DiNotFoundReason = params.hostProvidersHidden
        ? 'host-providers-hidden'
        : 'host-boundary';
      const outcome = createNotFoundOutcome(params.nodeId, reason, modifiers.optional);
      const barrierLabel = params.hostProvidersHidden
        ? DI_STEP_COPY.hostProvidersBarrierLabel
        : DI_STEP_COPY.hostBarrierLabel;
      const debugLine = params.hostProvidersHidden
        ? modifiers.optional
          ? DI_STEP_COPY.hostProvidersDebugOptional
          : DI_STEP_COPY.hostProvidersDebugError
        : modifiers.optional
          ? DI_STEP_COPY.hostDebugOptional
          : DI_STEP_COPY.hostDebugError;

      pushStep({
        shortLabel: modifiers.optional
          ? DI_STEP_COPY.hostShortOptional
          : DI_STEP_COPY.hostShortError,
        title: outcome.title,
        explanation: outcome.detail,
        activeNodeId: params.nodeId,
        activeCodeBlockId: 'consumer',
        debugLine,
        barrierAfterNode: 'parent',
        barrierLabel,
        outcome,
      });
      return true;
    }

    return false;
  };

  const parentVisibleForLookup = modifiers.host
    ? providers.parent === 'viewProviders'
    : providers.parent !== 'none';
  const parentScopeSuffix =
    providers.parent === 'viewProviders'
      ? ' (viewProviders)'
      : providers.parent === 'providers'
        ? ' (providers)'
        : '';

  if (
    climbStep({
      nodeId: 'parent',
      edgeFromPrev: 'child-to-parent',
      hasProvider: parentVisibleForLookup,
      codeBlock: 'providers',
      explanation: modifiers.skipSelf ? DI_STEP_COPY.skipSelfClimbParentExplanation : undefined,
      scopeSuffix: parentScopeSuffix,
      hostBarrier: modifiers.host,
      hostProvidersHidden: modifiers.host && providers.parent === 'providers',
    })
  ) {
    return steps;
  }

  if (
    climbStep({
      nodeId: 'app-root',
      edgeFromPrev: 'parent-to-app-root',
      hasProvider: providers.appRoot,
      codeBlock: 'providers',
    })
  ) {
    return steps;
  }

  if (
    climbStep({
      nodeId: 'root-env',
      edgeFromPrev: 'app-root-to-root-env',
      hasProvider: isRootProvided(config),
      codeBlock: isAutoProvidedDecorator(config.decorator) ? 'service' : 'providers',
    })
  ) {
    return steps;
  }

  edgeStates['root-env-to-null'] = modifiers.optional ? 'done' : 'error';
  nodeStates['null-injector'] = modifiers.optional ? 'optional-null' : 'error';
  const nullOutcome = createNotFoundOutcome('null-injector', 'not-provided', modifiers.optional);
  pushStep({
    shortLabel: modifiers.optional ? DI_STEP_COPY.nullShortOptional : DI_STEP_COPY.nullShortError,
    title: nullOutcome.title,
    explanation: nullOutcome.detail,
    activeNodeId: 'null-injector',
    activeCodeBlockId: 'consumer',
    debugLine: modifiers.optional ? DI_STEP_COPY.nullDebugOptional : DI_STEP_COPY.nullDebugError,
    outcome: nullOutcome,
  });

  return steps;
}

function getProvidersSummaryLine(config: DiSimulationConfig): string {
  const scopes: string[] = [];
  if (config.providers.child) scopes.push('ChildComponent.providers');
  if (config.providers.parent === 'providers') {
    scopes.push('ParentComponent.providers');
  } else if (config.providers.parent === 'viewProviders') {
    scopes.push('ParentComponent.viewProviders');
  }
  if (config.providers.appRoot) scopes.push('AppRootComponent.providers');
  if (isAutoProvidedDecorator(config.decorator)) {
    scopes.push('Root (autoProvided)');
  } else if (config.providers.rootAppConfig) {
    scopes.push('ApplicationConfig.providers');
  }

  return scopes.length > 0 ? scopes.join(' | ') : DI_STEP_COPY.noProvidersActive;
}

export function buildDiDebuggerBlocks(
  config: DiSimulationConfig,
  step: DiLookupStep
): readonly DebuggerCodeBlockView[] {
  const serviceCode = DI_DECORATOR_CODE_SNIPPETS[config.decorator];
  const consumerLine = `private readonly logger = ${formatInjectCall(config.modifiers)};`;
  const providersLine = getProvidersSummaryLine(config);

  const isErrorStep = step.outcome?.kind === 'provider-not-found';

  const makeTone = (blockId: DiCodeBlockId, defaultTone: DiAccentTone): DiAccentTone =>
    isErrorStep && step.activeCodeBlockId === blockId ? 'error' : defaultTone;

  const serviceTone = makeTone('service', 'success');
  const providersTone = makeTone('providers', 'info');
  const consumerTone = makeTone('consumer', 'purple');

  return [
    {
      id: 'service',
      signature: serviceCode.signature,
      descriptionComment: serviceCode.comment,
      exampleLine: DI_STEP_COPY.serviceClassLine,
      omitBraces: true,
      isActive: step.activeCodeBlockId === 'service',
      activeClasses: DI_ACCENT_DEBUGGER_BLOCK_CLASSES[serviceTone].activeClasses,
      activeTextClass: DI_ACCENT_DEBUGGER_BLOCK_CLASSES[serviceTone].activeTextClass,
      debugLine: step.debugLine,
    },
    {
      id: 'providers',
      signature: DI_STEP_COPY.providersSignature,
      descriptionComment: DI_STEP_COPY.providersComment,
      exampleLine: `// Ativos: ${providersLine}`,
      omitBraces: true,
      isActive: step.activeCodeBlockId === 'providers',
      activeClasses: DI_ACCENT_DEBUGGER_BLOCK_CLASSES[providersTone].activeClasses,
      activeTextClass: DI_ACCENT_DEBUGGER_BLOCK_CLASSES[providersTone].activeTextClass,
      debugLine: step.debugLine,
    },
    {
      id: 'consumer',
      signature: DI_STEP_COPY.consumerSignature,
      descriptionComment: DI_STEP_COPY.consumerComment,
      exampleLine: consumerLine,
      isActive: step.activeCodeBlockId === 'consumer',
      activeClasses: DI_ACCENT_DEBUGGER_BLOCK_CLASSES[consumerTone].activeClasses,
      activeTextClass: DI_ACCENT_DEBUGGER_BLOCK_CLASSES[consumerTone].activeTextClass,
      debugLine: step.debugLine,
    },
  ];
}
