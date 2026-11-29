import { IvyFlowStepId, TemplateMoldPoint } from '../interfaces/rendering.interface';

export const IVY_PLAYBACK_INTERVAL_MS = 1400;
export const TRIGGER_PULSE_DURATION_MS = 520;
export const STATIC_PROFILE_TITLE = 'Perfil do Usuário';

export const TEMPLATE_MOLD_POINTS: readonly TemplateMoldPoint[] = [
  {
    id: 'title',
    badge: '[Ponto 1: Título fixo]',
    label: '<h3>"Perfil do Usuário"</h3>',
    detail: 'HTML estático — o Ivy pula este nó nas atualizações.',
    isDynamic: false,
  },
  {
    id: 'clicks',
    badge: '[Ponto 2: {{ cliques }}]',
    label: '<p>Cliques: {{ cliques }}</p>',
    detail: 'Único ponto dinâmico monitorado pelo template.',
    isDynamic: true,
  },
];

export const MEMORY_STATUS_BADGES = {
  unchanged: 'Sem mudança (ignorado)',
  changed: 'Mudou! Atualizar tela',
} as const;

export const IVY_FLOW_STEP_ORDER: readonly IvyFlowStepId[] = [
  'trigger',
  'template',
  'memory',
  'dom',
];

export const IVY_FLOW_STEPS_COPY: Readonly<
  Record<
    IvyFlowStepId,
    {
      readonly shortLabel: string;
      readonly title: string;
      readonly explanation: string;
      readonly detailedExplanation: string;
      readonly keyTakeaway: string;
      readonly ivyFunction: string;
      readonly ivyFunctionNote: string;
    }
  >
> = {
  trigger: {
    shortLabel: '1. Gatilho',
    title: 'Passo 1 — Gatilho',
    explanation:
      'O usuário interagiu com o componente. O Angular é avisado que algo pode ter mudado.',
    detailedExplanation:
      'Quando o botão +1 é clicado, o estado do componente muda na memória (por exemplo, um Signal atualizado com set() ou update()). No Angular moderno, esse componente específico é marcado para verificação sem precisar reconstruir ou varrer toda a página às cegas.',
    keyTakeaway:
      'Por que isso importa: apenas o fluxo ligado ao componente disparado entra em ação, evitando trabalho inútil no resto da tela.',
    ivyFunction: "ɵɵlistener('click') → markViewDirty()",
    ivyFunctionNote: 'Dispara o listener do botão e marca a LView para verificação.',
  },
  template: {
    shortLabel: '2. Molde',
    title: 'Passo 2 — Leitura do Molde',
    explanation:
      'O Ivy consulta o molde do componente e vai direto aos pontos dinâmicos, ignorando o HTML estático.',
    detailedExplanation:
      'Durante o build (compilação AOT), o Angular transforma seu HTML em instruções fixas guardadas no TView. Esse molde aponta exatamente onde moram expressões dinâmicas como {{ cliques }} — assim o Ivy pula títulos, ícones e botões estáticos sem gastar tempo inspecionando nós que nunca mudam.',
    keyTakeaway:
      'Por que isso importa: não existe Virtual DOM intermediário para recriar e comparar tag por tag a cada clique.',
    ivyFunction: 'Template(rf & 2, ctx) → ɵɵadvance(2)',
    ivyFunctionNote: 'Entra no modo update (rf & 2) e salta direto ao ponto dinâmico do TView.',
  },
  memory: {
    shortLabel: '3. Memória',
    title: 'Passo 3 — Comparação na Memória',
    explanation:
      'Ele compara os valores novos com os últimos valores salvos na memória.',
    detailedExplanation:
      'Cada instância viva do componente possui sua própria memória interna (LView) com os últimos valores renderizados nos pontos dinâmicos. O Ivy compara o valor novo com o valor anterior salvo em cada slot: se forem idênticos, o ponto é ignorado; se forem diferentes, ele agenda a escrita apenas daquele dado.',
    keyTakeaway:
      'Por que isso importa: se o valor final não mudou de verdade, nenhuma operação cara no navegador é disparada.',
    ivyFunction: "ɵɵtextInterpolate1('Cliques: ', ctx.cliques)",
    ivyFunctionNote: 'Compara o valor novo com o slot anterior na LView via bindingUpdated().',
  },
  dom: {
    shortLabel: '4. DOM Real',
    title: 'Passo 4 — Atualização Cirúrgica no DOM',
    explanation:
      'Apenas o elemento cujo valor mudou é atualizado na tela.',
    detailedExplanation:
      'Somente para os slots que mudaram na etapa anterior, o Angular chama o Renderer2 diretamente no nó de texto correspondente dentro do DOM Real do navegador. Todos os outros elementos HTML ao redor permanecem intactos no mesmo lugar, preservando estado de foco, scroll e reduzindo trabalho de pintura.',
    keyTakeaway:
      'Por que isso importa: menos manipulação de DOM significa menos Layout/Reflow no browser e interface mais fluida.',
    ivyFunction: 'Renderer2.setValue(rNode, valor)',
    ivyFunctionNote: 'Atualiza diretamente o nó de texto no DOM Real apenas quando houve mudança.',
  },
};

export const IVY_LAYER_FUNCTIONS: Readonly<
  Record<IvyFlowStepId, { readonly fn: string; readonly note: string }>
> = {
  trigger: {
    fn: IVY_FLOW_STEPS_COPY.trigger.ivyFunction,
    note: IVY_FLOW_STEPS_COPY.trigger.ivyFunctionNote,
  },
  template: {
    fn: IVY_FLOW_STEPS_COPY.template.ivyFunction,
    note: IVY_FLOW_STEPS_COPY.template.ivyFunctionNote,
  },
  memory: {
    fn: IVY_FLOW_STEPS_COPY.memory.ivyFunction,
    note: IVY_FLOW_STEPS_COPY.memory.ivyFunctionNote,
  },
  dom: {
    fn: IVY_FLOW_STEPS_COPY.dom.ivyFunction,
    note: IVY_FLOW_STEPS_COPY.dom.ivyFunctionNote,
  },
};
