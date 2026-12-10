import { SeoMetadata } from '../../../core/seo/interfaces/seo.interface';

export const LIFE_CYCLE_SEO: SeoMetadata = {
  title: 'Ciclo de Vida do Angular: Como Funciona (Hooks em Ordem)',
  description:
    'Veja como funciona o ciclo de vida do Angular: a ordem de ngOnChanges, ngOnInit, ngAfterViewInit, ngOnDestroy e afterNextRender, passo a passo e interativo.',
  faq: [
    {
      question: 'Como funciona o ciclo de vida do Angular?',
      answer:
        'Todo componente passa por criação, atualização e destruição. O Angular instancia a classe (constructor), conecta os inputs (ngOnChanges), inicializa (ngOnInit), executa ngDoCheck e os hooks de conteúdo e de view a cada detecção de mudanças e, ao remover o componente, chama ngOnDestroy.',
    },
    {
      question: 'Qual é a ordem dos lifecycle hooks do Angular?',
      answer:
        'constructor → ngOnChanges (quando há inputs com binding) → ngOnInit → ngDoCheck → ngAfterContentInit → ngAfterContentChecked → ngAfterViewInit → ngAfterViewChecked → ngOnDestroy. Os callbacks afterNextRender e afterEveryRender rodam depois que o Angular termina de atualizar o DOM.',
    },
    {
      question: 'Qual a diferença entre constructor e ngOnInit no Angular?',
      answer:
        'O constructor roda ao instanciar a classe, antes de os inputs existirem; use-o para inject() e para inicializar campos. O ngOnInit roda depois da primeira definição dos inputs, então é o lugar da lógica que depende deles. Ler input.required() no constructor gera o erro NG0950.',
    },
    {
      question: 'Quando o ngOnChanges é chamado?',
      answer:
        'Somente quando há inputs com binding no template e o valor muda por referência. Mutações internas em um objeto não disparam o hook. Para reagir a mudanças de inputs baseados em signal, prefira computed(), linkedSignal() ou effect().',
    },
    {
      question: 'Para que serve o ngOnDestroy?',
      answer:
        'Para limpar o que o componente criou: cancelar subscriptions, timers e listeners. Uma alternativa moderna é registrar a limpeza com DestroyRef.onDestroy() ou usar takeUntilDestroyed() em streams RxJS.',
    },
    {
      question: 'O que são afterNextRender e afterEveryRender?',
      answer:
        'São callbacks executados após o Angular renderizar no DOM, apenas no navegador (não rodam no servidor). O afterNextRender dispara uma única vez; o afterEveryRender, a cada renderização. Use para medir elementos, acessar o DOM ou integrar bibliotecas de terceiros.',
    },
  ],
};
