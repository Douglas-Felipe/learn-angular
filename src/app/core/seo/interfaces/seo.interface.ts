export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface SeoMetadata {
  /** Título do `<title>`/Open Graph (≤ ~60 caracteres, palavra-chave principal no início). */
  title: string;
  /** Meta description (≈ 120–160 caracteres) respondendo à intenção de busca da página. */
  description: string;
  /** Perguntas e respostas renderizadas visivelmente na página (long-tail em linguagem natural). */
  faq?: readonly SeoFaqItem[];
}
