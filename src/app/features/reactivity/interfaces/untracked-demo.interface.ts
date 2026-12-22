export type UntrackedSourceId = 'currentUser' | 'counter';
export type UntrackedPanelId = 'tracked' | 'untracked';

/** Último clique do usuário; `source` é `null` antes do primeiro. */
export interface UntrackedChange {
  readonly source: UntrackedSourceId | null;
}

export interface UntrackedLogEntry {
  readonly run: number;
  readonly message: string;
  /** Mudança que estava valendo quando o effect rodou. */
  readonly change: UntrackedChange;
}

export interface UntrackedPanel {
  readonly id: UntrackedPanelId;
  readonly title: string;
  readonly summary: string;
  /** Signals que fazem o effect deste painel rodar de novo. */
  readonly notifiedBy: readonly UntrackedSourceId[];
  readonly code: string;
}

export type UntrackedLinkState = 'fired' | 'connected' | 'disconnected';
