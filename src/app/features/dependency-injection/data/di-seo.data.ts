import { SeoMetadata } from '../../../core/seo/interfaces/seo.interface';

export const DI_SUMMARY_SEO: SeoMetadata = {
  title: 'Injeção de Dependências no Angular: Guia com inject() e @Service',
  description:
    'Aprenda como funciona a injeção de dependências no Angular: tokens, providers, inject(), @Service() vs @Injectable() e erros como NG0201, com exemplos práticos.',
  faq: [
    {
      question: 'Como funciona a injeção de dependências no Angular?',
      answer:
        'Em vez de criar dependências com new, o componente pede um token com inject(). O Angular procura um provider para esse token na hierarquia de injetores e entrega a instância existente ou cria uma nova.',
    },
    {
      question: 'Qual a diferença entre @Service() e @Injectable() no Angular v22?',
      answer:
        'O @Service() é a forma enxuta de declarar um serviço no Angular v22 e, por padrão, já o registra no injetor raiz. O @Injectable() continua suportado e exige providedIn: "root" ou providers explícitos para ter o mesmo efeito.',
    },
    {
      question: 'Quando usar inject() em vez do constructor?',
      answer:
        'O inject() funciona em qualquer contexto de injeção (campos da classe, funções de factory, guards) e evita herança verbosa de construtores. Em componentes novos, é o estilo recomendado.',
    },
    {
      question: 'O que significa o erro NG0201 no Angular?',
      answer:
        'NG0201 indica que nenhum provider foi encontrado para o token solicitado. Registre o serviço com @Service(), providedIn: "root" ou providers, ou use optional: true para receber null em vez do erro.',
    },
    {
      question: 'Quais são os tipos de provider no Angular?',
      answer:
        'useClass instancia uma classe, useValue entrega um valor pronto, useFactory executa uma função para criar o valor e useExisting cria um apelido para outro token.',
    },
  ],
};

export const DI_TREE_SEO: SeoMetadata = {
  title: 'Árvore de Injetores do Angular: self, skipSelf, host e optional',
  description:
    'Explore a hierarquia ElementInjector, EnvironmentInjector e NullInjector e veja como self, skipSelf, host e optional mudam a resolução de dependências e o NG0201.',
  faq: [
    {
      question: 'Como o Angular resolve uma dependência na árvore de injetores?',
      answer:
        'Ele procura o provider no ElementInjector do próprio elemento, sobe pelos elementos pais e depois consulta os EnvironmentInjectors. Se nada for encontrado, o NullInjector lança NG0201.',
    },
    {
      question: 'Para que servem self, skipSelf, host e optional no inject()?',
      answer:
        'self limita a busca ao próprio elemento; skipSelf ignora o próprio elemento e começa pelo pai; host limita a busca ao host do componente; optional devolve null em vez de lançar NG0201.',
    },
    {
      question: 'Qual a diferença entre providers e viewProviders?',
      answer:
        'Providers de um componente ficam visíveis para sua view e para o conteúdo projetado. Os viewProviders ficam visíveis somente para a view do componente, não para o conteúdo projetado.',
    },
  ],
};
