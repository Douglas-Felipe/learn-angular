import {
  FREE_SHIPPING_MIN,
  INITIAL_PRECO,
  INITIAL_QUANTIDADE,
  REACTIVITY_NODES,
  REACTIVITY_STEP_TEXT,
  SHIPPING_COST,
} from '../data/reactivity-graph.data';
import {
  ReactivityAction,
  ReactivityDerivedId,
  ReactivityEdgeId,
  ReactivityNodeDefinition,
  ReactivityNodeId,
  ReactivityNodeSnapshot,
  ReactivityNodeStatus,
  ReactivityStep,
  ReactivityStepKind,
  ReactivityStepText,
  ReactivityValues,
} from '../interfaces/reactivity.interface';

type NodeValue = ReactivityValues[ReactivityNodeId];
type ReadFn = <K extends ReactivityNodeId>(id: K) => ReactivityValues[K];

interface RuntimeNode {
  readonly definition: ReactivityNodeDefinition;
  value: NodeValue | null;
  version: number;
  dirty: boolean;
  recomputes: number;
  /** Versão de cada dependência na última execução. */
  readonly seen: Map<ReactivityNodeId, number>;
  /** Consumidores vivos, na ordem em que leram este nó pela primeira vez (como no Angular). */
  readonly liveConsumers: Set<ReactivityDerivedId>;
}

const COMPUTATIONS: {
  readonly [K in ReactivityDerivedId]: (read: ReadFn) => ReactivityValues[K];
} = {
  subtotal: (read) => read('preco') * read('quantidade'),
  frete: (read) => (read('subtotal') >= FREE_SHIPPING_MIN ? 'Grátis' : 'Padrão'),
  total: (read) => read('subtotal') + SHIPPING_COST[read('frete')],
  registro: (read) => read('total'),
  parcela: (read) => read('total') / 10,
};

const FOCUS_STATUS: Readonly<Partial<Record<ReactivityStepKind, ReactivityNodeStatus>>> = {
  write: 'written',
  check: 'checking',
  recompute: 'recomputed',
  'recompute-equal': 'recomputed',
  reuse: 'reused',
  'effect-run': 'recomputed',
  'effect-skipped': 'reused',
  'read-cached': 'reused',
};

const edgesInto = (definition: ReactivityNodeDefinition): ReactivityEdgeId[] =>
  definition.dependencies.map((dependency): ReactivityEdgeId => `${dependency}->${definition.id}`);

export const REACTIVITY_EDGES = REACTIVITY_NODES.flatMap(({ id: to, dependencies, isLive }) =>
  dependencies.map((from) => ({ id: `${from}->${to}` as ReactivityEdgeId, from, to, isLive })),
);

/**
 * Executa as ações sobre uma réplica do algoritmo push-pull de `@angular/core/primitives/signals`
 * e devolve um passo por evento observável. O contrato com o runtime real é verificado em
 * `reactivity-simulation.runtime.spec.ts`.
 */
export function buildReactivitySteps(actions: readonly ReactivityAction[]): ReactivityStep[] {
  const steps: ReactivityStep[] = [];
  const nodes = new Map<ReactivityNodeId, RuntimeNode>(
    REACTIVITY_NODES.map((definition) => [
      definition.id,
      {
        definition,
        value: null,
        version: 0,
        dirty: false,
        recomputes: 0,
        seen: new Map(),
        liveConsumers: new Set(),
      },
    ]),
  );
  const getNode = (id: ReactivityNodeId): RuntimeNode => nodes.get(id)!;

  const snapshot = (
    node: RuntimeNode,
    kind: ReactivityStepKind,
    focusId: ReactivityNodeId | null,
  ): ReactivityNodeSnapshot => {
    const focusStatus = node.definition.id === focusId ? FOCUS_STATUS[kind] : undefined;
    const restingStatus = node.version === 0 ? 'unread' : node.dirty ? 'dirty' : 'clean';
    return {
      value: node.value === null ? '—' : String(node.value),
      version: node.version,
      recomputes: node.recomputes,
      status: focusStatus ?? restingStatus,
    };
  };

  const emit = (
    kind: ReactivityStepKind,
    nodeId: ReactivityNodeId | null,
    { label, title }: ReactivityStepText,
    activeEdges: readonly ReactivityEdgeId[] = [],
  ): void => {
    const snapshots = Object.fromEntries(
      [...nodes].map(([id, node]) => [id, snapshot(node, kind, nodeId)]),
    ) as Record<ReactivityNodeId, ReactivityNodeSnapshot>;
    steps.push({ kind, nodeId, label, title, nodes: snapshots, activeEdges });
  };

  const read: ReadFn = <K extends ReactivityNodeId>(id: K) => {
    refresh(id);
    return getNode(id).value as ReactivityValues[K];
  };

  const recompute = (id: ReactivityDerivedId): void => {
    const node = getNode(id);
    const previous = node.value;
    if (node.definition.isLive) {
      node.definition.dependencies.forEach((dependency) =>
        getNode(dependency).liveConsumers.add(id),
      );
    }
    const next = COMPUTATIONS[id](read);
    node.definition.dependencies.forEach((dependency) =>
      node.seen.set(dependency, getNode(dependency).version),
    );
    node.dirty = false;
    node.recomputes++;
    const edges = edgesInto(node.definition);

    if (Object.is(previous, next)) {
      emit('recompute-equal', id, REACTIVITY_STEP_TEXT.recomputeEqual(id, next), edges);
      return;
    }
    node.value = next;
    node.version++;
    if (node.definition.kind === 'effect') {
      emit('effect-run', id, REACTIVITY_STEP_TEXT.effectRun(next), edges);
      return;
    }
    const text =
      previous === null
        ? REACTIVITY_STEP_TEXT.firstCompute(id, next)
        : REACTIVITY_STEP_TEXT.recompute(id, previous, next);
    emit('recompute', id, text, edges);
  };

  const dependenciesChanged = (node: RuntimeNode): boolean =>
    node.definition.dependencies.some((dependency) => {
      refresh(dependency);
      return node.seen.get(dependency) !== getNode(dependency).version;
    });

  /** Deixa o nó atualizado, recalculando só se alguma dependência mudou de versão. */
  function refresh(id: ReactivityNodeId): void {
    const node = getNode(id);
    if (node.definition.kind === 'signal') {
      return;
    }
    if (dependenciesChanged(node)) {
      recompute(id as ReactivityDerivedId); // só signals não têm computação
      return;
    }
    if (node.dirty) {
      node.dirty = false;
      emit('reuse', id, REACTIVITY_STEP_TEXT.reuse(id, node.value), edgesInto(node.definition));
    }
  }

  /** Marca os consumidores vivos em profundidade e devolve as arestas percorridas. */
  const markConsumersDirty = (id: ReactivityNodeId): ReactivityEdgeId[] =>
    [...getNode(id).liveConsumers].flatMap((consumerId) => {
      const consumer = getNode(consumerId);
      if (consumer.dirty) {
        return [];
      }
      consumer.dirty = true;
      return [`${id}->${consumerId}` as const, ...markConsumersDirty(consumerId)];
    });

  const write = ({ target, value }: Extract<ReactivityAction, { type: 'set' }>): void => {
    const node = getNode(target);
    const call = `${target}.set(${typeof value === 'string' ? `'${value}'` : value})`;
    if (Object.is(node.value, value)) {
      emit('write-ignored', target, REACTIVITY_STEP_TEXT.writeIgnored(call));
      return;
    }
    node.value = value;
    node.version++;
    emit('write', target, REACTIVITY_STEP_TEXT.write(call));

    const edges = markConsumersDirty(target);
    if (edges.length > 0) {
      emit('push', target, REACTIVITY_STEP_TEXT.push(target), edges);
    } else {
      emit('push-stopped', target, REACTIVITY_STEP_TEXT.pushStopped);
    }
  };

  const flushEffect = (): void => {
    const effectNode = getNode('registro');
    if (!effectNode.dirty) {
      return;
    }
    const dirtyPath = [...nodes.values()]
      .filter((node) => node.dirty)
      .flatMap((node) => edgesInto(node.definition));
    emit('check', 'registro', REACTIVITY_STEP_TEXT.check, dirtyPath);

    if (dependenciesChanged(effectNode)) {
      recompute('registro');
      return;
    }
    effectNode.dirty = false;
    emit('effect-skipped', 'registro', REACTIVITY_STEP_TEXT.effectSkipped);
  };

  const readFromOutside = (id: ReactivityDerivedId): void => {
    const node = getNode(id);
    const recomputesBefore = node.recomputes;
    read(id);
    if (node.recomputes === recomputesBefore) {
      emit('read-cached', id, REACTIVITY_STEP_TEXT.readCached(id, node.value));
    }
  };

  // Primeira execução do effect: monta o grafo antes de o laboratório começar.
  Object.assign(getNode('preco'), { value: INITIAL_PRECO, version: 1 });
  Object.assign(getNode('quantidade'), { value: INITIAL_QUANTIDADE, version: 1 });
  recompute('registro');
  nodes.forEach((node) => (node.recomputes = 0));
  steps.length = 0;
  emit('initial', null, REACTIVITY_STEP_TEXT.initial);

  for (const action of actions) {
    switch (action.type) {
      case 'set':
        write(action);
        break;
      case 'flush':
        flushEffect();
        break;
      case 'read':
        readFromOutside(action.target);
        break;
    }
  }
  return steps;
}
