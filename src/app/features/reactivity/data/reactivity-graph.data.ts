import {
  ReactivityCodeBlock,
  ReactivityNodeDefinition,
  ReactivityNodeStatus,
  ReactivityScenario,
  ReactivityStepCopy,
  ReactivityStepKind,
  ReactivityStepText,
  ShippingOption,
} from '../interfaces/reactivity.interface';

export const REACTIVITY_PLAYBACK_INTERVAL_MS = 2600;

export const INITIAL_PRECO = 50;
export const INITIAL_QUANTIDADE = 2;
export const FREE_SHIPPING_MIN = 200;

export const SHIPPING_COST: Readonly<Record<ShippingOption, number>> = {
  Padrão: 20,
  Grátis: 0,
  Expresso: 40,
};

export const REACTIVITY_NODES: readonly ReactivityNodeDefinition[] = [
  { id: 'preco', kind: 'signal', dependencies: [], isLive: true },
  { id: 'quantidade', kind: 'signal', dependencies: [], isLive: true },
  { id: 'subtotal', kind: 'computed', dependencies: ['preco', 'quantidade'], isLive: true },
  { id: 'frete', kind: 'linkedSignal', dependencies: ['subtotal'], isLive: true },
  { id: 'total', kind: 'computed', dependencies: ['subtotal', 'frete'], isLive: true },
  { id: 'registro', kind: 'effect', dependencies: ['total'], isLive: true },
  { id: 'parcela', kind: 'computed', dependencies: ['total'], isLive: false },
];

export const REACTIVITY_SCENARIOS: readonly ReactivityScenario[] = [
  {
    id: 'diamond',
    label: 'Atualização em losango',
    description:
      'total depende de subtotal por dois caminhos: direto e através de frete. Mesmo assim, cada nó recalcula uma única vez.',
    actions: [{ type: 'set', target: 'quantidade', value: 4 }, { type: 'flush' }],
  },
  {
    id: 'cutoff',
    label: 'Duas escritas, mesmo resultado',
    description:
      'preco dobra e quantidade cai pela metade no mesmo ciclo. subtotal continua 100, então a atualização para ali.',
    actions: [
      { type: 'set', target: 'preco', value: 100 },
      { type: 'set', target: 'quantidade', value: 1 },
      { type: 'flush' },
    ],
  },
  {
    id: 'same-value',
    label: 'set() com valor igual',
    description: 'Gravar o valor que o signal já tem não notifica ninguém.',
    actions: [{ type: 'set', target: 'quantidade', value: 2 }, { type: 'flush' }],
  },
  {
    id: 'override',
    label: 'linkedSignal: escolher e resetar',
    description:
      'O usuário escolhe frete Expresso à mão. Quando quantidade muda depois, frete volta a ser derivado da origem.',
    actions: [
      { type: 'set', target: 'frete', value: 'Expresso' },
      { type: 'flush' },
      { type: 'set', target: 'quantidade', value: 3 },
      { type: 'flush' },
    ],
  },
  {
    id: 'lazy',
    label: 'computed preguiçoso',
    description:
      'Nenhum effect ou template lê parcela, então ela ainda não foi calculada. Veja a primeira leitura e a segunda, que vem do cache.',
    actions: [
      { type: 'read', target: 'parcela' },
      { type: 'read', target: 'parcela' },
    ],
  },
];

export const REACTIVITY_STEP_COPY: Readonly<Record<ReactivityStepKind, ReactivityStepCopy>> = {
  initial: {
    phase: 'Estável',
    accent: 'success',
    flow: 'none',
    explanation:
      'O effect já rodou uma vez. Ao ler total(), ele puxou toda a cadeia e o Angular registrou cada dependência lida.',
  },
  write: {
    phase: 'Escrita',
    accent: 'purple',
    flow: 'none',
    explanation:
      'O novo valor é gravado na hora e a versão do nó sobe. É comparando versões que os consumidores descobrem se algo mudou.',
  },
  'write-ignored': {
    phase: 'Escrita',
    accent: 'success',
    flow: 'none',
    explanation:
      'O signal compara o valor novo com o atual usando Object.is. Como são iguais, a versão não sobe, ninguém é notificado e o effect não roda.',
  },
  push: {
    phase: 'Push',
    accent: 'warning',
    flow: 'push',
    explanation:
      'O aviso desce pelo grafo marcando os consumidores como sujos. Nenhum valor trafega e nenhum cálculo roda: sujo significa apenas "talvez eu esteja desatualizado".',
  },
  'push-stopped': {
    phase: 'Push',
    accent: 'warning',
    flow: 'none',
    explanation:
      'Os consumidores já estavam sujos por causa da escrita anterior, então o aviso para aqui. Várias escritas seguidas resultam em uma única rodada de atualização.',
  },
  check: {
    phase: 'Pull',
    accent: 'info',
    flow: 'pull',
    explanation:
      'Na próxima execução agendada, o effect pergunta às dependências se elas mudaram de fato. A pergunta sobe pelos nós sujos até chegar a quem tem uma versão nova.',
  },
  recompute: {
    phase: 'Pull',
    accent: 'info',
    flow: 'pull',
    explanation:
      'O cache não serve mais (ou ainda não existia), então a função roda. O nó guarda o novo valor, sobe de versão e fica limpo.',
  },
  'recompute-equal': {
    phase: 'Pull',
    accent: 'success',
    flow: 'pull',
    explanation:
      'A função rodou, mas o resultado é igual ao anterior. A versão não sobe e, para quem depende deste nó, é como se nada tivesse acontecido.',
  },
  reuse: {
    phase: 'Pull',
    accent: 'success',
    flow: 'pull',
    explanation:
      'O nó estava sujo, mas nenhuma dependência mudou de versão. Ele volta a ficar limpo e reaproveita o cache sem rodar a função.',
  },
  'effect-run': {
    phase: 'Effect',
    accent: 'purple',
    flow: 'pull',
    explanation:
      'total tem versão nova, então o effect roda uma vez e só enxerga valores consistentes, nunca um estado intermediário.',
  },
  'effect-skipped': {
    phase: 'Effect',
    accent: 'success',
    flow: 'none',
    explanation:
      'O effect foi agendado, mas total manteve a mesma versão. A função do effect nem chega a rodar.',
  },
  'read-cached': {
    phase: 'Leitura',
    accent: 'success',
    flow: 'none',
    explanation:
      'Nada mudou desde a última leitura, então o computed devolve o valor guardado em cache sem rodar a função.',
  },
};

type StepTextValue = string | number | null;

/** Rótulo da pill e título de cada passo, montados com os valores da simulação. */
export const REACTIVITY_STEP_TEXT = {
  initial: { label: 'Início', title: 'Grafo montado e estável' },
  check: { label: 'pull', title: 'O effect pergunta: total mudou?' },
  effectSkipped: { label: 'effect ✓', title: 'O effect não precisa rodar' },
  pushStopped: { label: 'push', title: 'Os consumidores já estavam sujos' },
  push: (id: string) => ({ label: 'push', title: `${id} avisa os consumidores` }),
  write: (call: string) => ({ label: 'set()', title: call }),
  writeIgnored: (call: string) => ({ label: 'set()', title: `${call} não muda nada` }),
  firstCompute: (id: string, value: StepTextValue) => ({
    label: id,
    title: `${id} calcula pela primeira vez: ${value}`,
  }),
  recompute: (id: string, previous: StepTextValue, next: StepTextValue) => ({
    label: id,
    title: `${id} recalcula: ${previous} → ${next}`,
  }),
  recomputeEqual: (id: string, value: StepTextValue) => ({
    label: `${id} =`,
    title: `${id} recalcula e continua ${value}`,
  }),
  reuse: (id: string, value: StepTextValue) => ({
    label: `${id} ✓`,
    title: `${id} reaproveita ${value}`,
  }),
  effectRun: (value: StepTextValue) => ({
    label: 'effect',
    title: `O effect roda: console.log('Total:', ${value})`,
  }),
  readCached: (id: string, value: StepTextValue) => ({
    label: `${id}()`,
    title: `${id}() devolve ${value} do cache`,
  }),
} satisfies Record<string, ReactivityStepText | ((...args: never[]) => ReactivityStepText)>;

export const REACTIVITY_STATUS_LABELS: Readonly<Record<ReactivityNodeStatus, string>> = {
  clean: 'limpo',
  dirty: 'sujo',
  unread: 'nunca lido',
  written: 'escrito',
  checking: 'verificando',
  recomputed: 'executado',
  reused: 'sem recálculo',
};

export const REACTIVITY_CODE_BLOCKS: readonly ReactivityCodeBlock[] = [
  {
    id: 'preco',
    signature: `preco = signal(${INITIAL_PRECO});`,
    descriptionComment: '// Fonte: só muda com set() ou update()',
    exampleLine: '',
    omitBraces: true,
  },
  {
    id: 'quantidade',
    signature: `quantidade = signal(${INITIAL_QUANTIDADE});`,
    descriptionComment: '// Fonte: só muda com set() ou update()',
    exampleLine: '',
    omitBraces: true,
  },
  {
    id: 'subtotal',
    signature: 'subtotal = computed(() =>',
    descriptionComment: '// Derivado, somente leitura',
    exampleLine: 'return this.preco() * this.quantidade();',
    closingBrace: '});',
  },
  {
    id: 'frete',
    signature: 'frete = linkedSignal<Frete>(() =>',
    descriptionComment: '// Derivado, mas aceita set() até a origem mudar',
    exampleLine: `return this.subtotal() >= ${FREE_SHIPPING_MIN} ? 'Grátis' : 'Padrão';`,
    closingBrace: '});',
  },
  {
    id: 'total',
    signature: 'total = computed(() =>',
    descriptionComment: `// ${Object.entries(SHIPPING_COST)
      .map(([option, cost]) => `${option} ${cost}`)
      .join(', ')}`,
    exampleLine: 'return this.subtotal() + CUSTO_FRETE[this.frete()];',
    closingBrace: '});',
  },
  {
    id: 'registro',
    signature: 'registro = effect(() =>',
    descriptionComment: '// Efeito colateral: consome o grafo, não produz valor',
    exampleLine: "console.log('Total:', this.total());",
    closingBrace: '});',
  },
  {
    id: 'parcela',
    signature: 'parcela = computed(() =>',
    descriptionComment: '// Ninguém lê: só calcula quando for chamado',
    exampleLine: 'return this.total() / 10;',
    closingBrace: '});',
  },
];
