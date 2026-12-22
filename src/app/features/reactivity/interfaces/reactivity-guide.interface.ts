import { ReactivityAccentTone } from './reactivity.interface';

/** Caso com código. Sem `wrong`, é um uso do dia a dia; com `wrong`, é uma confusão comum. */
export interface CodeCase {
  readonly title: string;
  readonly description: string;
  readonly fileName: string;
  readonly wrong?: string;
  readonly right: string;
}

export interface ReactivityConcept {
  readonly name: string;
  readonly accent: ReactivityAccentTone;
  readonly tagline: string;
  readonly description: string;
  readonly code: string;
  readonly route: string;
  readonly linkLabel: string;
}

export interface ReactivityChoice {
  readonly need: string;
  readonly use: string;
  readonly example: string;
}

export interface ShopProduct {
  readonly name: string;
  readonly sizes: readonly string[];
}
