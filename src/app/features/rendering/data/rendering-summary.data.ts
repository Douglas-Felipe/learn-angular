import { RENDERING_PATHS } from '@routing';
import {
  DomComparisonRow,
  DomConceptCard,
  IvyActivationStep,
  IvyStructureCard,
  RenderingLabCta,
} from '../interfaces/rendering.interface';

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
    badgeClasses: 'border-ng-info/40 bg-ng-info/15 text-ng-info',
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
    badgeClasses: 'border-ng-purple/40 bg-ng-purple/15 text-ng-purple',
    futureNote:
      'Em breve teremos uma tela dedicada só para Shadow DOM vs ViewEncapsulation (Módulo 06 • View Encapsulation) mostrando _ngcontent, _nghost e #shadow-root na prática.',
  },
  {
    id: 'virtual-dom',
    badge: '3. Virtual DOM (React)',
    title: 'A Maquete Completa para Comparação',
    analogyTitle: 'Desenhar uma maquete nova da casa inteira e comparar foto por foto',
    analogy:
      'Como mexer direto no DOM Real sem controle custa caro para o navegador, o Virtual DOM nasceu com uma ideia inteligente: antes de tocar na casa real, ele cria uma "maquete leve em papel" (objetos JavaScript em memória). Imagine que, para trocar apenas a cor de uma cadeira na sala, você desenha uma maquete nova da sala inteira, coloca lado a lado com a maquete anterior para descobrir o que mudou (diffing) e só então vai até a casa real pintar aquela cadeira.',
    analogySteps: [
      '1. Um dado muda na tela (ex.: contador vai de 0 para 1).',
      '2. O componente gera uma nova maquete virtual completa em JavaScript.',
      '3. O motor compara a maquete nova com a maquete anterior nó por nó (diffing).',
      '4. Só depois da comparação ele aplica a diferença encontrada no DOM Real.',
    ],
    howItWorks:
      'A cada atualização de estado, a função de render recria objetos JavaScript representando a árvore de UI, executa o algoritmo de reconciliação/diff em memória e envia o patch final para o navegador.',
    highlight:
      'Evita mexer no DOM à toa, mas exige manter duas árvores em memória e gastar CPU comparando partes da maquete que nem mudaram.',
    badgeClasses: 'border-ng-warning/40 bg-ng-warning/15 text-ng-warning',
  },
  {
    id: 'angular-ivy',
    badge: '4. Angular Ivy (Incremental DOM)',
    title: 'A Planta + Instruções de Como Montar e Atualizar a Casa',
    analogyTitle: 'Um técnico com a planta da casa e as coordenadas exatas do que pode mudar',
    analogy:
      'O nome "Incremental" vem do jeito que ele atualiza a casa: passo a passo diretamente no local (in-place), sem precisar construir uma maquete nova da casa inteira para comparar. Antes mesmo do site abrir (no build), o Angular lê seu HTML, marca o que é parede fixa (títulos, ícones, botões) e anota o endereço exato só dos pontos que podem variar (como {{ cliques }}). Quando um Signal muda, o Ivy vai direto naquela coordenada, confere o valor salvo na ficha do componente e, se for diferente, troca só aquele tijolo na casa real.',
    analogySteps: [
      '1. No build (AOT), o compilador cria uma planta única (TView) ignorando o HTML estático.',
      '2. Quando o dado muda, nenhuma árvore virtual nova é alocada em memória.',
      '3. O Ivy lê direto os pontos dinâmicos e compara com o valor anterior salvo na ficha (LView).',
      '4. Se mudou, altera na hora o nó exato do DOM Real via Renderer2; se não mudou, não faz nada.',
    ],
    howItWorks:
      'O template vira instruções pequenas e independentes (como ɵɵtextInterpolate1). Como o molde estático é compartilhado entre instâncias e não há árvore virtual paralela, o uso de memória cai e instruções não usadas são removidas no build (Tree Shaking).',
    highlight:
      'Sem maquete duplicada em memória, menos trabalho de CPU por atualização e bundle final menor graças ao Tree Shaking.',
    badgeClasses: 'border-ng-success/40 bg-ng-success/15 text-ng-success',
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
    analogy: 'Maquete JS + Diffing',
    updateStrategy: 'Recria árvore virtual de objetos JS e compara com a anterior',
    memoryCost: 'Maior (mantém árvore virtual + motor de diff em runtime)',
    treeShakingNote: 'Runtime de reconciliação sempre embarcado',
  },
  {
    id: 'ivy',
    technology: 'Angular Ivy (Incremental)',
    analogy: 'Planta compartilhada + lista de atualizações',
    updateStrategy: 'Dirty checking direto nos slots do LView → Renderer2 no nó exato',
    memoryCost: 'Baixo (TView compartilhado 1x + array compacto LView)',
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
    analogy: 'O molde de fábrica: criado 1 única vez para todas as cópias do componente.',
    description:
      'Guarda a estrutura estática do HTML compilado: quais tags existem, quantos nós são declarados, quantos slots de binding dinâmico existem e quais diretivas se aplicam.',
    lifecycleNote: 'Se você renderizar 500 cards na tela, existe apenas 1 TView em memória.',
    badgeClasses: 'border-ng-info/40 bg-ng-info/15 text-ng-info',
  },
  {
    id: 'lview',
    badge: 'Logical Tree • LView',
    title: 'O Estado Vivo de Cada Apartamento',
    formalName: 'LView (Logical View)',
    analogy: 'Os móveis e o placar de cada apartamento individual — muda de instância para instância.',
    description:
      'É um array interno por instância de componente. Ele aponta para o TView compartilhado, armazena a árvore lógica de componentes filhos, referências aos nós reais e o último valor de cada binding.',
    lifecycleNote: 'Na fase de update (rf & 2), o Ivy compara o novo Signal com o slot salvo no LView.',
    badgeClasses: 'border-ng-purple/40 bg-ng-purple/15 text-ng-purple',
  },
  {
    id: 'render-tree',
    badge: 'Render Tree • RNode / DOM Real',
    title: 'Os Pixels Pintados na Tela',
    formalName: 'Render Tree (RNode / DOM Real)',
    analogy: 'A fachada visível na rua: o HTML real montado no navegador após projeções e @if.',
    description:
      'Enquanto a Logical Tree (LView) representa a hierarquia lógica de componentes Angular, a Render Tree (RNode) representa os nós reais no DOM que o Renderer2 manipula e o browser pinta.',
    lifecycleNote: 'Projeção (ng-content) e @if/@for podem deixar a árvore lógica diferente da árvore DOM final.',
    badgeClasses: 'border-ng-success/40 bg-ng-success/15 text-ng-success',
  },
];

export const IVY_ANATOMY_MNEMONIC = {
  title: 'Para decorar',
  text: 'O Template (TView) seria como se fosse uma classe (o molde único que define a estrutura), a LView seria a instância dessa classe (o objeto vivo em memória com os dados de cada componente), e a Render Tree (RNode / DOM Real) é o resultado desenhado na tela do navegador.',
} as const;

export const IVY_ACTIVATION_CYCLE_STEPS: readonly IvyActivationStep[] = [
  {
    id: 'trigger',
    step: '1. Gatilho',
    title: 'Evento ou Signal dispara',
    ivyFn: "ɵɵlistener('click') → markViewDirty()",
    description:
      'Um clique ou atualização de Signal marca apenas o componente afetado para checagem, sem varrer a árvore inteira às cegas.',
    accentClasses: 'border-ng-purple/40 bg-ng-purple/10 text-ng-purple',
  },
  {
    id: 'template',
    step: '2. Molde (TView)',
    title: 'Leitura direta dos pontos dinâmicos',
    ivyFn: 'Template(rf & 2, ctx) → ɵɵadvance()',
    description:
      'Em modo update (rf & 2), o Ivy consulta o molde compilado e salta direto para os bindings dinâmicos, pulando o HTML estático.',
    accentClasses: 'border-ng-info/40 bg-ng-info/10 text-ng-info',
  },
  {
    id: 'memory',
    step: '3. Memória (LView)',
    title: 'Comparação com o valor anterior',
    ivyFn: 'ɵɵtextInterpolate1(...)',
    description:
      'Compara o novo valor com o último valor salvo no slot da instância (LView). Se for idêntico, ignora a escrita no DOM.',
    accentClasses: 'border-ng-purple/40 bg-ng-purple/10 text-ng-purple',
  },
  {
    id: 'dom',
    step: '4. DOM Real',
    title: 'Atualização cirúrgica na tela',
    ivyFn: 'Renderer2.setValue(rNode, valor)',
    description:
      'Apenas o nó de texto ou elemento que realmente mudou é atualizado no navegador; todo o restante permanece intacto.',
    accentClasses: 'border-ng-success/40 bg-ng-success/10 text-ng-success',
  },
];

export const SUMMARY_TO_LAB_CTA: RenderingLabCta = {
  badge: 'Laboratório Interativo • 4 Camadas',
  title: 'Abrir Fluxo Visual de Renderização do Angular Ivy',
  description:
    'Acompanhe em 4 passos simples como um clique vai do Gatilho ao Molde do Componente (TView), compara na Memória Viva (LView) e atualiza apenas o nó alterado no DOM Real.',
  route: RENDERING_PATHS.ivyCycle,
  buttonLabel: 'Abrir simulador Ivy →',
};
