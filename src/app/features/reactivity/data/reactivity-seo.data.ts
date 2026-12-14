import { SeoMetadata } from '../../../core/seo/interfaces/seo.interface';

export const REACTIVITY_SEO: SeoMetadata = {
  title: 'Signals no Angular: Como Funciona o Grafo de Reatividade',
  description:
    'Veja passo a passo como signal, computed, linkedSignal e effect formam o grafo push-pull do Angular, com avaliação lazy e sem recálculos duplicados.',
  faq: [
    {
      question: 'Como funcionam os Signals no Angular?',
      answer:
        'Um signal guarda um valor e registra quem o lê. Quando o valor muda, ele marca os consumidores como sujos (push). O recálculo só acontece depois, quando alguém lê o valor derivado (pull).',
    },
    {
      question: 'Qual a diferença entre computed e linkedSignal?',
      answer:
        'Os dois derivam valores de outros signals. O computed é somente leitura. O linkedSignal também aceita set() e update(), e volta ao valor derivado quando a origem muda.',
    },
    {
      question: 'Quando usar effect no Angular?',
      answer:
        'Use effect para efeitos colaterais, como logs, gravação em localStorage ou integração com bibliotecas que não conhecem signals. Para derivar estado, prefira computed ou linkedSignal.',
    },
    {
      question: 'Por que meu computed não executa?',
      answer:
        'Porque ele é lazy: a função só roda quando alguém lê o valor, como um template, um effect ou uma chamada direta. Depois disso, o resultado fica em cache até uma dependência mudar.',
    },
  ],
};
