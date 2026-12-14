import { SeoMetadata } from '../../../core/seo/interfaces/seo.interface';

export const HOME_SEO: SeoMetadata = {
  title: 'Learn Angular: aprenda Angular moderno visualmente, passo a passo',
  description:
    'Laboratório interativo e gratuito em português para entender o Angular por dentro: ciclo de vida, detecção de mudanças, renderização Ivy, injeção de dependências e Signals.',
  faq: [
    {
      question: 'O que é o Learn Angular?',
      answer:
        'É um laboratório interativo em português que desacelera o Angular para você ver, passo a passo, o que acontece por baixo dos panos: do estado em memória até o elemento pintado no navegador.',
    },
    {
      question: 'Quais assuntos do Angular posso aprender aqui?',
      answer:
        'Ciclo de vida de componentes (hooks), detecção de mudanças com Zone.js e zoneless, renderização do Angular Ivy (TView, LView e instruções ɵɵ), injeção de dependências com inject(), providers e a árvore de injetores, e o grafo de reatividade dos Signals (signal, computed, linkedSignal e effect).',
    },
    {
      question: 'O conteúdo é atualizado para o Angular mais recente?',
      answer:
        'Sim. Os laboratórios usam Signals, componentes standalone, OnPush e as APIs do Angular v22, sempre apontando para a documentação oficial em angular.dev.',
    },
    {
      question: 'Preciso instalar algo para usar?',
      answer:
        'Não. Tudo roda direto no navegador: você avança, pausa e volta cada etapa para entender o comportamento real do framework.',
    },
  ],
};
