import { DebuggerCodeBlockView } from '../../../shared/components/code-debugger-shell/code-debugger-shell.interface';

export type ShippingOption = 'Padrão' | 'Grátis' | 'Expresso';

/** Valor guardado por cada nó do grafo; `registro` guarda o último total visto pelo effect. */
export interface ReactivityValues {
  readonly preco: number;
  readonly quantidade: number;
  readonly subtotal: number;
  readonly frete: ShippingOption;
  readonly total: number;
  readonly registro: number;
  readonly parcela: number;
}

export type ReactivityNodeId = keyof ReactivityValues;
export type ReactivitySourceId = 'preco' | 'quantidade';
export type ReactivityDerivedId = Exclude<ReactivityNodeId, ReactivitySourceId>;
export type ReactivityEdgeId = `${ReactivityNodeId}->${ReactivityNodeId}`;

export type ReactivityNodeKind = 'signal' | 'computed' | 'linkedSignal' | 'effect';

export interface ReactivityNodeDefinition {
  readonly id: ReactivityNodeId;
  readonly kind: ReactivityNodeKind;
  /** Dependências na ordem em que são lidas. */
  readonly dependencies: readonly ReactivityNodeId[];
  /** Só consumidores "vivos" (effect ou quem é lido por um) recebem o push. */
  readonly isLive: boolean;
}

export type ReactivityAction =
  | { readonly type: 'set'; readonly target: ReactivitySourceId; readonly value: number }
  | { readonly type: 'set'; readonly target: 'frete'; readonly value: ShippingOption }
  | { readonly type: 'flush' }
  | { readonly type: 'read'; readonly target: ReactivityDerivedId };

export type ReactivityScenarioId = 'diamond' | 'cutoff' | 'same-value' | 'override' | 'lazy';

export interface ReactivityScenario {
  readonly id: ReactivityScenarioId;
  readonly label: string;
  readonly description: string;
  readonly actions: readonly ReactivityAction[];
}

export type ReactivityStepKind =
  | 'initial'
  | 'write'
  | 'write-ignored'
  | 'push'
  | 'push-stopped'
  | 'check'
  | 'recompute'
  | 'recompute-equal'
  | 'reuse'
  | 'effect-run'
  | 'effect-skipped'
  | 'read-cached';

export type ReactivityAccentTone = 'info' | 'purple' | 'warning' | 'success' | 'error';
export type ReactivityFlow = 'push' | 'pull' | 'none';

export interface ReactivityStepCopy {
  readonly phase: string;
  readonly accent: ReactivityAccentTone;
  readonly flow: ReactivityFlow;
  readonly explanation: string;
}

export type ReactivityNodeStatus =
  'clean' | 'dirty' | 'unread' | 'written' | 'checking' | 'recomputed' | 'reused';

export interface ReactivityNodeSnapshot {
  readonly value: string;
  readonly version: number;
  readonly recomputes: number;
  readonly status: ReactivityNodeStatus;
}

export interface ReactivityStepText {
  readonly label: string;
  readonly title: string;
}

export interface ReactivityStep extends ReactivityStepText {
  readonly kind: ReactivityStepKind;
  /** Nó em foco; `null` no estado inicial. */
  readonly nodeId: ReactivityNodeId | null;
  readonly nodes: Readonly<Record<ReactivityNodeId, ReactivityNodeSnapshot>>;
  readonly activeEdges: readonly ReactivityEdgeId[];
}

export interface ReactivityCodeBlock
  extends Omit<
    DebuggerCodeBlockView,
    'isActive' | 'activeClasses' | 'activeTextClass' | 'debugLine'
  > {
  readonly id: ReactivityNodeId;
}

export type ReactivityTermId = 'push' | 'pull' | 'lazy' | 'glitchFree';

export interface ReactivityTermEntry {
  readonly label: string;
  readonly title: string;
  readonly description: string;
}
