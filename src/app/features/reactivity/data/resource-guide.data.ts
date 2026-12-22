import { CodeCase } from '../interfaces/reactivity-guide.interface';

/** Ana responde devagar e Bruno rápido: a resposta antiga chega por último. */
export const RACE_DELAYS_MS = { ana: 2500, bruno: 800 } as const;
export const RACE_SWITCH_MS = 400;

export const RACE_MANUAL_CODE = `effect(() => {
  buscarUsuario(this.id())
    .then((usuario) => this.usuario.set(usuario));
});`;

export const RACE_RESOURCE_CODE = `usuario = resource({
  params: () => this.id(),
  loader: ({ params: id, abortSignal }) =>
    buscarUsuario(id, abortSignal),
});`;

export const RESOURCE_DAILY_CASES: readonly CodeCase[] = [
  {
    title: 'Página de detalhe',
    fileName: 'produto.ts',
    description: 'O id vem da rota. Mudou o id, busca o novo produto.',
    right: `id = input.required<string>();

produto = resource({
  params: () => this.id(),
  loader: ({ params: id, abortSignal }) =>
    buscarProduto(id, abortSignal),
});`,
  },
  {
    title: 'Lista com busca e página',
    fileName: 'produtos.ts',
    description: 'Junte tudo o que influencia a busca em params. Qualquer mudança busca de novo.',
    right: `produtos = resource({
  params: () => ({
    busca: this.busca(),
    pagina: this.pagina(),
  }),
  loader: ({ params, abortSignal }) =>
    listarProdutos(params, abortSignal),
});`,
  },
  {
    title: 'Atualizar a lista depois de salvar',
    fileName: 'produtos.ts',
    description: 'Salve em um método comum e, no fim, peça a lista de novo.',
    right: `async salvar(produto: Produto) {
  await this.api.salvar(produto);
  this.produtos.reload();
}`,
  },
  {
    title: 'Se o projeto usa HttpClient',
    fileName: 'produto.ts',
    description:
      'O httpResource faz o mesmo com menos código e passa pelos seus interceptors, como o de login.',
    right: `produto = httpResource<Produto>(
  () => \`/api/produtos/\${this.id()}\`
);`,
  },
];

export const RESOURCE_MISTAKES: readonly CodeCase[] = [
  {
    title: 'Ler o valor sem conferir se existe',
    fileName: 'perfil.html',
    description:
      'Durante a primeira busca, value() ainda é undefined. Se a busca falhou, ler value() dá erro.',
    wrong: `<p>{{ usuario.value()!.nome }}</p>`,
    right: `@if (usuario.hasValue()) {
  <p>{{ usuario.value().nome }}</p>
}`,
  },
  {
    title: 'Ler o signal dentro do loader',
    fileName: 'perfil.ts',
    description: 'O resource só acompanha o que está em params. Lido no loader, o id não conta.',
    wrong: `usuario = resource({
  loader: () => buscarUsuario(this.id()),
}); // busca só uma vez`,
    right: `usuario = resource({
  params: () => this.id(),
  loader: ({ params: id }) => buscarUsuario(id),
});`,
  },
  {
    title: 'Esquecer de repassar o abortSignal',
    fileName: 'perfil.ts',
    description:
      'A tela continua certa, porque a resposta antiga é ignorada. Mas o pedido segue gastando internet e servidor.',
    wrong: `loader: ({ params: id }) =>
  fetch(\`/api/usuarios/\${id}\`)
    .then((r) => r.json()),`,
    right: `loader: ({ params: id, abortSignal }) =>
  fetch(\`/api/usuarios/\${id}\`, { signal: abortSignal })
    .then((r) => r.json()),`,
  },
  {
    title: 'Achar que o fetch falha com erro 404',
    fileName: 'api.ts',
    description:
      'Para o fetch, "não encontrado" também é uma resposta. Sem conferir, o resource mostra sucesso com dados errados.',
    wrong: `const resposta = await fetch(url);
return resposta.json();`,
    right: `const resposta = await fetch(url);
if (!resposta.ok) {
  throw new Error('Não encontrado');
}
return resposta.json();`,
  },
];
