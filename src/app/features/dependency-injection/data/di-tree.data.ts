import {
  DiEdgeId,
  DiModifierMeta,
  DiNodeId,
  DiNotFoundReason,
  DiParentProviderKind,
  DiPreset,
  DiSimulationConfig,
  DiTreeNodeMeta,
  ServiceDecoratorKind,
} from '../interfaces/dependency-injection.interface';

export const DI_PLAYBACK_INTERVAL_MS = 1400;

export const DI_TREE_NODES: Readonly<Record<DiNodeId, DiTreeNodeMeta>> = {
  'null-injector': {
    id: 'null-injector',
    label: 'NullInjector',
    subtitle: 'Topo final (acima do PlatformInjector)',
    hierarchy: 'null',
    instanceTag: 'sem instância',
    providerScopeLabel: 'Sem providers (sempre lança NG0201)',
  },
  'root-env': {
    id: 'root-env',
    label: 'Root EnvironmentInjector',
    subtitle: 'Escopo global da aplicação',
    hierarchy: 'environment',
    instanceTag: 'LoggerService#root',
    providerScopeLabel: '@Service() / app.config.ts',
  },
  'app-root': {
    id: 'app-root',
    label: 'AppRootComponent',
    subtitle: '<app-root> (ElementInjector raiz)',
    hierarchy: 'element',
    instanceTag: 'LoggerService#app-root',
    providerScopeLabel: '@Component({ providers: [LoggerService] })',
  },
  parent: {
    id: 'parent',
    label: 'ParentComponent',
    subtitle: '<app-parent> (Host de <app-child>)',
    hierarchy: 'element',
    instanceTag: 'LoggerService#pai',
    providerScopeLabel: '@Component({ providers / viewProviders })',
  },
  child: {
    id: 'child',
    label: 'ChildComponent',
    subtitle: '<app-child> (Solicitante do inject)',
    hierarchy: 'element',
    instanceTag: 'LoggerService#filho',
    providerScopeLabel: '@Component({ providers: [LoggerService] })',
  },
};

export const DI_MODIFIER_OPTIONS: readonly DiModifierMeta[] = [
  {
    key: 'self',
    label: 'self',
    flagSnippet: 'self: true',
    description: 'Procura SOMENTE no ElementInjector do próprio ChildComponent; não sobe para o Pai nem para o Root.',
  },
  {
    key: 'skipSelf',
    label: 'skipSelf',
    flagSnippet: 'skipSelf: true',
    description: 'Pula o ElementInjector de ChildComponent e inicia a busca diretamente no ParentComponent (host).',
  },
  {
    key: 'host',
    label: 'host',
    flagSnippet: 'host: true',
    description: 'Para a subida ao atingir o componente host (ParentComponent); não alcança AppRoot nem Root EnvironmentInjector.',
  },
  {
    key: 'optional',
    label: 'optional',
    flagSnippet: 'optional: true',
    description: 'Se não encontrar (ou bater em barreira self/host), retorna null em vez de lançar NG0201.',
  },
];

export const DI_PARENT_PROVIDER_OPTIONS: readonly {
  readonly kind: DiParentProviderKind;
  readonly label: string;
}[] = [
  { kind: 'none', label: 'OFF' },
  { kind: 'providers', label: 'providers' },
  { kind: 'viewProviders', label: 'viewProviders' },
];

export const DI_EDGE_TRANSITION_LABELS: Readonly<Record<DiEdgeId, string>> = {
  'child-to-parent': 'ElementInjector de ChildComponent para ParentComponent',
  'parent-to-app-root': 'ElementInjector de ParentComponent para AppRootComponent',
  'app-root-to-root-env': 'ElementInjector de AppRootComponent para Root EnvironmentInjector',
  'root-env-to-null': 'Root EnvironmentInjector para PlatformInjector e, por fim, NullInjector',
};

export const DI_DEFAULT_CONFIG: DiSimulationConfig = {
  decorator: 'service-auto',
  providers: {
    child: false,
    parent: 'none',
    appRoot: false,
    rootAppConfig: false,
  },
  modifiers: {
    self: false,
    skipSelf: false,
    host: false,
    optional: false,
  },
};

export const DI_NODE_SHORT_LABELS: Readonly<Record<DiNodeId, string>> = {
  child: 'Child',
  parent: 'Parent',
  'app-root': 'AppRoot',
  'root-env': 'Root Env',
  'null-injector': 'NullInjector',
};

export const DI_NOT_FOUND_REASON_TEXT: Readonly<Record<DiNotFoundReason, string>> = {
  'self-skip-conflict': 'self: true e skipSelf: true se anulam no mesmo ElementInjector',
  'self-boundary': 'self: true impediu subir para o ElementInjector do ParentComponent',
  'host-boundary': 'host: true limitou a busca até o host (ParentComponent)',
  'host-providers-hidden':
    'ParentComponent declarou em providers[], mas host: true enxerga apenas viewProviders[] no componente host',
  'not-provided': 'a busca subiu (Root → PlatformInjector) até o NullInjector sem encontrar nenhum provider',
};

export const DI_DECORATOR_CODE_SNIPPETS: Readonly<
  Record<ServiceDecoratorKind, { readonly signature: string; readonly comment: string }>
> = {
  'service-auto': {
    signature: '@Service()',
    comment: '// Angular v22: autoProvided: true (registra no Root EnvironmentInjector)',
  },
  'service-manual': {
    signature: '@Service({ autoProvided: false })',
    comment: '// Exige declaração manual em providers[] para ficar visível',
  },
};

export const DI_STEP_COPY = {
  consumerSignature: 'export class ChildComponent',
  consumerComment: '// Injection Context ativo na criação do componente',
  optionalNullTitle: 'Resolvido como null (optional: true)',
  ng0201Title: 'NG0201: No provider found for `LoggerService`.',
  skipSelfShortLabel: '0. Pula Child',
  skipSelfTitle: '0. skipSelf: true pula ChildComponent',
  skipSelfExplanation:
    'Com skipSelf: true, o Angular ignora o ElementInjector do próprio ChildComponent mesmo que ele declare providers.',
  skipSelfClimbParentExplanation:
    'Como ChildComponent foi pulado por skipSelf: true, o Injector sobe diretamente para ParentComponent.',
  skipSelfDebugLine: 'skipSelf: true -> ignorando ElementInjector de ChildComponent',
  selfSkipBarrierLabel: 'Barreira: self: true + skipSelf: true',
  selfSkipShortOptional: 'null (self+skip)',
  selfSkipShortError: 'Barreira self+skip',
  selfSkipDebugOptional: 'self + skipSelf sem retorno -> optional: true retorna null',
  selfSkipDebugError: 'throw NG0201 (self + skipSelf impedem busca local e subida)',
  childCheckShortLabel: '0. Child',
  childCheckTitle: '0. Verifica ElementInjector de ChildComponent',
  childCheckExplanation:
    'A busca sempre inicia no NodeInjector/ElementInjector do componente solicitante antes de subir na árvore.',
  selfBarrierLabel: 'Barreira: self: true',
  selfShortOptional: 'null (self)',
  selfShortError: 'Barreira self',
  selfDebugOptional: 'self: true bloqueou subida -> optional: true retorna null',
  selfDebugError: 'throw NG0201 (self: true bloqueou subida após ChildComponent)',
  hostBarrierLabel: 'Barreira: host: true',
  hostProvidersBarrierLabel: 'Barreira: host exige viewProviders',
  hostShortOptional: 'null (host)',
  hostShortError: 'Barreira host',
  hostDebugOptional: 'host: true parou em ParentComponent -> optional: true retorna null',
  hostDebugError: 'throw NG0201 (host: true parou no host ParentComponent)',
  hostProvidersDebugOptional:
    'host: true ignora providers[] em ParentComponent (só vê viewProviders[]) -> optional: true retorna null',
  hostProvidersDebugError:
    'throw NG0201 (ParentComponent usa providers[], mas host: true só vê viewProviders[])',
  nullShortOptional: 'null (topo)',
  nullShortError: 'NG0201',
  nullDebugOptional: 'NullInjector atingido -> optional: true devolve null',
  nullDebugError: 'NullInjector: throw NG0201 No provider found for `LoggerService`.',
  noProvidersActive: 'Nenhum provider ativo para LoggerService!',
  serviceClassLine: 'export class LoggerService { log(msg: string) { ... } }',
  providersSignature: 'providers / viewProviders',
  providersComment: '// Escopos ativos na árvore de injetores',
} as const;

export const DI_PRESETS: readonly DiPreset[] = [
  {
    id: 'root-default',
    label: 'Root padrão (@Service)',
    badge: 'OK • Root',
    description: 'Busca sobe pelo ElementInjector até resolver LoggerService#root no EnvironmentInjector.',
    config: DI_DEFAULT_CONFIG,
  },
  {
    id: 'shadowing-skip-self',
    label: 'Shadowing + skipSelf',
    badge: 'skipSelf',
    description: 'Filho e Pai têm providers próprios, mas skipSelf: true pula o Filho e pega a instância do Pai.',
    config: {
      decorator: 'service-manual',
      providers: { child: true, parent: 'providers', appRoot: false, rootAppConfig: false },
      modifiers: { self: false, skipSelf: true, host: false, optional: false },
    },
  },
  {
    id: 'self-error',
    label: 'self: true sem provider local',
    badge: 'NG0201',
    description: 'Mesmo com @Service() no Root, self: true bloqueia a subida após o Filho e lança NG0201.',
    config: {
      decorator: 'service-auto',
      providers: { child: false, parent: 'none', appRoot: false, rootAppConfig: false },
      modifiers: { self: true, skipSelf: false, host: false, optional: false },
    },
  },
  {
    id: 'self-optional',
    label: 'self + optional (null seguro)',
    badge: 'null',
    description: 'Barreira de self: true mantida, mas optional: true devolve null em segurança.',
    config: {
      decorator: 'service-auto',
      providers: { child: false, parent: 'none', appRoot: false, rootAppConfig: false },
      modifiers: { self: true, skipSelf: false, host: false, optional: true },
    },
  },
  {
    id: 'host-boundary',
    label: 'host: true com providers',
    badge: 'NG0201',
    description:
      'ParentComponent declara em providers[] (não viewProviders[]) e AppRoot também tem; com host: true, providers[] do host é oculto e lança NG0201.',
    config: {
      decorator: 'service-manual',
      providers: { child: false, parent: 'providers', appRoot: true, rootAppConfig: false },
      modifiers: { self: false, skipSelf: false, host: true, optional: false },
    },
  },
  {
    id: 'host-view-providers',
    label: 'host: true + viewProviders',
    badge: 'OK • Host',
    description:
      'ParentComponent declara em viewProviders[]; com host: true, ChildComponent resolve LoggerService#pai no componente host.',
    config: {
      decorator: 'service-manual',
      providers: { child: false, parent: 'viewProviders', appRoot: false, rootAppConfig: false },
      modifiers: { self: false, skipSelf: false, host: true, optional: false },
    },
  },
];
