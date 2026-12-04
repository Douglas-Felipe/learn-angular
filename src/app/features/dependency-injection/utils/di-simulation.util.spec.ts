import { DI_DEFAULT_CONFIG, DI_STEP_COPY } from '../data/di-tree.data';
import { DiSimulationConfig } from '../interfaces/dependency-injection.interface';
import {
  buildDiDebuggerBlocks,
  buildDiLookupSteps,
  cycleParentProviderKind,
  formatInjectCall,
  isAutoProvidedDecorator,
  isRootProvided,
  isSameDiConfig,
} from './di-simulation.util';

const withConfig = (
  overrides: Partial<{
    decorator: DiSimulationConfig['decorator'];
    providers: Partial<DiSimulationConfig['providers']>;
    modifiers: Partial<DiSimulationConfig['modifiers']>;
  }>
): DiSimulationConfig => ({
  decorator: overrides.decorator ?? DI_DEFAULT_CONFIG.decorator,
  providers: { ...DI_DEFAULT_CONFIG.providers, ...overrides.providers },
  modifiers: { ...DI_DEFAULT_CONFIG.modifiers, ...overrides.modifiers },
});

describe('di-simulation.util', () => {
  describe('cycleParentProviderKind, isAutoProvidedDecorator, isRootProvided & isSameDiConfig', () => {
    it('cycles parent provider kind through none -> providers -> viewProviders -> none', () => {
      expect(cycleParentProviderKind('none')).toBe('providers');
      expect(cycleParentProviderKind('providers')).toBe('viewProviders');
      expect(cycleParentProviderKind('viewProviders')).toBe('none');
    });

    it('returns true only for service-auto decorator', () => {
      expect(isAutoProvidedDecorator('service-auto')).toBe(true);
      expect(isAutoProvidedDecorator('service-manual')).toBe(false);
    });

    it('treats root as provided when decorator is auto OR rootAppConfig is enabled', () => {
      expect(isRootProvided(withConfig({ decorator: 'service-auto' }))).toBe(true);
      expect(isRootProvided(withConfig({ decorator: 'service-manual' }))).toBe(false);
      expect(
        isRootProvided(
          withConfig({
            decorator: 'service-manual',
            providers: { rootAppConfig: true },
          })
        )
      ).toBe(true);
    });

    it('compares all 9 config properties in isSameDiConfig', () => {
      expect(isSameDiConfig(DI_DEFAULT_CONFIG, withConfig({}))).toBe(true);
      expect(isSameDiConfig(DI_DEFAULT_CONFIG, withConfig({ decorator: 'service-manual' }))).toBe(
        false
      );
      expect(isSameDiConfig(DI_DEFAULT_CONFIG, withConfig({ providers: { child: true } }))).toBe(
        false
      );
      expect(
        isSameDiConfig(DI_DEFAULT_CONFIG, withConfig({ providers: { parent: 'providers' } }))
      ).toBe(false);
      expect(
        isSameDiConfig(DI_DEFAULT_CONFIG, withConfig({ providers: { parent: 'viewProviders' } }))
      ).toBe(false);
      expect(isSameDiConfig(DI_DEFAULT_CONFIG, withConfig({ providers: { appRoot: true } }))).toBe(
        false
      );
      expect(
        isSameDiConfig(DI_DEFAULT_CONFIG, withConfig({ providers: { rootAppConfig: true } }))
      ).toBe(false);
      expect(isSameDiConfig(DI_DEFAULT_CONFIG, withConfig({ modifiers: { self: true } }))).toBe(
        false
      );
      expect(isSameDiConfig(DI_DEFAULT_CONFIG, withConfig({ modifiers: { skipSelf: true } }))).toBe(
        false
      );
      expect(isSameDiConfig(DI_DEFAULT_CONFIG, withConfig({ modifiers: { host: true } }))).toBe(
        false
      );
      expect(isSameDiConfig(DI_DEFAULT_CONFIG, withConfig({ modifiers: { optional: true } }))).toBe(
        false
      );
    });
  });

  describe('formatInjectCall', () => {
    it('omits options object when no modifiers are enabled', () => {
      expect(formatInjectCall(DI_DEFAULT_CONFIG.modifiers)).toBe('inject(LoggerService)');
    });

    it('formats active modifiers in deterministic order', () => {
      expect(
        formatInjectCall({
          self: true,
          skipSelf: false,
          host: true,
          optional: true,
        })
      ).toBe('inject(LoggerService, { self: true, host: true, optional: true })');
    });
  });

  describe('buildDiLookupSteps', () => {
    it('starts at stepNumber 0 and resolves at Root EnvironmentInjector by default with @Service()', () => {
      const steps = buildDiLookupSteps(DI_DEFAULT_CONFIG);
      const last = steps.at(-1)!;

      expect(steps).toHaveLength(5);
      expect(steps.map((s) => s.stepNumber)).toEqual([0, 1, 2, 3, 4]);
      expect(steps[0].shortLabel).toBe('0. Child');
      expect(steps[0].title).toBe('0. Verifica ElementInjector de ChildComponent');
      expect(steps[0].explanation).toContain('NodeInjector/ElementInjector');
      expect(steps[0].debugLine).toBe('inject(LoggerService) -> consultando ChildComponent');
      expect(steps[0].nodeStates.child).toBe('checking');
      expect(steps[0].barrierAfterNode).toBeNull();
      expect(steps[0].barrierLabel).toBeNull();
      expect(steps[0].outcome).toBeNull();

      expect(steps[1].shortLabel).toBe('Parent');
      expect(steps[1].title).toBe('1. Verifica ParentComponent');
      expect(steps[1].explanation).toBe(
        'Não encontrou abaixo; o Injector sobe do ElementInjector de ChildComponent para ParentComponent.'
      );
      expect(steps[1].explanation).not.toContain('child-to-parent');
      expect(steps[1].debugLine).toBe('Buscando LoggerService em ParentComponent...');
      expect(steps[1].activeNodeId).toBe('parent');

      expect(steps[2].title).toBe('2. Verifica AppRootComponent');
      expect(steps[2].explanation).toContain('ElementInjector de ParentComponent para AppRootComponent');
      expect(steps[3].title).toBe('3. Verifica Root EnvironmentInjector');
      expect(steps[3].explanation).toContain(
        'ElementInjector de AppRootComponent para Root EnvironmentInjector'
      );

      expect(last.shortLabel).toBe('Achou (Root Env)');
      expect(last.debugLine).toBe('HIT em Root EnvironmentInjector -> entrega LoggerService#root');
      expect(last.outcome).toEqual({
        kind: 'resolved',
        resolvedAt: 'root-env',
        instanceTag: 'LoggerService#root',
        title: 'Instância entregue por Root EnvironmentInjector',
        detail:
          'O Injector localizou o provider de LoggerService em Root EnvironmentInjector e entregou LoggerService#root.',
      });
      expect(last.nodeStates).toEqual({
        child: 'missed',
        parent: 'missed',
        'app-root': 'missed',
        'root-env': 'found',
        'null-injector': 'idle',
      });
      expect(last.edgeStates).toEqual({
        'child-to-parent': 'done',
        'parent-to-app-root': 'done',
        'app-root-to-root-env': 'done',
        'root-env-to-null': 'idle',
      });
      expect(last.activeCodeBlockId).toBe('service');
    });

    it('resolves at ChildComponent when child provider is enabled', () => {
      const steps = buildDiLookupSteps(
        withConfig({
          decorator: 'service-manual',
          providers: { child: true },
        })
      );
      const last = steps.at(-1)!;

      expect(steps).toHaveLength(2);
      expect(last.stepNumber).toBe(1);
      expect(last.shortLabel).toBe('Achou (Child)');
      expect(last.debugLine).toBe('HIT em ChildComponent -> entrega LoggerService#filho');
      expect(last.outcome?.kind).toBe('resolved');
      if (last.outcome?.kind === 'resolved') {
        expect(last.outcome.resolvedAt).toBe('child');
        expect(last.outcome.instanceTag).toBe('LoggerService#filho');
      }
      expect(last.nodeStates.child).toBe('found');
      expect(last.nodeStates.parent).toBe('idle');
      expect(last.activeCodeBlockId).toBe('providers');
    });

    it('skips ChildComponent and resolves ParentComponent providers with skipSelf-specific explanation', () => {
      const steps = buildDiLookupSteps(
        withConfig({
          decorator: 'service-manual',
          providers: { child: true, parent: 'providers' },
          modifiers: { skipSelf: true },
        })
      );
      const last = steps.at(-1)!;

      expect(steps[0].stepNumber).toBe(0);
      expect(steps[0].shortLabel).toBe('0. Pula Child');
      expect(steps[0].title).toBe('0. skipSelf: true pula ChildComponent');
      expect(steps[0].explanation).toContain('ignora o ElementInjector');
      expect(steps[0].debugLine).toBe('skipSelf: true -> ignorando ElementInjector de ChildComponent');
      expect(steps[0].nodeStates.child).toBe('skipped');

      expect(steps[1].title).toBe('1. Verifica ParentComponent');
      expect(steps[1].explanation).toBe(DI_STEP_COPY.skipSelfClimbParentExplanation);
      expect(steps[1].explanation).not.toContain('Não encontrou abaixo');

      expect(last.debugLine).toBe('HIT em ParentComponent (providers) -> entrega LoggerService#pai');
      expect(last.outcome).toEqual({
        kind: 'resolved',
        resolvedAt: 'parent',
        instanceTag: 'LoggerService#pai',
        title: 'Instância entregue por ParentComponent',
        detail:
          'O Injector localizou o provider de LoggerService em ParentComponent (providers) e entregou LoggerService#pai.',
      });
      expect(last.nodeStates.child).toBe('skipped');
      expect(last.nodeStates.parent).toBe('found');
      expect(last.edgeStates['child-to-parent']).toBe('done');
    });

    it('resolves AppRootComponent when provided at appRoot', () => {
      const steps = buildDiLookupSteps(
        withConfig({
          decorator: 'service-manual',
          providers: { appRoot: true },
        })
      );
      const last = steps.at(-1)!;

      expect(last.shortLabel).toBe('Achou (AppRoot)');
      expect(last.outcome?.kind).toBe('resolved');
      if (last.outcome?.kind === 'resolved') {
        expect(last.outcome.resolvedAt).toBe('app-root');
        expect(last.outcome.instanceTag).toBe('LoggerService#app-root');
      }
      expect(last.nodeStates['app-root']).toBe('found');
      expect(last.nodeStates['root-env']).toBe('idle');
    });

    it('stops at ChildComponent with NG0201 when self is true and child has no provider', () => {
      const steps = buildDiLookupSteps(
        withConfig({
          decorator: 'service-auto',
          modifiers: { self: true },
        })
      );
      const last = steps.at(-1)!;

      expect(last.shortLabel).toBe('Barreira self');
      expect(last.debugLine).toBe('throw NG0201 (self: true bloqueou subida após ChildComponent)');
      expect(last.barrierAfterNode).toBe('child');
      expect(last.barrierLabel).toBe('Barreira: self: true');
      expect(last.nodeStates.child).toBe('blocked');
      expect(last.edgeStates['child-to-parent']).toBe('blocked');
      expect(last.outcome).toEqual({
        kind: 'provider-not-found',
        code: 'NG0201',
        stoppedAt: 'child',
        reason: 'self-boundary',
        title: 'NG0201: No provider found for `LoggerService`.',
        detail:
          'Parou em ChildComponent porque self: true impediu subir para o ElementInjector do ParentComponent.',
      });
    });

    it('returns null safely when self + optional are active and child has no provider', () => {
      const steps = buildDiLookupSteps(
        withConfig({
          decorator: 'service-auto',
          modifiers: { self: true, optional: true },
        })
      );
      const last = steps.at(-1)!;

      expect(last.shortLabel).toBe('null (self)');
      expect(last.debugLine).toBe('self: true bloqueou subida -> optional: true retorna null');
      expect(last.barrierAfterNode).toBe('child');
      expect(last.nodeStates.child).toBe('blocked');
      expect(last.outcome).toEqual({
        kind: 'optional-null',
        stoppedAt: 'child',
        reason: 'self-boundary',
        title: 'Resolvido como null (optional: true)',
        detail:
          'Parou em ChildComponent: self: true impediu subir para o ElementInjector do ParentComponent. Como optional: true está ativo, inject() retorna null sem lançar erro.',
      });
    });

    it('handles self + skipSelf conflict both without and with optional', () => {
      const errorSteps = buildDiLookupSteps(
        withConfig({
          providers: { child: true, parent: 'providers' },
          modifiers: { self: true, skipSelf: true },
        })
      );
      const errorLast = errorSteps.at(-1)!;
      expect(errorLast.shortLabel).toBe('Barreira self+skip');
      expect(errorLast.debugLine).toBe('throw NG0201 (self + skipSelf impedem busca local e subida)');
      expect(errorLast.barrierAfterNode).toBe('child');
      expect(errorLast.barrierLabel).toBe('Barreira: self: true + skipSelf: true');
      expect(errorLast.nodeStates.child).toBe('blocked');
      expect(errorLast.edgeStates['child-to-parent']).toBe('blocked');
      expect(errorLast.outcome?.kind).toBe('provider-not-found');
      if (errorLast.outcome?.kind === 'provider-not-found') {
        expect(errorLast.outcome.reason).toBe('self-skip-conflict');
      }

      const optionalSteps = buildDiLookupSteps(
        withConfig({
          modifiers: { self: true, skipSelf: true, optional: true },
        })
      );
      const optLast = optionalSteps.at(-1)!;
      expect(optLast.shortLabel).toBe('null (self+skip)');
      expect(optLast.outcome?.kind).toBe('optional-null');
      expect(optLast.debugLine).toBe('self + skipSelf sem retorno -> optional: true retorna null');
    });

    it('stops at ParentComponent host boundary when host is true and parent has no provider', () => {
      const errorSteps = buildDiLookupSteps(
        withConfig({
          decorator: 'service-manual',
          providers: { appRoot: true },
          modifiers: { host: true },
        })
      );
      const errorLast = errorSteps.at(-1)!;

      expect(errorLast.shortLabel).toBe('Barreira host');
      expect(errorLast.debugLine).toBe('throw NG0201 (host: true parou no host ParentComponent)');
      expect(errorLast.barrierAfterNode).toBe('parent');
      expect(errorLast.barrierLabel).toBe('Barreira: host: true');
      expect(errorLast.nodeStates.parent).toBe('blocked');
      expect(errorLast.edgeStates['parent-to-app-root']).toBe('blocked');
      expect(errorLast.outcome?.kind).toBe('provider-not-found');
      if (errorLast.outcome?.kind === 'provider-not-found') {
        expect(errorLast.outcome.reason).toBe('host-boundary');
      }

      const optSteps = buildDiLookupSteps(
        withConfig({
          decorator: 'service-manual',
          providers: { appRoot: true },
          modifiers: { host: true, optional: true },
        })
      );
      const optLast = optSteps.at(-1)!;
      expect(optLast.shortLabel).toBe('null (host)');
      expect(optLast.outcome?.kind).toBe('optional-null');
      expect(optLast.debugLine).toBe('host: true parou em ParentComponent -> optional: true retorna null');
    });

    it('blocks ParentComponent.providers when host is true, and resolves ParentComponent.viewProviders', () => {
      const hiddenErrorSteps = buildDiLookupSteps(
        withConfig({
          decorator: 'service-manual',
          providers: { parent: 'providers', appRoot: true },
          modifiers: { host: true },
        })
      );
      const hiddenErrorLast = hiddenErrorSteps.at(-1)!;
      expect(hiddenErrorLast.shortLabel).toBe('Barreira host');
      expect(hiddenErrorLast.barrierAfterNode).toBe('parent');
      expect(hiddenErrorLast.barrierLabel).toBe('Barreira: host exige viewProviders');
      expect(hiddenErrorLast.debugLine).toBe(
        'throw NG0201 (ParentComponent usa providers[], mas host: true só vê viewProviders[])'
      );
      expect(hiddenErrorLast.nodeStates.parent).toBe('blocked');
      expect(hiddenErrorLast.edgeStates['parent-to-app-root']).toBe('blocked');
      expect(hiddenErrorLast.outcome).toEqual({
        kind: 'provider-not-found',
        code: 'NG0201',
        stoppedAt: 'parent',
        reason: 'host-providers-hidden',
        title: 'NG0201: No provider found for `LoggerService`.',
        detail:
          'Parou em ParentComponent porque ParentComponent declarou em providers[], mas host: true enxerga apenas viewProviders[] no componente host.',
      });

      const hiddenOptSteps = buildDiLookupSteps(
        withConfig({
          decorator: 'service-manual',
          providers: { parent: 'providers' },
          modifiers: { host: true, optional: true },
        })
      );
      const hiddenOptLast = hiddenOptSteps.at(-1)!;
      expect(hiddenOptLast.shortLabel).toBe('null (host)');
      expect(hiddenOptLast.debugLine).toBe(
        'host: true ignora providers[] em ParentComponent (só vê viewProviders[]) -> optional: true retorna null'
      );
      expect(hiddenOptLast.outcome?.kind).toBe('optional-null');

      const viewProvidersSteps = buildDiLookupSteps(
        withConfig({
          decorator: 'service-manual',
          providers: { parent: 'viewProviders' },
          modifiers: { host: true },
        })
      );
      const vpLast = viewProvidersSteps.at(-1)!;
      expect(vpLast.shortLabel).toBe('Achou (Parent)');
      expect(vpLast.debugLine).toBe(
        'HIT em ParentComponent (viewProviders) -> entrega LoggerService#pai'
      );
      expect(vpLast.outcome).toEqual({
        kind: 'resolved',
        resolvedAt: 'parent',
        instanceTag: 'LoggerService#pai',
        title: 'Instância entregue por ParentComponent',
        detail:
          'O Injector localizou o provider de LoggerService em ParentComponent (viewProviders) e entregou LoggerService#pai.',
      });
    });

    it('reaches NullInjector with NG0201 or null when no provider exists anywhere', () => {
      const errorSteps = buildDiLookupSteps(
        withConfig({
          decorator: 'service-manual',
        })
      );
      const errorLast = errorSteps.at(-1)!;
      expect(errorLast.shortLabel).toBe('NG0201');
      expect(errorLast.debugLine).toBe('NullInjector: throw NG0201 No provider found for `LoggerService`.');
      expect(errorLast.nodeStates['null-injector']).toBe('error');
      expect(errorLast.edgeStates['root-env-to-null']).toBe('error');
      expect(errorLast.outcome).toEqual({
        kind: 'provider-not-found',
        code: 'NG0201',
        stoppedAt: 'null-injector',
        reason: 'not-provided',
        title: 'NG0201: No provider found for `LoggerService`.',
        detail:
          'Parou em NullInjector porque a busca subiu (Root → PlatformInjector) até o NullInjector sem encontrar nenhum provider.',
      });

      const optionalSteps = buildDiLookupSteps(
        withConfig({
          decorator: 'service-manual',
          modifiers: { optional: true },
        })
      );
      const optLast = optionalSteps.at(-1)!;
      expect(optLast.shortLabel).toBe('null (topo)');
      expect(optLast.debugLine).toBe('NullInjector atingido -> optional: true devolve null');
      expect(optLast.nodeStates['null-injector']).toBe('optional-null');
      expect(optLast.edgeStates['root-env-to-null']).toBe('done');
      expect(optLast.outcome?.kind).toBe('optional-null');
    });
  });

  describe('buildDiDebuggerBlocks', () => {
    it('reflects decorator variants, provider summaries, omitBraces, and NG0201 error styling', () => {
      const manualNoProviders = withConfig({
        decorator: 'service-manual',
      });
      const step0 = buildDiLookupSteps(manualNoProviders)[0];
      const step0Blocks = buildDiDebuggerBlocks(manualNoProviders, step0);

      expect(step0Blocks[0].signature).toBe('@Service({ autoProvided: false })');
      expect(step0Blocks[0].exampleLine).toContain('export class LoggerService');
      expect(step0Blocks[0].omitBraces).toBe(true);
      expect(step0Blocks[0].isActive).toBe(false);
      expect(step0Blocks[0].activeTextClass).toBe('text-ng-success');

      expect(step0Blocks[1].signature).toBe('providers / viewProviders');
      expect(step0Blocks[1].exampleLine).toContain('Nenhum provider ativo');
      expect(step0Blocks[1].omitBraces).toBe(true);
      expect(step0Blocks[1].isActive).toBe(false);
      expect(step0Blocks[1].activeTextClass).toBe('text-ng-info');

      expect(step0Blocks[2].signature).toBe('export class ChildComponent');
      expect(step0Blocks[2].exampleLine).toBe('private readonly logger = inject(LoggerService);');
      expect(step0Blocks[2].omitBraces).toBeUndefined();
      expect(step0Blocks[2].isActive).toBe(true);
      expect(step0Blocks[2].activeClasses).toContain('border-ng-purple');
      expect(step0Blocks[2].activeTextClass).toBe('text-ng-purple');

      const serviceAutoAll = withConfig({
        decorator: 'service-auto',
        providers: { child: true, parent: 'providers', appRoot: true },
        modifiers: { skipSelf: true },
      });
      const okStep = buildDiLookupSteps(serviceAutoAll).at(-1)!;
      const okBlocks = buildDiDebuggerBlocks(serviceAutoAll, okStep);

      expect(okBlocks[0].signature).toBe('@Service()');
      expect(okBlocks[1].exampleLine).toContain(
        'ChildComponent.providers | ParentComponent.providers | AppRootComponent.providers | Root (autoProvided)'
      );
      expect(okBlocks[1].isActive).toBe(true);
      expect(okBlocks[1].activeClasses).toContain('border-ng-info');
      expect(okBlocks[1].activeTextClass).toBe('text-ng-info');
      expect(okBlocks[2].exampleLine).toBe(
        'private readonly logger = inject(LoggerService, { skipSelf: true });'
      );
      expect(okBlocks[2].isActive).toBe(false);

      const parentViewProviders = withConfig({
        decorator: 'service-manual',
        providers: { parent: 'viewProviders' },
      });
      const vpBlocks = buildDiDebuggerBlocks(
        parentViewProviders,
        buildDiLookupSteps(parentViewProviders).at(-1)!
      );
      expect(vpBlocks[1].exampleLine).toContain('ParentComponent.viewProviders');

      const appConfigManual = withConfig({
        decorator: 'service-manual',
        providers: { rootAppConfig: true },
      });
      const rootStep = buildDiLookupSteps(appConfigManual).at(-1)!;
      const rootBlocks = buildDiDebuggerBlocks(appConfigManual, rootStep);
      expect(rootBlocks[0].signature).toBe('@Service({ autoProvided: false })');
      expect(rootBlocks[1].exampleLine).toContain('ApplicationConfig.providers');
      expect(rootBlocks[1].isActive).toBe(true);

      // Service active block (autoProvided resolution)
      const autoRootStep = buildDiLookupSteps(DI_DEFAULT_CONFIG).at(-1)!;
      const autoRootBlocks = buildDiDebuggerBlocks(DI_DEFAULT_CONFIG, autoRootStep);
      expect(autoRootBlocks[0].isActive).toBe(true);
      expect(autoRootBlocks[0].activeClasses).toContain('border-ng-success');
      expect(autoRootBlocks[0].activeTextClass).toBe('text-ng-success');

      // NG0201 error styling on consumer block
      const ng0201Step = buildDiLookupSteps(manualNoProviders).at(-1)!;
      const ng0201Blocks = buildDiDebuggerBlocks(manualNoProviders, ng0201Step);
      expect(ng0201Blocks[2].isActive).toBe(true);
      expect(ng0201Blocks[2].activeClasses).toContain('border-ng-error');
      expect(ng0201Blocks[2].activeTextClass).toBe('text-ng-error');
    });
  });
});
