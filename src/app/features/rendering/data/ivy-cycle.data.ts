import {
  IvyCycleMode,
  IvyFlowStepId,
  TemplateMoldPoint,
} from '../interfaces/rendering.interface';

export const IVY_PLAYBACK_INTERVAL_MS = 1500;
export const TRIGGER_PULSE_DURATION_MS = 520;
export const STATIC_PROFILE_TITLE = 'Perfil do Usuário';
export const LVIEW_NO_CHANGE_LABEL = 'NO_CHANGE';

export const TEMPLATE_MOLD_POINTS: readonly TemplateMoldPoint[] = [
  {
    id: 'title',
    slotIndex: 2,
    badge: '[Slot 2: {{ titulo() }}]',
    label: '<h3>{{ titulo() }}</h3>',
    detail: 'Binding dinâmico monitorado na LView — se titulo() não mudar, bindingUpdated() ignora.',
    isDynamic: true,
  },
  {
    id: 'clicks',
    slotIndex: 4,
    badge: '[Slot 4: {{ cliques() }}]',
    label: '<p>Cliques: {{ cliques() }}</p>',
    detail: 'Binding dinâmico alterado ao clicar +1 — atualizado in-place no nó de texto.',
    isDynamic: true,
  },
  {
    id: 'button',
    slotIndex: 5,
    badge: '[Slot 5: <button>+1</button>]',
    label: '<button (click)="...">+1</button>',
    detail: 'HTML estático: criado 1x em rf & 1 e pulado em compilação em rf & 2 (sem slot vars na LView).',
    isDynamic: false,
  },
];

export const MEMORY_STATUS_BADGES = {
  waiting: 'Aguardando etapa 3...',
  initialCreate: 'NO_CHANGE → 1ª escrita',
  unchanged: 'bindingUpdated = false (ignorado)',
  changed: 'bindingUpdated = true (mudou!)',
} as const;

export const BROWSER_PIPELINE_STAGES: readonly {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
}[] = [
  { id: 'commit', label: 'DOM Commit', detail: 'Nós/textos já gravados pelo Ivy' },
  { id: 'style', label: 'Style', detail: 'Recálculo de CSS nos nós afetados' },
  { id: 'layout', label: 'Layout', detail: 'Geometria / Reflow apenas onde mudou' },
  { id: 'paint', label: 'Paint', detail: 'Rasterização dos pixels' },
  { id: 'composite', label: 'Composite', detail: 'Camadas compostas na GPU' },
];

export const IVY_FLOW_STEP_ORDER: readonly IvyFlowStepId[] = [
  'trigger',
  'template',
  'memory',
  'dom',
  'browser',
];

export interface IvyStepCopy {
  readonly shortLabel: string;
  readonly title: string;
  readonly explanation: string;
  readonly detailedExplanation: string;
  readonly keyTakeaway: string;
  readonly ivyFunction: string;
  readonly ivyFunctionNote: string;
}

export const IVY_FLOW_STEPS_COPY: Readonly<
  Record<IvyCycleMode, Readonly<Record<IvyFlowStepId, IvyStepCopy>>>
> = {
  initial: {
    trigger: {
      shortLabel: '1. Gatilho',
      title: 'Passo 1 — Montagem Inicial (1ª Instância)',
      explanation:
        'O componente está sendo criado pela primeira vez: o Angular aloca a LView e verifica se o TView já existe.',
      detailedExplanation:
        'No build AOT, o compilador gerou a definição estática ɵcmp = ɵɵdefineComponent({ template, decls, vars }). Agora, em runtime na primeira instanciação, o Angular cria a ficha viva da instância (LView) e prepara o firstCreatePass para montar o molde TView uma única vez.',
      keyTakeaway:
        'Por que isso importa: o AOT gera instruções JS compactas no build, mas o TView em memória nasce 1x em runtime no firstCreatePass e é compartilhado pelas próximas cópias.',
      ivyFunction: 'createComponent() → createLView() + firstCreatePass',
      ivyFunctionNote: 'Aloca a LView da instância e inicia o firstCreatePass para construir o TView.',
    },
    template: {
      shortLabel: '2. Molde',
      title: 'Passo 2 — Criação da Árvore (rf & 1 + rf & 2)',
      explanation:
        'Na primeira renderização, o Ivy executa o bloco rf & 1 (cria todos os nós estáticos e dinâmicos) e em seguida rf & 2.',
      detailedExplanation:
        'O runtime chama template(RenderFlags.Create | RenderFlags.Update, ctx). Primeiro, if (rf & 1) executa ɵɵelementStart, ɵɵtext e ɵɵlistener para registrar os TNodes no TView e criar o DOM inicial (incluindo <button>+1</button>). Em seguida, if (rf & 2) avança pelos slots dinâmicos 2 e 4.',
      keyTakeaway:
        'Por que isso importa: HTML estático como <button>+1</button> só existe dentro de if (rf & 1) — nas atualizações futuras ele é completamente ignorado.',
      ivyFunction: 'if (rf & 1) { ɵɵelementStart(...) ... ɵɵtext(4) }',
      ivyFunctionNote: 'Cria os TNodes no TView e todos os elementos HTML na montagem inicial.',
    },
    memory: {
      shortLabel: '3. Memória',
      title: 'Passo 3 — Preenchimento Inicial dos Slots (LView)',
      explanation:
        'Todos os slots dinâmicos na LView começam com a sentinela NO_CHANGE e recebem seu primeiro valor.',
      detailedExplanation:
        'Na LView, apenas expressões dinâmicas possuem slots vars (aqui, slot 2 para {{ titulo() }} e slot 4 para {{ cliques() }}). Como ambos estavam em NO_CHANGE, bindingUpdated() retorna true para os dois e grava os valores iniciais na LView.',
      keyTakeaway:
        'Por que isso importa: botões e tags puramente estáticos não ocupam slots de comparação vars na LView.',
      ivyFunction: 'ɵɵtextInterpolate(ctx.titulo()) / ɵɵtextInterpolate1("Cliques: ", ctx.cliques())',
      ivyFunctionNote: 'Sai de NO_CHANGE e grava os primeiros valores nos slots 2 e 4 da LView.',
    },
    dom: {
      shortLabel: '4. DOM Real',
      title: 'Passo 4 — Construção Inicial do DOM Real',
      explanation:
        'Os nós criados em rf & 1 e os textos iniciais de rf & 2 são anexados no DOM Real do navegador.',
      detailedExplanation:
        'O Renderer cria a estrutura <section>, <h3>, <p> e <button> e escreve o texto inicial direto nos rNodes (rNode.textContent / Renderer.setValue). Ao final desta etapa, a subárvore do componente está completa no DOM do browser.',
      keyTakeaway:
        'Por que isso importa: nenhuma árvore Virtual DOM foi alocada em paralelo — os próprios RNodes foram criados e vinculados aos slots da LView.',
      ivyFunction: 'Renderer.createElement / appendChild + rNode.textContent',
      ivyFunctionNote: 'Anexa os nós iniciais no DOM Real e grava o conteúdo dos slots 2 e 4.',
    },
    browser: {
      shortLabel: '5. Browser',
      title: 'Passo 5 — Browser Paint & Render Hooks (afterNextRender)',
      explanation:
        'Após o commit do DOM, o navegador calcula Style, Layout e Paint — e então rodam afterNextRender e afterEveryRender.',
      detailedExplanation:
        'Depois que o Ivy termina de escrever no DOM, o browser executa seu pipeline gráfico (Style → Layout → Paint → Composite). Os callbacks pós-renderização do Angular rodam nessa fronteira com o DOM já pronto: afterNextRender() executa apenas 1 vez após a montagem inicial (ótimo para inicializar bibliotecas de DOM/Canvas), enquanto afterEveryRender() executa após todo ciclo de renderização.',
      keyTakeaway:
        'Por que isso importa: medir layout (getBoundingClientRect) dentro de afterNextRender evita leituras prematuras antes do DOM estar montado.',
      ivyFunction: 'afterNextRender() [1x] + afterEveryRender() [sempre]',
      ivyFunctionNote: 'Browser conclui Style/Layout/Paint e dispara ambos os Render Hooks na 1ª vez.',
    },
  },
  update: {
    trigger: {
      shortLabel: '1. Gatilho',
      title: 'Passo 1 — Gatilho Reativo (Clique + Signal)',
      explanation:
        'O usuário clicou em +1: o Signal cliques() mudou e notificou apenas a LView consumidora.',
      detailedExplanation:
        'ɵɵlistener("click") executa cliques.update(c => c + 1). Em Angular moderno com Signals (Zoneless / Local Change Detection), o grafo reativo notifica o ReactiveLViewConsumer dessa view e marca HasChildViewsToRefresh nos ancestrais, agendando a checagem focada sem varrer a aplicação inteira.',
      keyTakeaway:
        'Por que isso importa: apenas o caminho até a LView afetada entra no ciclo de atualização, preservando o restante da árvore.',
      ivyFunction: "ɵɵlistener('click') → cliques.update() → ReactiveLViewConsumer",
      ivyFunctionNote: 'Signal atualizado notifica a LView consumidora e sinaliza o caminho de refresh.',
    },
    template: {
      shortLabel: '2. Molde',
      title: 'Passo 2 — Salto Direto em Modo Update (rf & 2)',
      explanation:
        'O Ivy pula todo o bloco rf & 1 (incluindo <button>+1</button>) e salta direto aos slots dinâmicos no TView.',
      detailedExplanation:
        'O runtime chama template(RenderFlags.Update, ctx). O bloco if (rf & 1) é ignorado por completo. Dentro de if (rf & 2), ɵɵadvance(2) aponta para o slot 2 ({{ titulo() }}) e mais um ɵɵadvance(2) aponta para o slot 4 ({{ cliques() }}). O botão estático nem é visitado.',
      keyTakeaway:
        'Por que isso importa: o custo de atualização é proporcional à quantidade de bindings dinâmicos, e não ao tamanho total do HTML.',
      ivyFunction: 'if (rf & 2) { ɵɵadvance(2); ... ɵɵadvance(2); }',
      ivyFunctionNote: 'Pula rf & 1 e salta direto pelos slots dinâmicos 2 e 4 declarados no TView.',
    },
    memory: {
      shortLabel: '3. Memória',
      title: 'Passo 3 — Comparação nos Slots da LView',
      explanation:
        'A LView compara cada binding dinâmico com o valor anterior: {{ titulo() }} não mudou e é ignorado; {{ cliques() }} mudou!',
      detailedExplanation:
        'No slot 2, ɵɵtextInterpolate(ctx.titulo()) chama bindingUpdated(): o valor continua igual ao salvo na LView, então retorna false e aborta qualquer escrita. No slot 4, ɵɵtextInterpolate1("Cliques: ", ctx.cliques()) detecta valor novo (bindingUpdated() === true) e segue imediatamente para atualizar o nó no lugar.',
      keyTakeaway:
        'Por que isso importa: não existe fase de diff em árvore virtual nem fila de patches — a própria instrução ɵɵ* decide no ato se escreve no DOM.',
      ivyFunction: 'bindingUpdated(lView, 2, titulo) === false | bindingUpdated(lView, 4, cliques) === true',
      ivyFunctionNote: 'Slot 2 é barrado por igualdade; apenas o slot 4 segue para escrita imediata.',
    },
    dom: {
      shortLabel: '4. DOM Real',
      title: 'Passo 4 — Escrita Cirúrgica In-Place no DOM',
      explanation:
        'Imediatamente após bindingUpdated() retornar true, apenas o nó de texto do slot 4 é atualizado no DOM Real.',
      detailedExplanation:
        'Sem agendar patch nem recriar tags ao redor, ɵɵtextInterpolate1 chama updateTextNode() atualizando rNode.textContent (ou Renderer.setValue quando há renderer customizado) apenas no <p> de cliques. O <h3> e o <button> permanecem intactos no navegador.',
      keyTakeaway:
        'Por que isso importa: tocar um único nó de texto minimiza Style/Layout (Reflow) no navegador e mantém foco e estado do DOM.',
      ivyFunction: 'updateTextNode() → rNode.textContent = "Cliques: " + cliques',
      ivyFunctionNote: 'Escrita síncrona in-place no nó de texto do slot 4; <h3> e <button> intactos.',
    },
    browser: {
      shortLabel: '5. Browser',
      title: 'Passo 5 — Browser Paint & afterEveryRender()',
      explanation:
        'O navegador repinta apenas a região afetada; afterEveryRender() dispara novamente, enquanto afterNextRender() NÃO roda mais.',
      detailedExplanation:
        'Depois da escrita no DOM, o browser recalcula Style, Layout e Paint apenas onde o texto mudou. Nesta fase pós-pintura, afterNextRender() já cumpriu sua execução única na montagem inicial e não executa novamente; já afterEveryRender() roda para sincronizações contínuas após cada renderização.',
      keyTakeaway:
        'Por que isso importa: use afterNextRender para setup único pós-montagem e afterEveryRender apenas quando precisar reagir a toda atualização visual.',
      ivyFunction: 'afterNextRender() [ignorado] | afterEveryRender() [executado]',
      ivyFunctionNote: 'Browser conclui o repaint; apenas afterEveryRender() executa em atualizações.',
    },
  },
};

export interface IvyDebuggerBlockTemplate {
  readonly id: IvyFlowStepId;
  readonly signature: Readonly<Record<IvyCycleMode, string>>;
  readonly descriptionComment: Readonly<Record<IvyCycleMode, string>>;
  readonly exampleLine: Readonly<Record<IvyCycleMode, string>>;
  readonly closingBrace?: string;
}

export const IVY_DEBUGGER_BLOCK_TEMPLATES: readonly IvyDebuggerBlockTemplate[] = [
  {
    id: 'trigger',
    signature: {
      initial: 'createComponent(ProfileCard)',
      update: "ɵɵlistener('click', () => ctx.cliques.update(c => c + 1))",
    },
    descriptionComment: {
      initial: '// Runtime aloca LView e inicia firstCreatePass se cmpDef.tView === null',
      update: '// Signal atualizado notifica ReactiveLViewConsumer (Local Change Detection)',
    },
    exampleLine: {
      initial: 'const lView = createLView(tView); // LView da instância criada',
      update: 'markAncestorsForTraversal(lView); // marca apenas o caminho afetado',
    },
  },
  {
    id: 'template',
    signature: {
      initial: 'function ProfileCard_Template(rf: RenderFlags, ctx) {',
      update: 'if (rf & RenderFlags.Update) { // rf & 2 (pula rf & 1)',
    },
    descriptionComment: {
      initial: '// if (rf & 1): cria TNodes no TView e elementos estáticos (<button>+1</button>)',
      update: '// ɵɵadvance() salta direto aos slots dinâmicos 2 e 4; <button> não é visitado',
    },
    exampleLine: {
      initial: 'if (rf & 1) { ɵɵelementStart(0, "section"); ... ɵɵelement(5, "button"); }',
      update: 'ɵɵadvance(2); /* slot 2: titulo() */  ɵɵadvance(2); /* slot 4: cliques() */',
    },
    closingBrace: '}',
  },
  {
    id: 'memory',
    signature: {
      initial: 'ɵɵtextInterpolate(ctx.titulo()) / ɵɵtextInterpolate1(...)',
      update: 'bindingUpdated(lView, slotIndex, nextValue)',
    },
    descriptionComment: {
      initial: '// Slots 2 e 4 saem de NO_CHANGE na LView e registram os valores iniciais',
      update: '// Slot 2 (titulo) igual → false (aborta) | Slot 4 (cliques) diferente → true',
    },
    exampleLine: {
      initial: 'lView[2] = ctx.titulo(); lView[4] = ctx.cliques();',
      update: 'if (bindingUpdated(lView, 4, ctx.cliques())) { /* segue imediato para DOM */ }',
    },
  },
  {
    id: 'dom',
    signature: {
      initial: 'Renderer.createElement & appendChild(parentRNode, rNode)',
      update: 'updateTextNode(rNode, "Cliques: " + ctx.cliques())',
    },
    descriptionComment: {
      initial: '// Monta todos os nós reais e grava os textos iniciais no navegador',
      update: '// Escrita síncrona in-place (rNode.textContent / Renderer.setValue) sem Virtual DOM',
    },
    exampleLine: {
      initial: 'rNodeTitle.textContent = "Perfil do Usuário"; rNodeClicks.textContent = "Cliques: 0";',
      update: 'rNodeClicks.textContent = `Cliques: ${ctx.cliques()}`; // <h3> e <button> intactos',
    },
  },
  {
    id: 'browser',
    signature: {
      initial: 'Browser Paint (Style → Layout → Paint) + Render Hooks',
      update: 'Browser Repaint + afterEveryRender()',
    },
    descriptionComment: {
      initial: '// Após a 1ª pintura do DOM, executam afterNextRender() e afterEveryRender()',
      update: '// afterNextRender() não roda mais; apenas afterEveryRender() reage ao ciclo',
    },
    exampleLine: {
      initial: 'afterNextRender(() => initChart()); afterEveryRender(() => syncScroll());',
      update: 'afterEveryRender(() => syncScroll()); // afterNextRender permanece dormindo',
    },
  },
];
