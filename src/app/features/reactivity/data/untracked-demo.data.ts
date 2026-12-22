import { UntrackedPanel, UntrackedSourceId } from '../interfaces/untracked-demo.interface';

export const UNTRACKED_USERS: readonly string[] = ['Ana', 'Bruno', 'Carla'];
export const UNTRACKED_VISIBLE_LOGS = 3;

export const UNTRACKED_SOURCES: readonly UntrackedSourceId[] = ['currentUser', 'counter'];

/** Linha em que os dois trechos diferem. */
export const UNTRACKED_KEY_LINE = 3;

const effectCode = (counterRead: string): string => `effect(() => {
  const usuario = currentUser();
  const contador = ${counterRead};
  console.log(\`Usuário \${usuario}, contador \${contador}\`);
});`;

export const UNTRACKED_PANELS: readonly UntrackedPanel[] = [
  {
    id: 'tracked',
    title: 'Sem untracked',
    summary: 'Qualquer um dos dois faz o effect rodar.',
    notifiedBy: ['currentUser', 'counter'],
    code: effectCode('counter()'),
  },
  {
    id: 'untracked',
    title: 'Com untracked',
    summary: 'Só a troca de usuário faz o effect rodar.',
    notifiedBy: ['currentUser'],
    code: effectCode('untracked(counter)'),
  },
];

export const UNTRACKED_INITIAL_FEEDBACK =
  'Os dois effects já rodaram uma vez, ao abrir a tela. Clique em um botão e compare os dois lados.';

export const UNTRACKED_FEEDBACK: Readonly<Record<UntrackedSourceId, string>> = {
  currentUser:
    'O usuário mudou, então os dois lados registraram uma linha nova. Repare que o lado com untracked também mostra o contador atual: ele não perde o valor, só não é avisado quando ele muda.',
  counter:
    'O contador mudou. Sem untracked, o effect rodou à toa. Com untracked, ele ficou parado, porque só se importa com a troca de usuário.',
};

export const UNTRACKED_BLOCK_CODE = `effect(() => {
  const usuario = currentUser();

  untracked(() => {
    // Nada lido aqui dentro faz o effect rodar de novo
    loggingService.log(\`Usuário: \${usuario}\`);
  });
});`;
