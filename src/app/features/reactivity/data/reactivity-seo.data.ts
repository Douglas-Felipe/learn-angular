import { SeoMetadata } from '../../../core/seo/interfaces/seo.interface';

export const REACTIVITY_SIGNALS_SEO: SeoMetadata = {
  title: 'Signal, computed e linkedSignal no Angular: Exemplos e Bugs',
  description:
    'Aprenda signal, computed e linkedSignal com exemplos do dia a dia, veja por que a tela às vezes não atualiza e como funciona o grafo de reatividade do Angular.',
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
      question: 'Por que a tela não atualiza quando altero um objeto dentro do signal?',
      answer:
        'Porque o signal compara o valor antigo e o novo com Object.is. Se você altera um campo e devolve o mesmo objeto, ele entende que nada mudou. Crie um objeto novo ao alterar. Para mudar a regra de comparação, use a opção equal.',
    },
    {
      question: 'Por que meu computed não executa?',
      answer:
        'Porque ele é lazy: a função só roda quando alguém lê o valor, como um template, um effect ou uma chamada direta. Depois disso, o resultado fica em cache até uma dependência mudar.',
    },
  ],
};

export const REACTIVITY_RESOURCE_SEO: SeoMetadata = {
  title: 'Resource no Angular: Dados Assíncronos com Signals',
  description:
    'Veja na prática como o resource do Angular busca dados com signals: carregamento, erro, cancelamento de pedidos antigos e recarga, passo a passo.',
  faq: [
    {
      question: 'O que é o resource no Angular?',
      answer:
        'É uma forma de buscar dados que demoram a chegar usando signals. Você informa o que buscar (params) e como buscar (loader), e ele expõe o valor, o erro e o carregamento como signals.',
    },
    {
      question: 'O que acontece se o usuário mudar durante a busca?',
      answer:
        'O resource avisa que o pedido anterior foi cancelado, pelo abortSignal, e usa apenas a resposta do pedido mais recente. Para interromper a requisição de fato, repasse o abortSignal ao fetch.',
    },
    {
      question: 'Posso usar resource para salvar dados?',
      answer:
        'Não é recomendado. O resource foi feito para leitura e pode cancelar um pedido em andamento, o que poderia interromper um salvamento.',
    },
  ],
};

export const REACTIVITY_SUMMARY_SEO: SeoMetadata = {
  title: 'Reatividade no Angular: signal, effect, linkedSignal e resource',
  description:
    'Entenda a reatividade do Angular sem complicação: o que fazem signal, computed, linkedSignal, effect e resource, e quando usar cada um.',
  faq: [
    {
      question: 'O que é reatividade no Angular?',
      answer:
        'É a tela acompanhar os dados sozinha. Você muda um signal, e tudo que usa aquele valor se atualiza, como a soma de uma planilha.',
    },
    {
      question: 'Quando usar signal, computed, linkedSignal, effect ou resource?',
      answer:
        'Use signal para guardar um valor, computed para calcular a partir de outros, linkedSignal para um valor calculado que a pessoa pode trocar, effect para agir fora dos signals e resource para buscar dados.',
    },
  ],
};

export const REACTIVITY_EFFECT_SEO: SeoMetadata = {
  title: 'Effect no Angular: Quando Usar, untracked e Erros Comuns',
  description:
    'Veja quando usar effect no Angular, com exemplos do dia a dia, limpeza com onCleanup, leitura com untracked e os erros mais comuns, como calcular valores nele.',
  faq: [
    {
      question: 'Quando usar effect no Angular?',
      answer:
        'Use effect para efeitos colaterais, como logs, gravação em localStorage ou integração com bibliotecas que não conhecem signals. Para derivar estado, prefira computed ou linkedSignal.',
    },
    {
      question: 'Por que meu effect não roda quando o signal muda?',
      answer:
        'Provavelmente o signal foi lido depois de um await, ou só é lido dentro de um if cuja condição não é um signal. O effect só acompanha os signals lidos na última execução, antes de qualquer espera. Leia o signal antes do await e use signals também nas condições.',
    },
    {
      question: 'Para que serve o untracked no Angular?',
      answer:
        'Para ler um signal dentro de um effect sem que ele passe a rodar quando esse signal mudar. O valor lido é sempre o atual.',
    },
  ],
};
