import { RENDERING_PATHS } from '@routing';
import {
  DomComparisonRow,
  DomConceptCard,
  IvyActivationCodeExample,
  IvyActivationExampleBlock,
  IvyActivationStep,
  IvyStructureCard,
  RenderingAccentTone,
  RenderingLabCta,
} from '../interfaces/rendering.interface';
import { IVY_FLOW_STEPS_COPY, IVY_FLOW_STEP_ORDER } from './ivy-cycle.data';

export const DOM_CONCEPT_CARDS: readonly DomConceptCard[] = [
  {
    id: 'real-dom',
    badge: '1. DOM Real (Browser)',
    title: 'A Casa Construída em Tijolos',
    analogyTitle: 'Cada tag HTML vira um cômodo real no navegador',
    analogy:
      'O DOM Real é a estrutura física da casa já levantada pelo navegador: paredes, portas e fiação. Alterar um texto simples é barato, mas derrubar e reconstruir uma parede inteira (recriar nós sem necessidade ou forçar Reflow) custa tempo e processamento.',
    howItWorks:
      'O browser mantém uma árvore viva em C++ com nós HTML, estilos computados e geometria na tela. Toda interface web — seja React ou Angular — no fim precisa atualizar esse mesmo DOM Real.',
    highlight: 'Objetivo de qualquer framework moderno: tocar apenas nos tijolos que realmente mudaram.',
    accent: 'info',
  },
  {
    id: 'shadow-dom',
    badge: '2. Shadow DOM (Nativo do Browser)',
    title: 'Quartos com Isolamento Acústico de Fábrica',
    analogyTitle: 'Um estúdio isolado onde o CSS de fora não vaza para dentro',
    analogy:
      'Pense em um estúdio à prova de som dentro da casa: você pode tocar guitarra lá dentro (definir uma classe .title { color: red }) sem afetar nenhum outro cômodo, e o barulho da rua (CSS global) também não entra fácil.',
    howItWorks:
      'É uma API nativa dos navegadores (#shadow-root) que cria uma subárvore de DOM e CSS encapsulada. Por padrão, o Angular usa ViewEncapsulation.Emulated (atributos _ngcontent / _nghost) para isolar estilos sem o peso/restrições de um Shadow Root real, mas permite ativar ViewEncapsulation.ShadowDom quando necessário.',
    highlight: 'Não substitui o Ivy nem o DOM Real — é uma fronteira nativa de encapsulamento dentro do DOM.',
    accent: 'purple',
    futureNote:
      'Em breve teremos uma tela dedicada só para Shadow DOM vs ViewEncapsulation (Módulo 06 • View Encapsulation) mostrando _ngcontent, _nghost e #shadow-root na prática.',
  },
  {
    id: 'virtual-dom',
    badge: '3. Virtual DOM (React)',
    title: 'A Subárvore Virtual para Comparação',
    analogyTitle: 'Desenhar uma maquete nova do cômodo atualizado e comparar foto por foto',
    analogy:
      'Como mexer direto no DOM Real sem controle custa caro para o navegador, o Virtual DOM nasceu com uma ideia inteligente: antes de tocar na casa real, ele gera objetos JavaScript em memória representando a subárvore a partir do componente que mudou estado (Fiber), compara com a versão anterior (diffing) e envia apenas o patch necessário.',
    analogySteps: [
      '1. Um estado muda em um componente (ex.: contador vai de 0 para 1).',
      '2. O componente e seus filhos geram uma nova subárvore virtual em JavaScript (Fiber).',
      '3. O reconciliador compara a subárvore nova com a anterior nó por nó (diffing).',
      '4. Na fase de commit, aplica as diferenças encontradas no DOM Real.',
    ],
    howItWorks:
      'A cada atualização de estado, as funções de render da subárvore afetada recriam objetos JS representando a UI, executam o algoritmo de reconciliação/diff em memória e comitam o patch final para o navegador.',
    highlight:
      'Evita mexer no DOM à toa, mas exige manter árvores virtuais em memória e comparar nós na reconciliação.',
    accent: 'warning',
  },
  {
    id: 'angular-ivy',
    badge: '4. Angular Ivy (Inspirado no Incremental DOM)',
    title: 'A Planta + Instruções In-Place no DOM',
    analogyTitle: 'Um técnico com a planta da casa e as coordenadas exatas do que pode mudar',
    analogy:
      'Inspirado no Incremental DOM, o Ivy atualiza a casa passo a passo diretamente no local (in-place), sem precisar construir uma árvore virtual paralela para comparar. No build (AOT), o compilador gera ɵcmp com o template dividido em criação (rf & 1) e atualização (rf & 2). Na primeira instância em runtime (firstCreatePass), nasce o molde único TView; nas atualizações, o Ivy salta direto aos bindings dinâmicos e, se mudaram na LView, escreve na hora no nó do DOM Real.',
    analogySteps: [
      '1. No build AOT, o template vira instruções ɵɵ* em ɵcmp (rf & 1 cria nós; rf & 2 atualiza).',
      '2. Em runtime, o firstCreatePass cria o TView 1x; atualizações pulam rf & 1.',
      '3. O Ivy lê direto os slots dinâmicos e compara com a LView via bindingUpdated().',
      '4. Se mudou, escreve imediatamente in-place via rNode.textContent / Renderer (sem fila de patches).',
    ],
    howItWorks:
      'Como o molde estático TView é compartilhado entre instâncias e não há árvore virtual paralela, o consumo de memória cai e instruções ɵɵ* não utilizadas somem no build (Tree Shaking).',
    highlight:
      'Sem árvore virtual duplicada, escrita imediata in-place quando bindingUpdated() retorna true e bundle enxuto via Tree Shaking.',
    accent: 'success',
  },
];

export const DOM_COMPARISON_ROWS: readonly DomComparisonRow[] = [
  {
    id: 'real-dom',
    technology: 'DOM Real (Browser)',
    analogy: 'Casa física construída',
    updateStrategy: 'Mutação direta via APIs nativas (textContent, setAttribute)',
    memoryCost: 'Base obrigatória da página no navegador',
    treeShakingNote: 'Nativo do navegador (sem bundle JS)',
  },
  {
    id: 'virtual-dom',
    technology: 'Virtual DOM (React)',
    analogy: 'Subárvore JS + Diffing',
    updateStrategy: 'Recria subárvore virtual em JS (Fiber) a partir do componente atualizado e faz diff',
    memoryCost: 'Maior (mantém nós Fiber/virtuais + reconciliador em runtime)',
    treeShakingNote: 'Runtime de reconciliação sempre embarcado',
  },
  {
    id: 'ivy',
    technology: 'Angular Ivy (Incremental)',
    analogy: 'Planta TView + escrita in-place',
    updateStrategy: 'Dirty checking direto nos slots da LView → escrita imediata no RNode',
    memoryCost: 'Baixo (TView criado 1x no firstCreatePass + array compacto LView)',
    treeShakingNote: 'Alto — instruções ɵɵ* não usadas somem do bundle',
  },
  {
    id: 'shadow-dom',
    technology: 'Shadow DOM (Web Standard)',
    analogy: 'Estúdio com isolamento acústico',
    updateStrategy: 'Subárvore nativa encapsulada (#shadow-root) no próprio DOM',
    memoryCost: 'Baixo/Médio por host com Shadow Root ativo',
    treeShakingNote: 'Controlado via ViewEncapsulation (veremos no Módulo 06)',
  },
];

export const IVY_STRUCTURE_CARDS: readonly IvyStructureCard[] = [
  {
    id: 'tview',
    badge: 'Template Tree • TView & TNode',
    title: 'A Planta Baixa Compartilhada',
    formalName: 'TView (Template View) + TNode[]',
    analogy: 'O molde de fábrica: construído 1 única vez no firstCreatePass para todas as cópias.',
    description:
      'Criado em runtime na primeira instanciação do componente a partir da definição AOT (ɵcmp), guarda a estrutura estática: quais tags existem (TNode[]), quantos slots dinâmicos existem e onde moram diretivas.',
    lifecycleNote: 'Se você renderizar 500 cards na tela, existe apenas 1 TView compartilhado em memória.',
    accent: 'info',
  },
  {
    id: 'lview',
    badge: 'Logical Tree • LView & LContainer',
    title: 'O Estado Vivo de Cada Apartamento',
    formalName: 'LView (Logical View) + LContainer',
    analogy: 'Os móveis e o placar de cada apartamento individual — muda de instância para instância.',
    description:
      'É um array interno por instância de componente. Ele aponta para o TView compartilhado, armazena referências aos nós reais, o último valor de cada binding dinâmico e usa LContainer para hospedar views dinâmicas (@if, @for, ViewContainerRef).',
    lifecycleNote: 'Em modo update (rf & 2), bindingUpdated() compara o novo valor com o slot salvo na LView.',
    accent: 'purple',
  },
  {
    id: 'render-tree',
    badge: 'Render Tree • RNode / DOM Real',
    title: 'Os Pixels Pintados na Tela',
    formalName: 'Render Tree (RNode / DOM Real)',
    analogy: 'A fachada visível na rua: o HTML real montado no navegador após projeções e @if.',
    description:
      'Enquanto a Logical Tree (LView + LContainer) representa a hierarquia lógica Angular, a Render Tree (RNode) representa os nós reais no DOM que recebem texto/atributos e disparam Style, Layout e Paint no navegador.',
    lifecycleNote: 'Projeção (ng-content) e LContainer (@if/@for) podem deixar a árvore lógica diferente do DOM final.',
    accent: 'success',
  },
];

const ACTIVATION_ACCENT_BY_STEP: Readonly<Record<string, RenderingAccentTone>> = {
  trigger: 'purple',
  template: 'info',
  memory: 'purple',
  dom: 'success',
  browser: 'warning',
};

const ACTIVATION_TITLE_BY_STEP: Readonly<Record<string, string>> = {
  trigger: 'Evento ou Signal dispara',
  template: 'Salto direto em rf & 2',
  memory: 'Comparação nos slots LView',
  dom: 'Escrita cirúrgica in-place',
  browser: 'Paint + Render Hooks',
};

const ACTIVATION_DESC_BY_STEP: Readonly<Record<string, string>> = {
  trigger:
    'Um clique ou atualização de Signal notifica o ReactiveLViewConsumer da view afetada sem varrer a árvore inteira às cegas.',
  template:
    'Em modo update (rf & 2), o Ivy ignora rf & 1 (HTML estático) e salta direto pelos slots dinâmicos do TView.',
  memory:
    'Compara o novo valor com o slot salvo na LView via bindingUpdated(). Se igual, aborta a escrita no DOM.',
  dom:
    'Quando mudou, atualiza na hora o nó de texto (rNode.textContent / Renderer.setValue), mantendo todo o restante intacto.',
  browser:
    'O navegador conclui Style, Layout e Paint e dispara afterNextRender (1x pós-montagem) e afterEveryRender (a cada ciclo).',
};

export const IVY_ACTIVATION_CYCLE_STEPS: readonly IvyActivationStep[] = IVY_FLOW_STEP_ORDER.map(
  (stepId, index) => ({
    id: stepId,
    step: `${index + 1}. ${IVY_FLOW_STEPS_COPY.update[stepId].shortLabel.replace(/^\d+\.\s*/, '')}`,
    title: ACTIVATION_TITLE_BY_STEP[stepId],
    ivyFn: IVY_FLOW_STEPS_COPY.update[stepId].ivyFunction,
    description: ACTIVATION_DESC_BY_STEP[stepId],
    accent: ACTIVATION_ACCENT_BY_STEP[stepId],
  })
);

export const IVY_ACTIVATION_EXAMPLE_COMPONENT: IvyActivationCodeExample = {
  fileName: 'profile-card.component.ts',
  badge: 'Exemplo de componente • Angular v22',
  classHeader: `@Component({ selector: 'app-profile-card', template: \`
  <section>
    <h3>{{ titulo() }}</h3> <!-- Slot 2: dinâmico (inalterado) -->
    <p>Cliques: {{ cliques() }}</p> <!-- Slot 4: dinâmico (muda no clique) -->
    <button (click)="incrementar()">+1</button> <!-- Estático: só em rf & 1 -->
  </section>
\`})
export class ProfileCard {
  readonly titulo = signal('Perfil do Usuário');
  readonly cliques = signal(0);`,
  breakpointLabel: 'rf & 2 (Update)',
  caption:
    'Ao clicar em "+1", apenas o Signal cliques() muda — acompanhe nos 5 passos abaixo o que o Ivy executa até o Browser Paint:',
};

export const IVY_ACTIVATION_EXAMPLE_BLOCKS: readonly IvyActivationExampleBlock[] = [
  {
    id: 'incrementar',
    signature: 'incrementar()',
    descriptionComment: '// Passo 1 (Gatilho): clique atualiza o Signal cliques() e notifica a LView',
    exampleLine: 'this.cliques.update((c) => c + 1);',
    accent: 'purple',
    debugLine: 'Slot 4 (cliques) marcado como alterado | Slot 2 (titulo) permanece igual',
  },
  {
    id: 'afterNextRender',
    signature: 'afterNextRender(() =>',
    descriptionComment: '// Registrado no constructor() • roda 1x após a 1ª pintura no browser',
    exampleLine: "console.log('1x após a montagem inicial');",
    closingBrace: '});',
    accent: 'success',
    debugLine: 'Montagem inicial (rf & 1 + rf & 2): executa 1x | Cliques seguintes: ignorado',
  },
  {
    id: 'afterEveryRender',
    signature: 'afterEveryRender(() =>',
    descriptionComment: '// Registrado no constructor() • roda após todo ciclo de renderização e Paint',
    exampleLine: "console.log('após todo ciclo de renderização');",
    closingBrace: '});',
    accent: 'warning',
    debugLine: 'Passo 5 (Browser): executa após Style → Layout → Paint em cada clique',
  },
];

export const SUMMARY_TO_LAB_CTA: RenderingLabCta = {
  badge: 'Laboratório Interativo • 5 Camadas',
  title: 'Abrir Fluxo Visual de Renderização do Angular Ivy & Browser',
  description:
    'Alterne entre Montagem Inicial (rf & 1 + rf & 2) e Atualização (rf & 2), inspecione o código Ivy em tempo real no debugger e acompanhe as 5 camadas até o Browser Paint e os hooks afterNextRender / afterEveryRender.',
  route: RENDERING_PATHS.ivyCycle,
  buttonLabel: 'Abrir simulador Ivy →',
};
