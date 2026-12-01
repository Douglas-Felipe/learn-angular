import { RenderingTermEntry, RenderingTermId } from '../interfaces/rendering.interface';

export const RENDERING_GLOSSARY: Readonly<Record<RenderingTermId, RenderingTermEntry>> = {
  aot: {
    id: 'aot',
    label: 'AOT',
    title: 'AOT (Ahead-of-Time Compilation)',
    description:
      'Compilação feita durante o build antes do código ir ao navegador. Transforma decorators (@Component) e templates HTML em instruções JavaScript Ivy (ɵɵ*), reduzindo trabalho em runtime e habilitando Tree Shaking.',
  },
  cmpDef: {
    id: 'cmpDef',
    label: 'ɵcmp',
    title: 'ɵcmp (ComponentDef Estática do Ivy)',
    description:
      'Propriedade estática anexada à classe do componente pelo compilador AOT via ɵɵdefineComponent(). Guarda seletores, inputs, contagem de decls/vars, a função de template (rf & 1 / rf & 2) e a referência para o TView criado no firstCreatePass.',
  },
  tview: {
    id: 'tview',
    label: 'TView',
    title: 'TView (Template View)',
    description:
      'Molde estático criado 1 única vez em runtime no firstCreatePass a partir da definição AOT (ɵcmp). Guarda os TNodes, slots de binding e diretivas, sendo compartilhado entre todas as instâncias do componente.',
  },
  lview: {
    id: 'lview',
    label: 'LView',
    title: 'LView (Logical View)',
    description:
      'Array interno exclusivo de cada instância viva do componente. Aponta para o TView compartilhado e guarda referências aos nós reais, componentes filhos e o último valor de cada slot dinâmico.',
  },
  lcontainer: {
    id: 'lcontainer',
    label: 'LContainer',
    title: 'LContainer (Container de Views Dinâmicas)',
    description:
      'Estrutura da árvore lógica usada por @if, @for, ng-template e ViewContainerRef para inserir, mover ou remover Embedded Views dinamicamente no DOM.',
  },
  rnode: {
    id: 'rnode',
    label: 'Render Tree (RNode)',
    title: 'RNode (Render Node / DOM Real)',
    description:
      'Referência ao nó real do navegador (HTMLElement, Text) mantido na Render Tree. É nele que o Ivy escreve diretamente (rNode.textContent / Renderer) quando um binding muda.',
  },
  firstCreatePass: {
    id: 'firstCreatePass',
    label: 'firstCreatePass',
    title: 'firstCreatePass (1ª Passagem de Criação)',
    description:
      'Execução inicial em runtime que acontece apenas na primeira instância do componente para construir o TView e seus TNodes. Da segunda instância em diante, o TView pronto é reutilizado.',
  },
  renderFlags: {
    id: 'renderFlags',
    label: 'rf & 1 vs rf & 2',
    title: 'RenderFlags (Create vs Update)',
    description:
      'Bitmask passada pelo runtime à função de template: rf & 1 (Create) monta elementos e nós estáticos na 1ª vez; rf & 2 (Update) roda nas atualizações saltando direto para os bindings dinâmicos.',
  },
  ivyInstructions: {
    id: 'ivyInstructions',
    label: 'ɵɵ*',
    title: 'Instruções Ivy (ɵɵ*)',
    description:
      'Funções atômicas geradas pelo compilador AOT (como ɵɵelementStart, ɵɵtextInterpolate1, ɵɵdefer). Como são importações ES independentes, o bundler remove do bundle qualquer instrução não usada no app.',
  },
  bindingUpdated: {
    id: 'bindingUpdated',
    label: 'bindingUpdated()',
    title: 'Dirty Checking Direto no Slot',
    description:
      'Função interna que compara o novo valor da expressão com o valor salvo no slot da LView (inicialmente NO_CHANGE). Só retorna true — e dispara escrita imediata no DOM — se o valor mudou.',
  },
  reactiveConsumer: {
    id: 'reactiveConsumer',
    label: 'ReactiveLViewConsumer',
    title: 'Consumidor Reativo de Signals da View',
    description:
      'Nó reativo ligado à LView que escuta Signals lidos no template. Quando um Signal muda, notifica apenas a view afetada e marca HasChildViewsToRefresh nos ancestrais (Local Change Detection).',
  },
  afterNextRender: {
    id: 'afterNextRender',
    label: 'afterNextRender()',
    title: 'Callback Único Pós-Renderização',
    description:
      'Executa uma única vez no navegador após o próximo ciclo de renderização/pintura do DOM. Ideal para inicializar bibliotecas de Canvas/gráficos ou ler medidas iniciais sem causar layout thrashing.',
  },
  afterEveryRender: {
    id: 'afterEveryRender',
    label: 'afterEveryRender()',
    title: 'Callback Contínuo Pós-Renderização',
    description:
      'Executa após todo ciclo em que o Angular conclui a renderização do DOM no navegador. Útil para sincronizações contínuas com elementos reais (scroll, foco, observadores).',
  },
};
