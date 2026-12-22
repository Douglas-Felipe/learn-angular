import { CodeCase } from '../interfaces/reactivity-guide.interface';

export const DRAFT_SAVE_DELAY_MS = 800;

export const DRAFT_LEAKY_CODE = `effect(() => {
  const texto = this.texto();
  setTimeout(() => salvar(texto), ${DRAFT_SAVE_DELAY_MS});
});`;

export const DRAFT_CLEAN_CODE = `effect((onCleanup) => {
  const texto = this.texto();
  const timer = setTimeout(() => salvar(texto), ${DRAFT_SAVE_DELAY_MS});
  onCleanup(() => clearTimeout(timer));
});`;

export const EFFECT_DAILY_CASES: readonly CodeCase[] = [
  {
    title: 'Lembrar o tema escolhido',
    fileName: 'tema.ts',
    description: 'Grava no navegador sempre que o tema mudar.',
    right: `effect(() => {
  localStorage.setItem('tema', this.tema());
});`,
  },
  {
    title: 'Mostrar mensagens não lidas na aba',
    fileName: 'mensagens.ts',
    description: 'O título da aba fica fora do template, então um effect o atualiza.',
    right: `private readonly title = inject(Title);

constructor() {
  effect(() => {
    this.title.setTitle(\`(\${this.naoLidas()}) Mensagens\`);
  });
}`,
  },
  {
    title: 'Atualizar um gráfico de outra biblioteca',
    fileName: 'vendas.ts',
    description: 'A biblioteca não conhece signals, então o effect faz a ponte.',
    right: `effect(() => {
  this.grafico.atualizar(this.vendas());
});`,
  },
  {
    title: 'Registrar o que a pessoa buscou',
    fileName: 'busca.ts',
    description: 'Envia o termo para uma ferramenta de métricas a cada busca.',
    right: `effect(() => {
  const termo = this.busca();
  untracked(() => {
    this.metricas.registrar('busca', termo);
  });
});`,
  },
];

export const EFFECT_MISTAKES: readonly CodeCase[] = [
  {
    title: 'Usar effect para fazer conta',
    fileName: 'carrinho.ts',
    description:
      'É a confusão mais comum. O effect roda depois, e o total pode ficar desatualizado por um instante. Para calcular, use computed.',
    wrong: `total = signal(0);

effect(() => {
  this.total.set(this.preco() * this.quantidade());
});`,
    right: `total = computed(() =>
  this.preco() * this.quantidade()
);`,
  },
  {
    title: 'Ler o signal depois de um await',
    fileName: 'grafico.ts',
    description:
      'O effect só percebe o que foi lido antes da primeira espera. O que vem depois não faz ele rodar de novo.',
    wrong: `effect(async () => {
  const dados = await buscarDados();
  desenhar(dados, this.tema()); // não acompanha
});`,
    right: `effect(async () => {
  const tema = this.tema(); // acompanha
  const dados = await buscarDados();
  desenhar(dados, tema);
});`,
  },
  {
    title: 'Usar no if um valor que não é signal',
    fileName: 'aviso.ts',
    description:
      'O effect não percebe a mudança de uma propriedade comum. Se ela começa em false, nenhum signal é lido e ele nunca mais roda.',
    wrong: `ativo = false; // propriedade comum

effect(() => {
  if (this.ativo) {
    console.log(this.mensagem());
  }
});`,
    right: `ativo = signal(false);

effect(() => {
  if (this.ativo()) { // acompanha
    console.log(this.mensagem());
  }
});`,
  },
  {
    title: 'Alterar o mesmo signal que ele lê',
    fileName: 'visitas.ts',
    description:
      'Cada gravação faz o effect rodar de novo, que grava de novo, até o Angular interromper com erro. Altere o valor na ação que causou a mudança.',
    wrong: `effect(() => {
  this.visitas.set(this.visitas() + 1);
});`,
    right: `abrirPagina() {
  this.visitas.update((visitas) => visitas + 1);
}`,
  },
  {
    title: 'Criar o effect no lugar errado',
    fileName: 'perfil.ts',
    description:
      'O Angular precisa saber quando encerrar o effect. No ngOnInit ou em um clique, ele não sabe e dá o erro NG0203.',
    wrong: `ngOnInit() {
  effect(() => console.log(this.nome()));
}`,
    right: `constructor() {
  effect(() => console.log(this.nome()));
}`,
  },
  {
    title: 'Esperar uma execução para cada set()',
    fileName: 'perfil.ts',
    description:
      'O effect não roda na hora. Ele espera o código terminar e roda uma vez, só com o último valor.',
    wrong: `this.nome.set('Ana');
this.nome.set('Bruno');
// Esperado: log de Ana e log de Bruno
// Real: só o log de Bruno`,
    right: `trocarNome(nome: string) {
  this.nome.set(nome);
  this.historico.registrar(nome); // toda troca conta
}`,
  },
];
