import { CodeCase, ShopProduct } from '../interfaces/reactivity-guide.interface';

export const FILTER_PRODUCTS: readonly string[] = [
  'Camiseta branca',
  'Camiseta preta',
  'Calça jeans',
  'Moletom cinza',
  'Tênis branco',
];

export const FILTER_CODE = `busca = signal('');

resultado = computed(() => {
  const termo = this.busca().toLowerCase();
  return produtos.filter((nome) =>
    nome.toLowerCase().includes(termo)
  );
});`;

export const SHOP_PRODUCTS: readonly ShopProduct[] = [
  { name: 'Camiseta', sizes: ['P', 'M', 'G'] },
  { name: 'Moletom', sizes: ['M', 'G', 'GG'] },
  { name: 'Tênis', sizes: ['38', '39', '40'] },
];

export const SIZE_SIGNAL_CODE = `tamanho = signal('P');
// Trocou de produto? Continua 'P'.`;

export const SIZE_LINKED_CODE = `tamanho = linkedSignal<Produto, string>({
  source: this.produto,
  computation: (produto, anterior) =>
    // Mantém a escolha se ela ainda existir
    produto.tamanhos.find((t) => t === anterior?.value)
      ?? produto.tamanhos[0],
});`;

export const SIGNALS_DAILY_CASES: readonly CodeCase[] = [
  {
    title: 'Abrir e fechar um menu',
    fileName: 'menu.ts',
    description: 'update() recebe o valor atual e devolve o próximo.',
    right: `aberto = signal(false);

alternar() {
  this.aberto.update((aberto) => !aberto);
}`,
  },
  {
    title: 'Total do carrinho',
    fileName: 'carrinho.ts',
    description: 'O total se ajusta sozinho quando um item entra, sai ou muda.',
    right: `itens = signal<Item[]>([]);

total = computed(() =>
  this.itens().reduce(
    (soma, item) => soma + item.preco, 0
  )
);`,
  },
  {
    title: 'Adicionar e remover de uma lista',
    fileName: 'carrinho.ts',
    description: 'Sempre devolva uma lista nova, sem alterar a antiga.',
    right: `adicionar(item: Item) {
  this.itens.update((itens) => [...itens, item]);
}

remover(id: number) {
  this.itens.update((itens) =>
    itens.filter((item) => item.id !== id)
  );
}`,
  },
  {
    title: 'Campo de edição já preenchido',
    fileName: 'editar-usuario.ts',
    description:
      'Começa com o nome do usuário, aceita edição e volta ao original se o usuário mudar.',
    right: `usuario = input.required<Usuario>();

nome = linkedSignal(() => this.usuario().nome);`,
  },
];

export const SIGNALS_MISTAKES: readonly CodeCase[] = [
  {
    title: 'Esquecer os parênteses',
    fileName: 'cabecalho.ts',
    description:
      'Sem (), você testa o signal, e não o valor dentro dele. O signal sempre existe, então a condição é sempre verdadeira.',
    wrong: `if (this.logado) {
  // entra aqui até com logado = false
}`,
    right: `if (this.logado()) {
  // só entra quando for true
}`,
  },
  {
    title: 'Ler uma vez e achar que acompanha',
    fileName: 'saudacao.ts',
    description:
      'Ao ler o signal direto na propriedade, você guarda uma cópia do valor daquele momento.',
    wrong: `nome = signal('Ana');
saudacao = 'Olá, ' + this.nome();
// Continua "Olá, Ana" para sempre`,
    right: `nome = signal('Ana');
saudacao = computed(() => 'Olá, ' + this.nome());`,
  },
  {
    title: 'Tentar gravar em um computed',
    fileName: 'entrega.ts',
    description:
      'O computed só faz a conta, não aceita set(). Se a pessoa também pode escolher o valor, use linkedSignal.',
    wrong: `frete = computed(() => this.fretes()[0]);

this.frete.set(expresso); // erro ao compilar`,
    right: `frete = linkedSignal(() => this.fretes()[0]);

this.frete.set(expresso); // funciona`,
  },
  {
    title: 'Buscar dados dentro de um computed',
    fileName: 'perfil.ts',
    description:
      'O computed não espera a resposta: ele entrega uma Promise, e não os dados. Para isso existe o resource.',
    wrong: `usuario = computed(async () =>
  buscarUsuario(this.id())
); // usuario() é uma Promise`,
    right: `usuario = resource({
  params: () => this.id(),
  loader: ({ params: id }) => buscarUsuario(id),
});`,
  },
];
