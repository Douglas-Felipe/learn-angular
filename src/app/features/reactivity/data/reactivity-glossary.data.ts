import { ReactivityTermEntry, ReactivityTermId } from '../interfaces/reactivity.interface';

export const REACTIVITY_GLOSSARY: Readonly<Record<ReactivityTermId, ReactivityTermEntry>> = {
  push: {
    label: 'push',
    title: 'Push (notificação)',
    description:
      'Quando um signal muda, ele avisa os consumidores vivos que eles podem estar desatualizados. Só o aviso trafega, nunca o valor.',
  },
  pull: {
    label: 'pull',
    title: 'Pull (avaliação)',
    description:
      'Quando alguém lê um valor, o nó confere a versão das dependências e só recalcula se alguma mudou de fato.',
  },
  lazy: {
    label: 'lazy',
    title: 'Avaliação lazy',
    description:
      'Um computed não roda ao ser criado. A função executa na primeira leitura e o resultado fica em cache.',
  },
  glitchFree: {
    label: 'glitch-free',
    title: 'Glitch-free (sem estados intermediários)',
    description:
      'Como o push termina antes de qualquer cálculo, nenhum consumidor enxerga uma mistura de valores novos e antigos.',
  },
};
