---
name: linkedin-post
description: Use when o usuário pedir post, enquete, carrossel, ideias de conteúdo ou calendário para o LinkedIn sobre o Learn Angular, um módulo do site, uma feature recém-publicada ou um conceito de Angular abordado no projeto.
---

# Posts de LinkedIn do Learn Angular

Cada post ensina **uma** ideia de Angular que o laboratório mostra em câmera lenta. O leitor aprende algo mesmo sem clicar no link.

**Público:** devs Angular brasileiros, do júnior que decora hooks ao pleno que nunca abriu o runtime.
**Saída:** texto em pt-BR pronto para colar, entregue no chat. Quem publica é o usuário.

## Fluxo

1. **Escolha o tema.** Se o usuário não indicou um, use o módulo mais recente em `git log` e diga qual escolheu.
2. **Leia a fonte antes de escrever.** Tudo fica em `src/app/features/<modulo>/`:

   | Preciso de | Onde está |
   |---|---|
   | Dúvidas reais, ótimas para headline | `faq` em `data/*-seo.data.ts` |
   | Erros comuns, analogias, cenários | `data/*.data.ts` do módulo (ex.: `*-guide`, `*-summary`, `*-demo`, `*-tree`); em `life-cycle`, `utils/life-cycle.util.ts` |
   | Definição precisa dos termos | `data/*-glossary.data.ts` |
   | Comportamento comprovado | `utils/*.spec.ts` |
   | Bastidores para storytelling | `git log`, e `git show <hash>` para o detalhe |
   | Módulos prontos e futuros | `README.md` |

3. **Escolha um tipo** na tabela abaixo e escreva nas 5 partes.
4. **Passe pelo checklist** e entregue no formato final.

## As 5 partes

1. **Headline:** até 2 linhas curtas, com curiosidade, identificação ou reflexão. É o que aparece antes do "ver mais".
2. **Dado ou pergunta:** um número ou fato verificável, ou uma pergunta direta.
3. **Solução prática:** a explicação em passos curtos ou um trecho de código de até 6 linhas.
4. **Dica bônus:** um detalhe que o leitor aplica hoje.
5. **CTA:** uma única pergunta aberta, específica do tema, que o leitor responda pela própria experiência.

O link do laboratório entra entre a dica e o CTA, como convite para ver a ideia acontecendo.

## Tipos de post

| Tipo | Como abrir | Exemplo no projeto |
|---|---|---|
| Como resolver | Sintoma que o dev já viu | Como ler um `NG0201` pela árvore de injetores |
| Solução prática | Situação real e o que fazer nela | O que fazer quando a tela não atualiza após alterar um objeto no signal |
| Educativo | Erro comum | "Meu `computed` não executa" |
| Lista | Número + consequência | 3 erros com `OnPush` |
| Storytelling | Problema real do desenvolvimento | Um commit `fix` em que o laboratório divergia do Angular |
| Polêmico | Tese técnica com dois lados defensáveis | "`effect` para sincronizar estado é quase sempre erro" |
| Enquete | Dilema do dia a dia | "Onde você mais usa `effect`?" |
| Tendência | Novidade do Angular e o que muda na prática | Zoneless + Signals |

Polêmica é sobre decisões técnicas, nunca sobre pessoas ou grupos.

**Enquete:** pergunta de até 140 caracteres, 2 a 4 opções de até 30 caracteres cada, mais um texto curto de contexto.

**Carrossel:** 6 a 8 slides, uma ideia por slide. Para cada um, entregue o texto e a tela do laboratório a capturar.

## Fatos e experiências

- Todo número, estatística ou comportamento vem de um arquivo do projeto, de angular.dev ou de uma fonte que você abriu. Sem fonte, use uma pergunta no lugar do dado.
- Experiências em primeira pessoa vêm do histórico do git ou do usuário. Faltou uma parte da história? Deixe `[COMPLETAR: o que falta]` e avise na entrega.
- Módulos do roadmap são anunciados como futuros.

## Voz

- Escreva como quem explica a um colega: frases curtas, "você", termos do Angular em inglês (`signal`, `template`).
- Comece pela cena ou pelo problema concreto. O tom vem do detalhe específico: valor, nome de hook, código de erro.
- A analogia da casa é a câmera lenta. Use no máximo uma vez por post.
- De 0 a 3 emojis, só para marcar pontos importantes.

## Formato no LinkedIn

- Texto puro: o LinkedIn não renderiza Markdown. Nada de `**`, `#`, crases ou blocos de código no texto do post.
- Entre 600 e 1.500 caracteres (o limite da plataforma é 3.000), com uma linha em branco entre blocos.
- Link: `SITE_URL` (`src/app/core/seo/data/seo-site.config.ts`) + path de `route-paths.constant.ts`, direto para a página do tema. Confirme que a rota está em `public/sitemap.xml`.
- De 3 a 5 hashtags no fim: `#Angular` e as do tema.

## Exemplo

Educativo, baseado no cenário `diamond` de `reactivity`:

```text
Você mudou 1 signal. 3 valores dependem dele.
Quantas vezes o seu effect roda?

Pensa num carrinho: preço 50, quantidade 2.

→ subtotal = preço × quantidade
→ frete = 20, ou grátis com subtotal a partir de 200
→ total = subtotal + frete

O total depende do subtotal por dois caminhos: direto e pelo frete.

Aí você chama quantidade.set(4).

Parece que o total vai calcular duas vezes. Não vai:

1. O set() só avisa: "vocês podem estar desatualizados". Nada é calculado.
2. O effect pergunta se o total mudou.
3. Subtotal, frete e total recalculam uma vez cada, nessa ordem.
4. O effect roda uma única vez, já com o valor final: 200.

É por isso que você não vê um total pela metade no meio do caminho.

💡 Dica: se um computed "não executa", veja se alguém lê o valor dele. Sem leitura, não há cálculo.

Montei um laboratório gratuito em que dá para ver esse grafo passo a passo:
https://learn-angular.dolipe.dev/reactivity/signals

Qual comportamento dos signals mais te surpreendeu até hoje?

#Angular #Signals #TypeScript #Frontend
```

## Checklist antes de entregar

- [ ] A headline funciona sozinha, sem o resto do post
- [ ] As 5 partes estão presentes e há uma só ideia
- [ ] Cada afirmação técnica foi conferida na fonte
- [ ] Nenhuma marcação Markdown dentro do texto
- [ ] Um link, um CTA, até 3 emojis, 3 a 5 hashtags

## Entrega

1. O post em um bloco ```` ```text ````.
2. Duas headlines alternativas.
3. A mídia sugerida: qual tela e qual passo do laboratório capturar em imagem, vídeo curto ou carrossel.
4. As fontes usadas (arquivo ou URL) e os `[COMPLETAR]` pendentes.

Se o pedido for um **calendário**, entregue uma tabela com 2 a 3 posts por semana (dia, tipo, tema, headline, formato), variando tipo, formato e CTA. Escreva os posts completos quando o usuário escolher quais.

Lembre o usuário de responder aos comentários: isso sustenta a conversa.
