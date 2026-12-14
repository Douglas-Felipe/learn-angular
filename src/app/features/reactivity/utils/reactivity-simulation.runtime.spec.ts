import { computed, effect, linkedSignal, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  FREE_SHIPPING_MIN,
  INITIAL_PRECO,
  INITIAL_QUANTIDADE,
  REACTIVITY_SCENARIOS,
  SHIPPING_COST,
} from '../data/reactivity-graph.data';
import {
  ReactivityAction,
  ReactivityDerivedId,
  ShippingOption,
} from '../interfaces/reactivity.interface';
import { buildReactivitySteps } from './reactivity-simulation.util';

/**
 * Teste de contrato: monta o MESMO grafo do laboratório com signals reais e compara a ordem em que
 * as funções terminam e os valores lidos com o que `buildReactivitySteps` calcula. Se o Angular
 * mudar a semântica do push-pull, este spec falha antes do conteúdo didático ficar desatualizado.
 */
function runRealAngular(actions: readonly ReactivityAction[]): string[] {
  const executions: string[] = [];
  const track = <T>(id: ReactivityDerivedId, value: T): T => {
    executions.push(`${id}:${value}`);
    return value;
  };

  const preco = signal(INITIAL_PRECO);
  const quantidade = signal(INITIAL_QUANTIDADE);
  const subtotal = computed(() => track('subtotal', preco() * quantidade()));
  const frete = linkedSignal<ShippingOption>(() =>
    track('frete', subtotal() >= FREE_SHIPPING_MIN ? 'Grátis' : 'Padrão'),
  );
  const total = computed(() => track('total', subtotal() + SHIPPING_COST[frete()]));
  const parcela = computed(() => track('parcela', total() / 10));
  TestBed.runInInjectionContext(() => effect(() => void track('registro', total())));

  TestBed.tick();
  executions.length = 0;

  const derived = { subtotal, frete, total, parcela };
  for (const action of actions) {
    if (action.type === 'flush') {
      TestBed.tick();
    } else if (action.type === 'read') {
      if (action.target !== 'registro') {
        derived[action.target]();
      }
    } else if (action.target === 'frete') {
      frete.set(action.value);
    } else {
      ({ preco, quantidade })[action.target].set(action.value);
    }
  }
  return executions;
}

const EXECUTION_KINDS = ['recompute', 'recompute-equal', 'effect-run'];

describe('buildReactivitySteps: contrato com o runtime do Angular', () => {
  for (const { id, actions } of REACTIVITY_SCENARIOS) {
    it(`should run the same functions in the same order as Angular (${id})`, () => {
      const simulated = buildReactivitySteps(actions)
        .filter((step) => EXECUTION_KINDS.includes(step.kind))
        .map((step) => `${step.nodeId}:${step.nodes[step.nodeId!].value}`);

      expect(simulated).toEqual(runRealAngular(actions));
    });
  }
});
