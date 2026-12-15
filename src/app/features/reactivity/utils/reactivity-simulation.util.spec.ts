import { REACTIVITY_SCENARIOS } from '../data/reactivity-graph.data';
import { ReactivityScenarioId, ReactivityStep } from '../interfaces/reactivity.interface';
import { buildReactivitySteps, REACTIVITY_EDGES } from './reactivity-simulation.util';

const run = (id: ReactivityScenarioId): ReactivityStep[] =>
  buildReactivitySteps(REACTIVITY_SCENARIOS.find((scenario) => scenario.id === id)!.actions);

const summarize = (steps: readonly ReactivityStep[]): string[][] =>
  steps.map((step) => [step.kind, step.label, step.title]);

describe('buildReactivitySteps', () => {
  it('should expose one edge per dependency', () => {
    expect(REACTIVITY_EDGES.map((edge) => edge.id)).toEqual([
      'preco->subtotal',
      'quantidade->subtotal',
      'subtotal->frete',
      'subtotal->total',
      'frete->total',
      'total->registro',
      'total->parcela',
    ]);
  });

  it('should start from a stable graph where only parcela was never read', () => {
    const steps = buildReactivitySteps([]);

    expect(steps).toEqual([
      {
        kind: 'initial',
        nodeId: null,
        label: 'Início',
        title: 'Grafo montado e estável',
        activeEdges: [],
        nodes: {
          preco: { value: '50', version: 1, recomputes: 0, status: 'clean' },
          quantidade: { value: '2', version: 1, recomputes: 0, status: 'clean' },
          subtotal: { value: '100', version: 1, recomputes: 0, status: 'clean' },
          frete: { value: 'Padrão', version: 1, recomputes: 0, status: 'clean' },
          total: { value: '120', version: 1, recomputes: 0, status: 'clean' },
          registro: { value: '120', version: 1, recomputes: 0, status: 'clean' },
          parcela: { value: '—', version: 0, recomputes: 0, status: 'unread' },
        },
      },
    ]);
  });

  it('should recompute each node of the diamond exactly once', () => {
    const steps = run('diamond');

    expect(summarize(steps)).toEqual([
      ['initial', 'Início', 'Grafo montado e estável'],
      ['write', 'set()', 'quantidade.set(4)'],
      ['push', 'push', 'quantidade avisa os consumidores'],
      ['check', 'pull', 'O effect pergunta: total mudou?'],
      ['recompute', 'subtotal', 'subtotal recalcula: 100 → 200'],
      ['recompute', 'frete', 'frete recalcula: Padrão → Grátis'],
      ['recompute', 'total', 'total recalcula: 120 → 200'],
      ['effect-run', 'effect', "O effect roda: console.log('Total:', 200)"],
    ]);

    const { nodes } = steps[steps.length - 1];
    for (const id of ['subtotal', 'frete', 'total', 'registro'] as const) {
      expect(nodes[id].recomputes).toBe(1);
      expect(nodes[id].version).toBe(2);
    }
    expect(nodes.parcela.status).toBe('unread');
  });

  it('should push dirtiness through live consumers without computing anything', () => {
    const [, write, push, check, subtotal] = run('diamond');

    expect(write.nodes.quantidade).toEqual({
      value: '4',
      version: 2,
      recomputes: 0,
      status: 'written',
    });
    expect(write.nodes.subtotal.status).toBe('clean');
    expect(write.activeEdges).toEqual([]);

    expect(push.activeEdges).toEqual([
      'quantidade->subtotal',
      'subtotal->total',
      'total->registro',
      'subtotal->frete',
    ]);
    expect(push.nodes.quantidade.status).toBe('clean');
    expect(push.nodes.parcela.status).toBe('unread');
    for (const id of ['subtotal', 'frete', 'total', 'registro'] as const) {
      expect(push.nodes[id].status).toBe('dirty');
      expect(push.nodes[id].recomputes).toBe(0);
    }

    expect(check.nodes.registro.status).toBe('checking');
    expect(check.activeEdges).toEqual([
      'preco->subtotal',
      'quantidade->subtotal',
      'subtotal->frete',
      'subtotal->total',
      'frete->total',
      'total->registro',
    ]);

    expect(subtotal.nodes.subtotal.status).toBe('recomputed');
    expect(subtotal.nodes.total.status).toBe('dirty');
    expect(subtotal.activeEdges).toEqual(['preco->subtotal', 'quantidade->subtotal']);
  });

  it('should stop at subtotal and skip the effect when the recomputed value is equal', () => {
    const steps = run('cutoff');

    expect(summarize(steps).slice(1)).toEqual([
      ['write', 'set()', 'preco.set(100)'],
      ['push', 'push', 'preco avisa os consumidores'],
      ['write', 'set()', 'quantidade.set(1)'],
      ['push-stopped', 'push', 'Os consumidores já estavam sujos'],
      ['check', 'pull', 'O effect pergunta: total mudou?'],
      ['recompute-equal', 'subtotal =', 'subtotal recalcula e continua 100'],
      ['reuse', 'frete ✓', 'frete reaproveita Padrão'],
      ['reuse', 'total ✓', 'total reaproveita 120'],
      ['effect-skipped', 'effect ✓', 'O effect não precisa rodar'],
    ]);

    expect(steps[7].nodes.frete.status).toBe('reused');
    expect(steps[7].activeEdges).toEqual(['subtotal->frete']);

    const { nodes } = steps[steps.length - 1];
    expect(nodes.subtotal).toEqual({ value: '100', version: 1, recomputes: 1, status: 'clean' });
    expect(nodes.frete).toEqual({ value: 'Padrão', version: 1, recomputes: 0, status: 'clean' });
    expect(nodes.total).toEqual({ value: '120', version: 1, recomputes: 0, status: 'clean' });
    expect(nodes.registro).toEqual({ value: '120', version: 1, recomputes: 0, status: 'reused' });
  });

  it('should ignore a write with the same value', () => {
    const steps = run('same-value');

    expect(summarize(steps).slice(1)).toEqual([
      ['write-ignored', 'set()', 'quantidade.set(2) não muda nada'],
    ]);
    expect(steps[1].nodes).toEqual(steps[0].nodes);
  });

  it('should keep the linkedSignal override until its source changes', () => {
    expect(summarize(run('override')).slice(1)).toEqual([
      ['write', 'set()', "frete.set('Expresso')"],
      ['push', 'push', 'frete avisa os consumidores'],
      ['check', 'pull', 'O effect pergunta: total mudou?'],
      ['recompute', 'total', 'total recalcula: 120 → 140'],
      ['effect-run', 'effect', "O effect roda: console.log('Total:', 140)"],
      ['write', 'set()', 'quantidade.set(3)'],
      ['push', 'push', 'quantidade avisa os consumidores'],
      ['check', 'pull', 'O effect pergunta: total mudou?'],
      ['recompute', 'subtotal', 'subtotal recalcula: 100 → 150'],
      ['recompute', 'frete', 'frete recalcula: Expresso → Padrão'],
      ['recompute', 'total', 'total recalcula: 140 → 170'],
      ['effect-run', 'effect', "O effect roda: console.log('Total:', 170)"],
    ]);
  });

  it('should compute parcela on the first read and serve the second from cache', () => {
    const steps = run('lazy');

    expect(summarize(steps).slice(1)).toEqual([
      ['recompute', 'parcela', 'parcela calcula pela primeira vez: 12'],
      ['read-cached', 'parcela()', 'parcela() devolve 12 do cache'],
    ]);
    expect(steps[2].nodes.parcela).toEqual({
      value: '12',
      version: 1,
      recomputes: 1,
      status: 'reused',
    });
  });

  it('should not report a first read as cached nor flush a clean effect twice', () => {
    const firstRead = buildReactivitySteps([{ type: 'read', target: 'parcela' }]);
    expect(firstRead.map((step) => step.kind)).toEqual(['initial', 'recompute']);

    const { actions } = REACTIVITY_SCENARIOS.find(({ id }) => id === 'cutoff')!;
    expect(buildReactivitySteps([...actions, { type: 'flush' }])).toEqual(run('cutoff'));
  });
});
