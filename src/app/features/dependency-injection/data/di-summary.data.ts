import { DEPENDENCY_INJECTION_PATHS } from '@routing';
import {
  DiCuriosityNote,
  DiDecoratorComparisonCard,
  DiDecoratorComparisonRow,
  DiLabCta,
  DiModernPatternBlock,
  DiModernPatternsExample,
  DiModifierCombinationRow,
  DiModifierGuideCard,
  DiOverviewPillar,
  DiProviderScopeRow,
  DiProviderTypeCard,
} from '../interfaces/dependency-injection.interface';

export const DI_OVERVIEW_PILLARS: readonly DiOverviewPillar[] = [
  {
    id: 'token',
    badge: '1. Token (O Pedido)',
    title: 'O que você pede com inject()',
    analogy: 'Analogia: o código do item no pedido',
    description:
      'Em vez de instanciar dependências com new LoggerService(), o consumidor pede um Token via inject(LoggerService) ou inject(API_URL) durante o Injection Context.',
    highlight: 'Tokens podem ser classes (serviços) ou InjectionToken<T> para valores e interfaces.',
    accent: 'info',
  },
  {
    id: 'provider',
    badge: '2. Provider (A Receita)',
    title: 'Quem ensina como fabricar',
    analogy: 'Analogia: a ficha técnica na cozinha',
    description:
      'Um Provider associa um Token a uma receita de criação (useClass, useValue, useFactory, useExisting) — ou vem embutido na própria classe com @Service() / providedIn: "root".',
    highlight: 'Sem um Provider registrado em algum Injector visível, a busca falha com NG0201.',
    accent: 'purple',
  },
  {
    id: 'injector',
    badge: '3. Injector (A Busca & Cache)',
    title: 'Quem entrega e reaproveita a instância',
    analogy: 'Analogia: balcão local -> central -> erro',
    description:
      'Cada elemento/componente tem seu ElementInjector (NodeInjector). Se não achar, a busca sobe até o EnvironmentInjector (rotas e root) e cacheia a instância no escopo onde foi encontrada.',
    highlight: 'Onde você declara o provider define quem compartilha a mesma instância em memória.',
    accent: 'success',
  },
];

export const DI_DECORATOR_CARDS: readonly DiDecoratorComparisonCard[] = [
  {
    id: 'service',
    badge: 'Angular v22 • Recomendado',
    title: '@Service()',
    subtitle: 'Semântica explícita e auto-provided por padrão',
    ivyInstruction: "ɵɵdefineService({ token, factory }) → ɵprov.providedIn = 'root'",
    defaultBehavior: 'Sem argumentos, já fica disponível no root (providedIn: "root") e é tree-shakable.',
    fileName: 'logger.service.ts',
    codeSnippet: `@Service()
export class LoggerService {
  log(msg: string) { /* ... */ }
}

@Service({ autoProvided: false })
export class ScopedDraftService { }

@Service({ factory: () => new LoggerService() })
export class CustomLoggerService { }`,
    bullets: [
      'Sem parâmetros, @Service() já registra o serviço automaticamente no Root EnvironmentInjector.',
      'Use @Service({ autoProvided: false }) quando quiser restringir o serviço ao array providers de um componente ou rota.',
      'Suporta { factory: () => ... } direto no decorator, eliminando boilerplate em fábricas simples.',
      'Nome claro: diferencia serviços de dados/lógica de @Injectable() genéricos ou legados.',
      'Proíbe injeção por parâmetros do constructor (erro de compilação SERVICE_CONSTRUCTOR_DI): dependências só via inject().',
    ],
    whenToUse: 'Use @Service() como padrão em novos serviços no Angular v22+.',
    accent: 'success',
  },
  {
    id: 'injectable',
    badge: 'Clássico • Compatível',
    title: '@Injectable()',
    subtitle: 'Decorator tradicional desde as primeiras versões',
    ivyInstruction: 'ɵɵdefineInjectable({ token, providedIn: ... | null, factory })',
    defaultBehavior: 'Sem argumentos, providedIn fica null — NÃO é provido automaticamente!',
    fileName: 'auth.service.ts',
    codeSnippet: `@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
}

@Injectable() // Exige providers: [LegacyCacheService]
export class LegacyCacheService { }

@Injectable({ providedIn: 'platform' })
export class SharedPlatformBus { }`,
    bullets: [
      'Chamar @Injectable() vazio NÃO provê no root: exige listar a classe em providers[] ou passar { providedIn: "root" }.',
      'Ainda é necessário para providedIn: "platform" (singleton compartilhado entre múltiplos apps Angular na mesma página).',
      'Também aceita aliases inline como @Injectable({ providedIn: "root", useClass / useFactory }).',
      'Options como providedIn: NgModule ou "any" estão marcadas como deprecated no Angular moderno.',
    ],
    whenToUse: 'Mantenha quando precisar de providedIn: "platform" ou em bases anteriores ao v22.',
    accent: 'purple',
  },
];

export const DI_DECORATOR_COMPARISON_ROWS: readonly DiDecoratorComparisonRow[] = [
  {
    id: 'default',
    criterion: 'Sem argumentos (@Decorator())',
    serviceV22: 'autoProvided: true -> disponível no root automaticamente',
    injectableClassic: 'providedIn: null -> lança NG0201 se faltar em providers[]',
  },
  {
    id: 'ivy',
    criterion: 'AOT (ɵfac / ɵprov) vs Runtime',
    serviceV22:
      'AOT gera ɵfac (sem deps) e ɵprov via ɵɵdefineService(...), que só emite autoProvided quando false; em runtime a instância nasce lazy no 1º inject()',
    injectableClassic:
      'AOT gera ɵfac e ɵprov via ɵɵdefineInjectable(...); em runtime a instância nasce lazy no 1º inject()',
  },
  {
    id: 'tree-shaking',
    criterion: 'Tree Shaking no bundle',
    serviceV22: 'Sim (autoProvided: true fica atrelado à própria classe)',
    injectableClassic: 'Sim quando usa providedIn: "root" ou "platform"',
  },
  {
    id: 'scoped',
    criterion: 'Escopo local em Component/Route',
    serviceV22: '@Service({ autoProvided: false }) + providers: [...]',
    injectableClassic: '@Injectable() + providers: [...]',
  },
  {
    id: 'platform',
    criterion: 'Escopo multi-app (platform)',
    serviceV22: 'Não possui opção platform dedicada',
    injectableClassic: '@Injectable({ providedIn: "platform" })',
  },
];

export const DI_MODERN_PATTERNS_EXAMPLE: DiModernPatternsExample = {
  fileName: 'checkout.component.ts',
  badge: 'Angular Moderno • inject()',
  classHeader: `export const API_URL = new InjectionToken<string>('API_URL');

@Component({ selector: 'app-checkout' })
export class CheckoutComponent {
  private readonly injector = inject(Injector);`,
  breakpointLabel: 'Injection Context',
  caption:
    'No Angular moderno, inject() substitui a injeção por parâmetros do constructor: preserva inferência de tipo, funciona em funções utilitárias reutilizáveis e suporta injectAsync() (v22).',
};

export const DI_MODERN_PATTERN_BLOCKS: readonly DiModernPatternBlock[] = [
  {
    id: 'inject',
    signature: 'private readonly cart = inject(CartService);',
    descriptionComment: '// 1. Padrão moderno em inicializador de campo (sem constructor)',
    exampleLine: 'readonly total = computed(() => this.cart.total());',
    omitBraces: true,
    accent: 'success',
    debugLine: 'Executa no Injection Context do componente e infere CartService automaticamente',
  },
  {
    id: 'token',
    signature: 'private readonly apiUrl = inject(API_URL);',
    descriptionComment: '// 2. InjectionToken<string> declarado no escopo de módulo (acima da classe)',
    exampleLine: "readonly endpoint = computed(() => `${this.apiUrl}/orders`);",
    omitBraces: true,
    accent: 'info',
    debugLine: 'Exige provider explícito ({ provide: API_URL, useValue }) — exceto se o token declarar { factory } (providedIn: "root" por padrão)',
  },
  {
    id: 'modifiers',
    signature: 'private readonly parentPanel = inject(PanelService, { optional: true, skipSelf: true });',
    descriptionComment: '// 3. InjectOptions direto no segundo argumento (substitui @Optional/@SkipSelf)',
    exampleLine: 'if (this.parentPanel) { this.parentPanel.registerChild(); }',
    omitBraces: true,
    accent: 'purple',
    debugLine: 'skipSelf pula o próprio ElementInjector; optional retorna null em vez de NG0201',
  },
  {
    id: 'injectAsync',
    signature:
      "private readonly loadAnalytics = injectAsync(() => import('./analytics.service').then((m) => m.AnalyticsService));",
    descriptionComment:
      '// 4. Lazy loading de serviços (v22+); com export default basta () => import("./analytics.service")',
    exampleLine: 'async trackCheckout() { (await this.loadAnalytics()).track("checkout"); }',
    omitBraces: true,
    accent: 'warning',
    debugLine: 'Retorna () => Promise<T>: o chunk só baixa no 1º await (ou antes, com { prefetch: onIdle }); o serviço precisa ser auto-provided',
  },
  {
    id: 'runInContext',
    signature: 'onResetLate(): void',
    descriptionComment: '// 5. Em callbacks assíncronos/eventos, reabra o contexto com runInInjectionContext',
    exampleLine: '  runInInjectionContext(this.injector, () => inject(AuditService).recordReset());',
    closingBrace: '}',
    accent: 'info',
    debugLine: 'Chamar inject() direto no onClick sem runInInjectionContext dispara NG0203',
  },
];

export const DI_PROVIDER_TYPE_CARDS: readonly DiProviderTypeCard[] = [
  {
    id: 'useClass',
    badge: 'useClass',
    title: 'Trocar a implementação',
    snippet: `{
  provide: LoggerService,
  useClass: JsonLoggerService,
}`,
    description:
      'Quando alguém pedir LoggerService, o Injector instancia JsonLoggerService. Muito usado para polimorfismo e mocks tipados em testes.',
    useCase: 'Substituir um serviço padrão por outro adaptado ao módulo/rota.',
    accent: 'info',
  },
  {
    id: 'useValue',
    badge: 'useValue',
    title: 'Entregar valor pronto',
    snippet: `{
  provide: API_URL,
  useValue: 'https://api.angular.dev',
}`,
    description:
      'Associa diretamente um objeto, string, função ou constante a um InjectionToken sem que o Angular instancie nenhuma classe.',
    useCase: 'URLs de ambiente, feature flags e configurações estáticas.',
    accent: 'success',
  },
  {
    id: 'useFactory',
    badge: 'useFactory',
    title: 'Construir dinamicamente',
    snippet: `{
  provide: StorageService,
  useFactory: () =>
    isBrowser
      ? new LocalStorage()
      : new MemoryStorage(),
}`,
    description:
      'Executa uma função fábrica em runtime no momento da resolução. Dentro da factory, você pode inclusive chamar inject() para ler outras dependências.',
    useCase: 'Decidir a instância conforme plataforma (SSR vs Browser) ou flags em runtime.',
    accent: 'purple',
  },
  {
    id: 'useExisting',
    badge: 'useExisting',
    title: 'Criar apelido (alias)',
    snippet: `{
  provide: MinimalLogger,
  useExisting: FullLoggerService,
}`,
    description:
      'Não cria segunda instância: aponta o token MinimalLogger para a MESMA instância já gerenciada de FullLoggerService (ao contrário de useClass).',
    useCase: 'Expor interface enxuta/restrita reaproveitando o mesmo singleton.',
    accent: 'warning',
  },
];

export const DI_PROVIDER_SCOPE_ROWS: readonly DiProviderScopeRow[] = [
  {
    id: 'root',
    where: '@Service() ou @Injectable({ providedIn: "root" })',
    injector: 'Root EnvironmentInjector',
    lifetime: 'Singleton enquanto o app estiver vivo',
    treeShakable: 'Sim',
    recommendation: 'Padrão para 90% dos serviços de domínio, HTTP e estado global.',
  },
  {
    id: 'app-config',
    where: 'ApplicationConfig.providers (app.config.ts)',
    injector: 'Root EnvironmentInjector',
    lifetime: 'Singleton global do app',
    treeShakable: 'Não (entra no bootstrap)',
    recommendation: 'Para provideRouter, provideHttpClient, InjectionTokens globais e libs.',
  },
  {
    id: 'route',
    where: 'Route.providers (ex.: rotas lazy)',
    injector: 'EnvironmentInjector da Rota',
    lifetime: 'Criado na 1ª ativação da rota; por padrão NÃO é destruído ao sair dela (opt-in: withAutoCleanupInjectors(), v22.2)',
    treeShakable: 'Carrega junto do chunk da rota',
    recommendation: 'Excelente para estado isolado de um módulo/fluxo sem poluir o root.',
  },
  {
    id: 'component-providers',
    where: '@Component({ providers: [...] })',
    injector: 'ElementInjector do Componente',
    lifetime: '1 instância por instância do componente (destruída com ele)',
    treeShakable: 'Vinculado ao componente',
    recommendation: 'Estado efêmero por card/formulário; visível ao próprio componente, filhos e <ng-content>.',
  },
  {
    id: 'component-view-providers',
    where: '@Component({ viewProviders: [...] })',
    injector: 'ElementInjector (apenas view interna)',
    lifetime: 'Igual a providers, mas oculto para conteúdo projetado',
    treeShakable: 'Vinculado ao componente',
    recommendation: 'Casos avançados em bibliotecas de UI para esconder serviços de <ng-content>.',
  },
];

export const DI_MODIFIER_GUIDE_CARDS: readonly DiModifierGuideCard[] = [
  {
    id: 'optional',
    badge: 'optional: true',
    legacyDecorator: '@Optional()',
    title: 'Dependência opcional (retorna null)',
    snippet: 'const analytics = inject(AnalyticsService, { optional: true });',
    howItWorks:
      'Não altera o caminho nem os limites da busca na árvore: o Angular percorre a hierarquia normalmente, mas devolve null (tipo T | null) em vez de lançar NG0201 caso o token não exista.',
    treeEffect: 'Substitui a exceção NG0201 por null ao atingir o fim permitido da busca.',
    useCase: 'Recursos opcionais, telemetria, integrações progressivas ou ausência segura de um pai.',
    accent: 'info',
  },
  {
    id: 'self',
    badge: 'self: true',
    legacyDecorator: '@Self()',
    title: 'Somente no ElementInjector atual',
    snippet: 'const validator = inject(ControlValidator, { self: true });',
    howItWorks:
      'Restringe a resolução exclusivamente ao ElementInjector (NodeInjector) do elemento/componente atual. Se o provider não estiver declarado ali mesmo, não sobe para o pai nem para o Root EnvironmentInjector.',
    treeEffect: 'Cria uma barreira logo após o nó solicitante (ChildComponent).',
    useCase: 'Garantir que uma diretiva ou componente use apenas uma instância própria/local.',
    accent: 'purple',
  },
  {
    id: 'skipSelf',
    badge: 'skipSelf: true',
    legacyDecorator: '@SkipSelf()',
    title: 'Pula o próprio elemento e sobe',
    snippet: 'const parentMenu = inject(MenuStateService, { skipSelf: true });',
    howItWorks:
      'Ignora o ElementInjector atual (mesmo que ele tenha o provider declarado) e inicia a busca diretamente no injector pai, seguindo normalmente até AppRoot e Root EnvironmentInjector.',
    treeEffect: 'Marca o nó atual como pulado e começa a inspeção em ParentComponent.',
    useCase: 'Evitar shadowing local ao criar hierarquias aninhadas (ex.: menu filho acessando menu pai).',
    accent: 'warning',
  },
  {
    id: 'host',
    badge: 'host: true',
    legacyDecorator: '@Host()',
    title: 'Para no componente host (só vê viewProviders)',
    snippet: 'const tabs = inject(TabsStateService, { host: true });',
    howItWorks:
      'Interrompe a subida ao alcançar o ElementInjector do componente hospedeiro (host) do template atual — enxergando apenas os viewProviders (e a própria classe do host), ignorando providers comuns do host e nunca subindo para avós nem Root EnvironmentInjector.',
    treeEffect: 'Cria uma barreira após ParentComponent e exige viewProviders nele.',
    useCase:
      'Diretivas ou componentes filhos declarados no template do host (em <ng-content>, o host é o componente externo que declarou a tag).',
    accent: 'success',
  },
];

export const DI_MODIFIER_COMBINATIONS: readonly DiModifierCombinationRow[] = [
  {
    id: 'self-optional',
    combination: '{ self: true, optional: true }',
    behavior:
      'Verifica apenas o ElementInjector atual; se não houver provider local, retorna null sem lançar NG0201.',
  },
  {
    id: 'skip-self-optional',
    combination: '{ skipSelf: true, optional: true }',
    behavior:
      'Ignora o ElementInjector local e busca nos ancestrais até o Root; se nenhum tiver, retorna null.',
  },
  {
    id: 'skip-self-host',
    combination: '{ skipSelf: true, host: true }',
    behavior:
      'Pula o elemento atual (ex.: diretiva no filho) e para no componente host, sem vazar para o Root.',
  },
  {
    id: 'self-skip-self',
    combination: '{ self: true, skipSelf: true }',
    behavior:
      'Armadilha de conflito: skipSelf pula o nó atual e self proíbe subir — sempre falha com NG0201 (ou retorna null se optional: true).',
  },
];

export const DI_COMPONENT_DIRECTIVE_CURIOSITY: DiCuriosityNote = {
  badge: 'Curiosidade • Não recomendado como padrão',
  title: 'Você também pode injetar Componentes e Diretivas pelo DI!',
  explanation:
    'Como todo Componente e Diretiva é registrado no ElementInjector (NodeInjector) do seu elemento host no DOM, um filho ou diretiva irmã consegue fazer inject(ParentAccordionComponent) ou inject(HighlightDirective, { optional: true }) — inclusive expondo um contrato abstrato via providers: [{ provide: AbstractToken, useExisting: forwardRef(() => ParentAccordionComponent) }] no @Component/@Directive.',
  snippet: `// Funciona via NodeInjector, mas cria acoplamento forte com o template:
export class TabItemComponent {
  private readonly tabs = inject(TabsContainerComponent, { optional: true });
}`,
  whyNotRecommended: [
    'Acoplamento estrutural oculto: o componente filho passa a quebrar se for movido ou renderizado fora daquele pai específico.',
    'Testes unitários ficam mais pesados, exigindo um componente host simulado em vez de inputs simples.',
    'Ciclos de referência: se o pai também tentar consultar ou depender do filho, a manutenção e a ordem de inicialização ficam frágeis.',
  ],
  preferInstead:
    'Prefira input(), output() e model() para comunicação explícita entre pai e filho, ou extraia o estado compartilhado para um serviço local (@Service({ autoProvided: false })) declarado no providers do pai.',
};

export const DI_SUMMARY_TO_LAB_CTA: DiLabCta = {
  badge: 'Laboratório Interativo • Lado a Lado',
  title: 'Testar Árvore de DI & Modificadores ao vivo',
  description:
    'Alterne @Service() com autoProvided: true ou false, ligue ou desligue providers no Filho, Pai, AppRoot e Root, ative self, skipSelf, host e optional e veja na hora o caminho na árvore de injetores até a instância, null ou NG0201.',
  route: DEPENDENCY_INJECTION_PATHS.diTree,
  buttonLabel: 'Abrir Árvore de DI Interativa →',
};
