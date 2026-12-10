import { SeoMetadata } from '../../../core/seo/interfaces/seo.interface';

export const RENDERING_SUMMARY_SEO: SeoMetadata = {
  title: 'Como o Angular Renderiza: Ivy, Templates e DOM Explicados',
  description:
    'Descubra como o Angular Ivy transforma templates em instruções ɵɵ, cria TView e LView e atualiza o DOM, do compilador AOT até o paint do navegador.',
  faq: [
    {
      question: 'Como o Angular transforma o template em DOM?',
      answer:
        'Em tempo de build, o compilador AOT converte cada template em uma função com instruções ɵɵ (como ɵɵelementStart e ɵɵtext). Ela roda em dois modos: criação (rf & 1), que monta os nós, e atualização (rf & 2), que reavalia os bindings.',
    },
    {
      question: 'O que é o Angular Ivy?',
      answer:
        'É o motor de renderização do Angular. Ele compila componentes em instruções locais e tree-shakable, o que gera bundles menores e torna o processo de renderização previsível.',
    },
    {
      question: 'Qual a diferença entre TView e LView?',
      answer:
        'O TView guarda a estrutura estática do template e é criado uma única vez, no firstCreatePass. A LView guarda os dados de cada instância do componente, como valores de bindings e referências aos nós do DOM.',
    },
    {
      question: 'Como funciona o tree shaking no Ivy?',
      answer:
        'Como cada recurso usado vira uma instrução ɵɵ importada de forma explícita, o bundler descarta o que a aplicação não utiliza. Por isso apps pequenos carregam pouco código do runtime do Angular.',
    },
  ],
};

export const RENDERING_IVY_CYCLE_SEO: SeoMetadata = {
  title: 'Ciclo de Renderização do Angular Ivy: LView, TView e ɵɵ',
  description:
    'Acompanhe passo a passo o ciclo do Angular Ivy: firstCreatePass, instruções ɵɵ, LView, LContainer, browser paint e callbacks afterNextRender e afterEveryRender.',
  faq: [
    {
      question: 'Quando o Angular atualiza o DOM?',
      answer:
        'Durante a detecção de mudanças, o Angular reavalia os bindings do template e escreve no DOM apenas os valores que mudaram. O navegador então executa o paint, e só depois rodam os callbacks afterNextRender e afterEveryRender.',
    },
    {
      question: 'O que é o firstCreatePass?',
      answer:
        'É a primeira execução da função de template de um componente. Nela o Angular cria o TView, a estrutura estática compartilhada por todas as instâncias; nas execuções seguintes o TView é reaproveitado.',
    },
    {
      question: 'O que é uma LContainer no Angular?',
      answer:
        'É a estrutura que representa pontos dinâmicos do template, como @if, @for e ng-template. Ela guarda as views embutidas criadas e destruídas em tempo de execução.',
    },
  ],
};
