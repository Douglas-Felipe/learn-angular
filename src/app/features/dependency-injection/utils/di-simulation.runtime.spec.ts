import { Component, InjectOptions, Provider, ProviderToken, Service, inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  DiModifierFlags,
  DiParentProviderKind,
  DiResolutionOutcome,
  DiSimulationConfig,
  ServiceDecoratorKind,
} from '../interfaces/dependency-injection.interface';
import { buildDiLookupSteps } from './di-simulation.util';

/**
 * Teste de contrato: monta a MESMA árvore do laboratório (AppRoot > Parent > Child)
 * com componentes reais e compara o resultado do DI do Angular com o desfecho
 * calculado por `buildDiLookupSteps` para todas as combinações possíveis.
 * Se uma versão futura do Angular mudar a semântica de self/skipSelf/host/optional
 * ou de viewProviders, este spec falha antes do conteúdo didático ficar desatualizado.
 */

interface TaggedLogger {
  readonly tag: string;
}

@Service()
class AutoProvidedLogger implements TaggedLogger {
  readonly tag = 'root';
}

@Service({ autoProvided: false })
class ManualLogger implements TaggedLogger {
  readonly tag = 'root';
}

type RuntimeProbe =
  | { readonly kind: 'resolved'; readonly tag: string }
  | { readonly kind: 'null' }
  | { readonly kind: 'error'; readonly code: unknown };

let requestedToken: ProviderToken<TaggedLogger> = AutoProvidedLogger;
let requestedOptions: InjectOptions = {};
let probe: RuntimeProbe | null = null;

function captureInjection(): void {
  try {
    const value = inject(requestedToken, requestedOptions);
    probe = value === null ? { kind: 'null' } : { kind: 'resolved', tag: value.tag };
  } catch (error) {
    probe = { kind: 'error', code: (error as { code?: unknown }).code };
  }
}

@Component({ selector: 'di-contract-child', template: '' })
class ContractChild {
  constructor() {
    captureInjection();
  }
}

@Component({ selector: 'di-contract-parent', imports: [ContractChild], template: '<di-contract-child />' })
class ContractParent {}

@Component({ selector: 'di-contract-app-root', imports: [ContractParent], template: '<di-contract-parent />' })
class ContractAppRoot {}

const tagged = (token: ProviderToken<TaggedLogger>, tag: string): Provider[] => [
  { provide: token, useValue: { tag } satisfies TaggedLogger },
];

function runRealAngular(config: DiSimulationConfig): RuntimeProbe {
  const token: ProviderToken<TaggedLogger> =
    config.decorator === 'service-auto' ? AutoProvidedLogger : ManualLogger;
  const { providers, modifiers } = config;

  requestedToken = token;
  requestedOptions = { ...modifiers };
  probe = null;

  TestBed.resetTestingModule();
  TestBed.configureTestingModule({
    providers: providers.rootAppConfig ? tagged(token, 'root') : [],
  });
  TestBed.overrideComponent(ContractChild, {
    set: { providers: providers.child ? tagged(token, 'child') : [] },
  });
  TestBed.overrideComponent(ContractParent, {
    set: {
      providers: providers.parent === 'providers' ? tagged(token, 'parent') : [],
      viewProviders: providers.parent === 'viewProviders' ? tagged(token, 'parent') : [],
    },
  });
  TestBed.overrideComponent(ContractAppRoot, {
    set: { providers: providers.appRoot ? tagged(token, 'app-root') : [] },
  });

  TestBed.createComponent(ContractAppRoot);

  if (probe === null) {
    throw new Error('ContractChild não foi instanciado');
  }
  return probe;
}

const RESOLVED_TAG: Readonly<Record<Extract<DiResolutionOutcome, { kind: 'resolved' }>['resolvedAt'], string>> = {
  child: 'child',
  parent: 'parent',
  'app-root': 'app-root',
  'root-env': 'root',
};

function toExpectedProbe(outcome: DiResolutionOutcome): RuntimeProbe {
  switch (outcome.kind) {
    case 'resolved':
      return { kind: 'resolved', tag: RESOLVED_TAG[outcome.resolvedAt] };
    case 'optional-null':
      return { kind: 'null' };
    case 'provider-not-found':
      // RuntimeError guarda o código como número negativo (-201 => NG0201).
      return { kind: 'error', code: -201 };
  }
}

function buildAllConfigs(): DiSimulationConfig[] {
  const decorators: ServiceDecoratorKind[] = ['service-auto', 'service-manual'];
  const parentKinds: DiParentProviderKind[] = ['none', 'providers', 'viewProviders'];
  const bools = [false, true];
  const configs: DiSimulationConfig[] = [];

  for (const decorator of decorators)
    for (const child of bools)
      for (const parent of parentKinds)
        for (const appRoot of bools)
          for (const rootAppConfig of bools)
            for (const self of bools)
              for (const skipSelf of bools)
                for (const host of bools)
                  for (const optional of bools) {
                    const modifiers: DiModifierFlags = { self, skipSelf, host, optional };
                    configs.push({
                      decorator,
                      providers: { child, parent, appRoot, rootAppConfig },
                      modifiers,
                    });
                  }

  return configs;
}

describe('di-simulation.util × runtime real do Angular (contrato)', () => {
  const configs = buildAllConfigs();

  it('cobre todas as 768 combinações do laboratório', () => {
    expect(configs).toHaveLength(768);
  });

  it.each(configs.map((config) => [JSON.stringify(config), config] as const))(
    'simulação coincide com o DI real para %s',
    (_label, config) => {
      const steps = buildDiLookupSteps(config);
      const outcome = steps[steps.length - 1].outcome;

      expect(outcome).not.toBeNull();
      expect(runRealAngular(config)).toEqual(toExpectedProbe(outcome as DiResolutionOutcome));
    }
  );
});
