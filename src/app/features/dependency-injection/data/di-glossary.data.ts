import { DiTermEntry, DiTermId } from '../interfaces/dependency-injection.interface';

export const DI_GLOSSARY: Readonly<Record<DiTermId, DiTermEntry>> = {
  di: {
    id: 'di',
    label: 'Dependency Injection (DI)',
    title: 'Injeção de Dependências (DI)',
    description:
      'Padrão em que classes e funções declaram o que precisam (via inject()) e o Injector entrega a instância certa sem você dar new manualmente.',
  },
  injector: {
    id: 'injector',
    label: 'Injector',
    title: 'Injector (Contêiner de Resolução)',
    description:
      'Objeto em runtime que mantém o registro de providers e instância em cache. Se não encontra o token localmente, sobe na hierarquia até encontrar ou lançar NG0201.',
  },
  provider: {
    id: 'provider',
    label: 'Provider',
    title: 'Provider (Receita de Criação)',
    description:
      'Instrução que ensina ao Injector como criar ou entregar o valor de um Token: useClass, useValue, useFactory ou useExisting (além do atalho direto da classe).',
  },
  injectionToken: {
    id: 'injectionToken',
    label: 'InjectionToken',
    title: 'InjectionToken<T>',
    description:
      'Chave tipada usada quando a dependência não é uma classe (ex.: URL de API, config, interface ou função), já que interfaces somem após compilar TypeScript.',
  },
  injectionContext: {
    id: 'injectionContext',
    label: 'Injection Context',
    title: 'Contexto de Injeção Ativo',
    description:
      'Janela síncrona em que o Injector atual está ativo na pilha (constructor, inicializador de campo ou factory). Chamar inject() em click/setTimeout sem runInInjectionContext dispara NG0203.',
  },
  elementInjector: {
    id: 'elementInjector',
    label: 'ElementInjector',
    title: 'ElementInjector (NodeInjector por elemento)',
    description:
      'Camada da árvore ligada aos elementos do DOM/template (componentes e diretivas). Resolve providers/viewProviders declarados no componente antes de subir para o EnvironmentInjector.',
  },
  environmentInjector: {
    id: 'environmentInjector',
    label: 'EnvironmentInjector',
    title: 'EnvironmentInjector (App & Rotas)',
    description:
      'Camada independente do DOM que guarda serviços root (@Service(), @Injectable({ providedIn: "root" }), ApplicationConfig.providers) e providers isolados por rota. Hierarquia: rota → Root → PlatformInjector → NullInjector.',
  },
  nullInjector: {
    id: 'nullInjector',
    label: 'NullInjector',
    title: 'NullInjector (Topo da Árvore)',
    description:
      'Último degrau, acima do PlatformInjector (que por sua vez fica acima do Root EnvironmentInjector). Não possui nenhum provider e lança NG0201 (No provider found for `Token`.) — a menos que optional: true esteja ativo, quando devolve null.',
  },
  treeShakable: {
    id: 'treeShakable',
    label: 'Tree-shakable',
    title: 'Provider Tree-shakable',
    description:
      'Quando o serviço aponta para onde é provido (@Service() ou providedIn: "root") via ɵprov na própria classe. Se ninguém chamar inject(MeuServico), o bundler elimina a classe do bundle final.',
  },
  autoProvided: {
    id: 'autoProvided',
    label: 'autoProvided',
    title: '@Service() e autoProvided (Angular v22)',
    description:
      'Propriedade de @Service() no Angular v22 (compilada em ɵɵdefineService). Por padrão é true (equivale a providedIn: "root"); com { autoProvided: false }, exige declaração explícita em providers.',
  },
};
