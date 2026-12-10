import { SeoMetadata } from '../../../core/seo/interfaces/seo.interface';

export const CD_SUMMARY_SEO: SeoMetadata = {
  title: 'Detecção de Mudanças no Angular: Como Funciona (OnPush)',
  description:
    'Entenda como o Angular detecta mudanças e atualiza a tela: Default vs OnPush, Zone.js vs zoneless com Signals e os erros mais comuns, com analogias e laboratório.',
  faq: [
    {
      question: 'O que é detecção de mudanças (change detection) no Angular?',
      answer:
        'É o mecanismo que compara o estado dos componentes com o que está no DOM e atualiza apenas o que mudou. Ele percorre a árvore de componentes a partir da raiz, avaliando os bindings de cada template.',
    },
    {
      question: 'Qual a diferença entre ChangeDetectionStrategy Default e OnPush?',
      answer:
        'No Default o componente é verificado em toda passada de detecção. No OnPush ele só é verificado quando um input muda por referência, quando um evento do próprio template dispara, quando um signal lido no template muda ou quando markForCheck() é chamado.',
    },
    {
      question: 'Quando um componente OnPush é atualizado?',
      answer:
        'Quando recebe uma nova referência em um input, quando um evento do template ou de um filho é emitido, quando um signal lido no template é alterado, quando o async pipe emite um novo valor ou quando você marca a view manualmente com markForCheck().',
    },
    {
      question: 'Por que mutar um objeto não atualiza meu componente OnPush?',
      answer:
        'Porque o OnPush compara a referência do input. Alterar uma propriedade do mesmo objeto não muda a referência, então o Angular não revisita o componente. Crie um novo objeto ou use signals para que a mudança seja notificada.',
    },
  ],
};

export const CD_ZONE_JS_SEO: SeoMetadata = {
  title: 'Zone.js e Detecção de Mudanças no Angular: Passo a Passo',
  description:
    'Veja em câmera lenta como o Zone.js intercepta eventos, timers e requisições para disparar a detecção de mudanças do Angular, e como OnPush reduz o trabalho.',
  faq: [
    {
      question: 'Para que serve o Zone.js no Angular?',
      answer:
        'O Zone.js envolve APIs assíncronas do navegador (eventos, setTimeout, Promises, requisições) e avisa o Angular quando uma tarefa termina. Com esse aviso, o framework dispara a detecção de mudanças sem que você precise pedir.',
    },
    {
      question: 'Por que o Zone.js pode deixar a aplicação lenta?',
      answer:
        'Qualquer evento assíncrono, mesmo irrelevante para a tela, pode disparar uma passada completa pela árvore de componentes. Usar OnPush e signals reduz quantos componentes são revisitados a cada passada.',
    },
    {
      question: 'Como o OnPush ajuda quando o Zone.js está ativo?',
      answer:
        'O Zone.js continua avisando o Angular, mas componentes OnPush limpos são ignorados junto com toda a sua subárvore, até que um input, evento ou signal os marque como sujos.',
    },
  ],
};

export const CD_ZONELESS_SEO: SeoMetadata = {
  title: 'Angular Zoneless com Signals: Como Funciona Passo a Passo',
  description:
    'Veja como o Angular detecta mudanças sem Zone.js: signals, eventos de template e markForCheck agendam a atualização apenas dos componentes realmente afetados.',
  faq: [
    {
      question: 'O que é Angular zoneless?',
      answer:
        'É o modo em que o Angular não depende do Zone.js para saber quando atualizar a tela. A detecção é agendada por notificações explícitas: signals lidos em templates, eventos do template, markForCheck(), o async pipe e outras APIs integradas ao framework.',
    },
    {
      question: 'Como ativar o modo zoneless no Angular?',
      answer:
        'Registre provideZonelessChangeDetection() nos providers da aplicação e remova o Zone.js dos polyfills. Nas versões recentes, projetos novos já nascem sem Zone.js.',
    },
    {
      question: 'Por que signals combinam com zoneless?',
      answer:
        'Ao ler um signal no template, o Angular sabe exatamente qual view depende dele. Quando o valor muda, só essa view é marcada para atualização, sem precisar interceptar eventos assíncronos globalmente.',
    },
  ],
};
