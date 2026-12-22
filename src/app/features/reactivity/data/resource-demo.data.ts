import {
  DemoUser,
  ResourceRequestOutcome,
  ResourceStatusCopy,
  ResourceUserOption,
} from '../interfaces/resource-demo.interface';

/** Lento de propósito, para dar tempo de trocar de usuário no meio da busca. */
export const FAKE_API_DELAY_MS = 2000;
export const RESOURCE_VISIBLE_REQUESTS = 4;

export const DEMO_USERS: Readonly<Partial<Record<string, DemoUser>>> = {
  ana: { name: 'Ana Souza', role: 'Designer' },
  bruno: { name: 'Bruno Lima', role: 'Desenvolvedor' },
};

export const EDITED_USER: DemoUser = { name: 'Nome editado na tela', role: 'Sem ir ao servidor' };

export const RESOURCE_USER_OPTIONS: readonly ResourceUserOption[] = [
  { userId: undefined, label: 'Ninguém' },
  { userId: 'ana', label: 'Ana' },
  { userId: 'bruno', label: 'Bruno' },
  { userId: 'zeca', label: 'Zeca (não existe)' },
];

export const RESOURCE_STATUSES: readonly ResourceStatusCopy[] = [
  {
    status: 'idle',
    accent: 'info',
    loader: 'parado',
    meaning: 'Nada para buscar',
    explanation:
      'Ninguém foi escolhido, então não há o que buscar. Clique em Ana para fazer o primeiro pedido.',
  },
  {
    status: 'loading',
    accent: 'warning',
    loader: 'buscando…',
    meaning: 'Primeira busca deste usuário',
    explanation:
      'O usuário mudou e a busca começou sozinha. Experimente escolher outra pessoa agora: o pedido atual é cancelado e só o último vale. Com "Ninguém" é diferente: o pedido vai até o fim, mas a resposta é ignorada.',
  },
  {
    status: 'resolved',
    accent: 'success',
    loader: 'respondeu',
    meaning: 'A resposta chegou',
    explanation:
      'A resposta chegou e a tela se atualizou. Você não precisou guardar o resultado à mão nem controlar um "carregando".',
  },
  {
    status: 'reloading',
    accent: 'warning',
    loader: 'buscando de novo…',
    meaning: 'Buscando o mesmo usuário outra vez',
    explanation:
      'É o mesmo usuário, só que buscado de novo. Se já havia um valor, ele continua na tela até a nova resposta chegar.',
  },
  {
    status: 'error',
    accent: 'error',
    loader: 'falhou',
    meaning: 'A busca deu errado',
    explanation:
      'O servidor não encontrou esse usuário. Aqui, ler value() também dá erro. Por isso, confira hasValue() antes.',
  },
  {
    status: 'local',
    accent: 'purple',
    loader: 'não participou',
    meaning: 'Valor trocado na tela',
    explanation:
      'O valor foi trocado direto na tela, sem nenhum pedido. Ele vale até você recarregar ou escolher outro usuário.',
  },
];

/** Substitui a explicação de `reloading` quando a busca anterior falhou: não há valor para manter. */
export const RESOURCE_RETRY_EXPLANATION =
  'A busca anterior falhou, então não há valor antigo para mostrar. A tela fica em "Carregando…" até a nova resposta chegar.';

export const RESOURCE_OUTCOME_LABELS: Readonly<Record<ResourceRequestOutcome, string>> = {
  pending: 'em andamento',
  done: 'respondido',
  failed: 'falhou',
  cancelled: 'cancelado',
};

export const RESOURCE_CLASS_CODE = `userId = signal<string | undefined>(undefined);

usuario = resource({
  // 1. O que buscar. Mudou? Busca de novo.
  params: () => this.userId(),

  // 2. Como buscar. O abortSignal cancela o pedido antigo.
  loader: async ({ params: id, abortSignal }) => {
    const resposta = await fetch(\`/api/usuarios/\${id}\`, {
      signal: abortSignal,
    });
    if (!resposta.ok) {
      throw new Error('Usuário não encontrado');
    }
    return resposta.json() as Promise<Usuario>;
  },
});`;

export const RESOURCE_TEMPLATE_CODE = `@if (usuario.hasValue()) {
  <p>{{ usuario.value().name }}</p>
} @else if (usuario.isLoading()) {
  <p>Carregando…</p>
} @else if (usuario.error()) {
  <p>Não deu para carregar.</p>
}`;
