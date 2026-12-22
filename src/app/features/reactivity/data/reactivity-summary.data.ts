import { REACTIVITY_PATHS } from '@routing';
import { ReactivityChoice, ReactivityConcept } from '../interfaces/reactivity-guide.interface';

export const REACTIVITY_CONCEPTS: readonly ReactivityConcept[] = [
  {
    name: 'signal',
    accent: 'purple',
    tagline: 'Guarda um valor',
    description:
      'Como o placar de um jogo: quando o número muda, todo mundo que está olhando fica sabendo.',
    code: 'quantidade = signal(1);\nquantidade.set(2);',
    route: REACTIVITY_PATHS.signals,
    linkLabel: 'Ver signals',
  },
  {
    name: 'computed',
    accent: 'info',
    tagline: 'Calcula a partir de outros',
    description:
      'Como a célula de soma de uma planilha: você escreve a conta uma vez e o resultado acompanha os números.',
    code: 'total = computed(\n  () => preco() * quantidade()\n);',
    route: REACTIVITY_PATHS.signals,
    linkLabel: 'Ver signals',
  },
  {
    name: 'linkedSignal',
    accent: 'success',
    tagline: 'Tem um padrão, mas aceita escolha',
    description:
      'Como o tamanho sugerido em uma loja: você pode trocar, mas ele volta para a sugestão se mudar de produto.',
    code: 'tamanho = linkedSignal(\n  () => produto().tamanhos[0]\n);',
    route: REACTIVITY_PATHS.signals,
    linkLabel: 'Ver linkedSignal',
  },
  {
    name: 'effect',
    accent: 'warning',
    tagline: 'Faz algo fora da tela',
    description:
      'Como um alarme: quando algo muda, ele dispara uma ação, como salvar no navegador ou registrar um log.',
    code: "effect(() =>\n  localStorage.setItem(\n    'tema', tema()\n  )\n);",
    route: REACTIVITY_PATHS.effect,
    linkLabel: 'Ver effect',
  },
  {
    name: 'resource',
    accent: 'error',
    tagline: 'Busca dados que demoram',
    description:
      'Como um pedido no restaurante: você acompanha se está a caminho, se chegou ou se deu problema.',
    code: 'usuario = resource({\n  params: () => id(),\n  loader: buscarUsuario,\n});',
    route: REACTIVITY_PATHS.resource,
    linkLabel: 'Ver resource',
  },
];

export const REACTIVITY_FLOW: readonly { readonly title: string; readonly text: string }[] = [
  { title: '1. Algo acontece', text: 'A pessoa clica, digita ou troca de página.' },
  { title: '2. O signal muda', text: 'Você grava o valor novo com set() ou update().' },
  { title: '3. O resto acompanha', text: 'computed, linkedSignal e resource se ajustam sozinhos.' },
  { title: '4. A tela atualiza', text: 'Só o que usa aquele valor. Os effects rodam junto.' },
];

export const REACTIVITY_CHOICES: readonly ReactivityChoice[] = [
  { need: 'Guardar algo que muda', use: 'signal', example: 'Menu aberto, texto digitado' },
  { need: 'Calcular a partir de outro valor', use: 'computed', example: 'Total do carrinho' },
  {
    need: 'Ter um valor inicial que a pessoa pode trocar',
    use: 'linkedSignal',
    example: 'Tamanho do produto, frete',
  },
  { need: 'Avisar algo fora do Angular', use: 'effect', example: 'localStorage, gráfico, log' },
  { need: 'Buscar dados no servidor', use: 'resource', example: 'Perfil, lista de produtos' },
];
