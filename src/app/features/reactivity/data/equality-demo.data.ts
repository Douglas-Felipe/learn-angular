import { EqualityCase, EqualityExample, EqualityUser } from '../interfaces/equality-demo.interface';

export const EQUALITY_INITIAL_USER: Readonly<EqualityUser> = { nome: 'Ana', pontos: 100 };
export const EQUALITY_POINTS_STEP = 10;

export const EQUALITY_EXAMPLES: readonly EqualityExample[] = [
  { code: 'Object.is(10, 10)', result: true, reason: 'Mesmo número' },
  { code: 'Object.is(ana, ana)', result: true, reason: 'É o mesmo objeto, mesmo que mude por dentro' },
  {
    code: "Object.is({ nome: 'Ana' }, { nome: 'Ana' })",
    result: false,
    reason: 'Conteúdo igual, mas são dois objetos',
  },
];

const USER_CODE = "usuario = signal({ nome: 'Ana', pontos: 100 });";
const ADD_POINTS_CODE = `usuario.update((u) => ({ ...u, pontos: u.pontos + ${EQUALITY_POINTS_STEP} }));`;
const SAVE_CODE = 'usuario.set({ ...usuario() });';
const FULL_EQUAL_CODE = `usuario = signal({ nome: 'Ana', pontos: 100 }, {
  equal: (a, b) =>
    a.nome === b.nome && a.pontos === b.pontos,
});`;

export const EQUALITY_CASES: readonly EqualityCase[] = [
  {
    id: 'mutation',
    label: 'Bug 1: a tela não atualiza',
    description:
      'Você muda um campo dentro do objeto e devolve o mesmo objeto. Para o signal, nada mudou.',
    actionLabel: `Somar ${EQUALITY_POINTS_STEP} pontos`,
    panels: [
      {
        kind: 'bug',
        title: 'Alterando o mesmo objeto',
        code: `${USER_CODE}

usuario.update((u) => {
  u.pontos += ${EQUALITY_POINTS_STEP};
  return u; // o mesmo objeto
});`,
        verdict:
          'Os pontos mudaram dentro do signal, mas a tela não foi avisada e mostra o valor antigo. Um equal que compara os campos não resolve, porque o antes e o depois são o mesmo objeto. Crie um objeto novo.',
      },
      {
        kind: 'fixed',
        title: 'Criando um objeto novo',
        code: `${USER_CODE}

${ADD_POINTS_CODE}`,
        verdict: 'É um objeto novo, então o signal percebe a mudança e avisa a tela.',
      },
    ],
  },
  {
    id: 'same-content',
    label: 'Bug 2: atualiza à toa',
    description:
      'Você salva um objeto novo com exatamente os mesmos dados. Para o signal, é outro valor.',
    actionLabel: 'Salvar sem mudar nada',
    panels: [
      {
        kind: 'bug',
        title: 'Comparação padrão',
        code: `${USER_CODE}

${SAVE_CODE}`,
        verdict:
          'Nenhum dado mudou, mas todos foram avisados. Se um effect salvasse no servidor, faria um pedido desnecessário.',
      },
      {
        kind: 'fixed',
        title: 'Com equal comparando os campos',
        code: `${FULL_EQUAL_CODE}

${SAVE_CODE}`,
        verdict: 'O equal viu que nome e pontos são iguais, então ninguém é avisado.',
      },
    ],
  },
  {
    id: 'incomplete-equal',
    label: 'Bug 3: equal incompleto',
    description:
      'Você escreve o próprio equal, mas esquece um campo. As mudanças nesse campo são ignoradas.',
    actionLabel: `Somar ${EQUALITY_POINTS_STEP} pontos`,
    panels: [
      {
        kind: 'bug',
        title: 'equal só olha o nome',
        code: `usuario = signal({ nome: 'Ana', pontos: 100 }, {
  equal: (a, b) => a.nome === b.nome, // e os pontos?
});

${ADD_POINTS_CODE}`,
        verdict:
          'O nome é o mesmo, então o signal considerou tudo igual e descartou o valor novo. Os pontos se perderam.',
      },
      {
        kind: 'fixed',
        title: 'equal olha todos os campos',
        code: `${FULL_EQUAL_CODE}

${ADD_POINTS_CODE}`,
        verdict: 'O equal percebeu a diferença nos pontos, guardou o valor novo e avisou a tela.',
      },
    ],
  },
];
