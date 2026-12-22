export interface EqualityUser {
  nome: string;
  pontos: number;
}

export type EqualityCaseId = 'mutation' | 'same-content' | 'incomplete-equal';
export type EqualityPanelKind = 'bug' | 'fixed';

export interface EqualityBehavior {
  readonly equal: (before: EqualityUser, after: EqualityUser) => boolean;
  readonly change: (user: EqualityUser) => EqualityUser;
}

export interface EqualityPanel {
  readonly kind: EqualityPanelKind;
  readonly title: string;
  readonly code: string;
  /** Explicação exibida depois do primeiro clique. */
  readonly verdict: string;
}

export interface EqualityCase {
  readonly id: EqualityCaseId;
  readonly label: string;
  readonly description: string;
  readonly actionLabel: string;
  readonly panels: readonly EqualityPanel[];
}

export interface EqualityExample {
  readonly code: string;
  readonly result: boolean;
  readonly reason: string;
}
