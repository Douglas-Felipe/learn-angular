import {
  DiAccentTone,
  DiCodeBlockId,
  DiEdgeState,
  DiNodeLookupState,
  DiResolutionOutcome,
} from '../interfaces/dependency-injection.interface';

export const DI_ACCENT_BADGE_CLASSES: Readonly<Record<DiAccentTone, string>> = {
  info: 'border-ng-info/40 bg-ng-info/15 text-ng-info',
  purple: 'border-ng-purple/40 bg-ng-purple/15 text-ng-purple',
  warning: 'border-ng-warning/40 bg-ng-warning/15 text-ng-warning',
  success: 'border-ng-success/40 bg-ng-success/15 text-ng-success',
  error: 'border-ng-error/40 bg-ng-error/15 text-ng-error',
};

export const DI_ACCENT_DEBUGGER_BLOCK_CLASSES: Readonly<
  Record<DiAccentTone, { readonly activeClasses: string; readonly activeTextClass: string }>
> = {
  info: {
    activeClasses: 'border-ng-info bg-ng-info/10 opacity-100',
    activeTextClass: 'text-ng-info',
  },
  purple: {
    activeClasses: 'border-ng-purple bg-ng-purple/10 opacity-100',
    activeTextClass: 'text-ng-purple',
  },
  warning: {
    activeClasses: 'border-ng-warning bg-ng-warning/10 opacity-100',
    activeTextClass: 'text-ng-warning',
  },
  success: {
    activeClasses: 'border-ng-success bg-ng-success/10 opacity-100',
    activeTextClass: 'text-ng-success',
  },
  error: {
    activeClasses: 'border-ng-error bg-ng-error/10 opacity-100',
    activeTextClass: 'text-ng-error',
  },
};

export const DI_NODE_CARD_BASE_CLASS =
  'rounded-xl border p-3.5 transition-colors duration-200 ';

export const DI_NODE_STATE_CLASSES: Readonly<
  Record<
    DiNodeLookupState,
    {
      readonly cardClasses: string;
      readonly badgeClasses: string;
      readonly dotClass: string;
      readonly badgeLabel: string;
    }
  >
> = {
  idle: {
    cardClasses: 'border-ng-border bg-ng-bg opacity-70',
    badgeClasses: 'border-ng-border bg-ng-surface text-ng-text-subtle',
    dotClass: 'bg-ng-text-subtle',
    badgeLabel: 'Não visitado',
  },
  checking: {
    cardClasses: 'border-ng-purple bg-ng-purple/15 ring-2 ring-ng-purple/40 opacity-100',
    badgeClasses: 'border-ng-purple/50 bg-ng-purple/20 text-ng-purple',
    dotClass: 'bg-ng-purple',
    badgeLabel: 'Inspecionando...',
  },
  found: {
    cardClasses: 'border-ng-success bg-ng-success/15 ring-2 ring-ng-success/40 opacity-100',
    badgeClasses: 'border-ng-success/50 bg-ng-success/20 text-ng-success',
    dotClass: 'bg-ng-success',
    badgeLabel: 'Resolvido!',
  },
  skipped: {
    cardClasses: 'border-ng-warning/50 bg-ng-warning/10 opacity-90',
    badgeClasses: 'border-ng-warning/40 bg-ng-warning/15 text-ng-warning',
    dotClass: 'bg-ng-warning',
    badgeLabel: 'Pulado (skipSelf)',
  },
  missed: {
    cardClasses: 'border-ng-border bg-ng-surface opacity-90',
    badgeClasses: 'border-ng-border bg-ng-bg text-ng-text-muted',
    dotClass: 'bg-ng-text-subtle',
    badgeLabel: 'Sem provider ↑',
  },
  blocked: {
    cardClasses: 'border-ng-warning bg-ng-warning/15 ring-1 ring-ng-warning/40 opacity-100',
    badgeClasses: 'border-ng-warning/50 bg-ng-warning/20 text-ng-warning',
    dotClass: 'bg-ng-warning',
    badgeLabel: 'Barreira atingida',
  },
  'optional-null': {
    cardClasses: 'border-ng-info bg-ng-info/15 ring-2 ring-ng-info/40 opacity-100',
    badgeClasses: 'border-ng-info/50 bg-ng-info/20 text-ng-info',
    dotClass: 'bg-ng-info',
    badgeLabel: 'Retornou null',
  },
  error: {
    cardClasses: 'border-ng-error bg-ng-error/15 ring-2 ring-ng-error/45 opacity-100',
    badgeClasses: 'border-ng-error/50 bg-ng-error/20 text-ng-error',
    dotClass: 'bg-ng-error',
    badgeLabel: 'Erro de Injeção!',
  },
};

export const DI_EDGE_STATE_CLASSES: Readonly<Record<DiEdgeState, string>> = {
  idle: 'text-ng-text-subtle opacity-35',
  active: 'di-arrow-active text-ng-purple opacity-100',
  done: 'text-ng-success opacity-90',
  blocked: 'text-ng-warning opacity-100',
  error: 'text-ng-error opacity-100',
};

export const DI_OUTCOME_BANNER_CLASSES: Readonly<Record<DiResolutionOutcome['kind'], string>> = {
  resolved: 'border-ng-success/50 bg-ng-success/10 text-ng-text',
  'optional-null': 'border-ng-info/50 bg-ng-info/10 text-ng-text',
  'provider-not-found': 'border-ng-error/60 bg-ng-error/15 text-ng-text',
};

export const DI_DEBUGGER_THEME: Readonly<
  Record<
    DiCodeBlockId | 'error' | 'resolved',
    {
      readonly badgeClasses: string;
      readonly dotClass: string;
    }
  >
> = {
  service: {
    badgeClasses: 'border-ng-success/40 bg-ng-success/15 text-ng-success',
    dotClass: 'bg-ng-success',
  },
  providers: {
    badgeClasses: 'border-ng-info/40 bg-ng-info/15 text-ng-info',
    dotClass: 'bg-ng-info',
  },
  consumer: {
    badgeClasses: 'border-ng-purple/40 bg-ng-purple/15 text-ng-purple',
    dotClass: 'bg-ng-purple',
  },
  resolved: {
    badgeClasses: 'border-ng-success/40 bg-ng-success/15 text-ng-success',
    dotClass: 'bg-ng-success',
  },
  error: {
    badgeClasses: 'border-ng-error/50 bg-ng-error/15 text-ng-error',
    dotClass: 'bg-ng-error',
  },
};

export const DI_PRESET_BTN_BASE_CLASS =
  'ui-btn rounded-lg border px-2.5 py-1.5 text-left font-mono text-xs font-medium ';

export const DI_PRESET_BTN_STATE_CLASSES: Readonly<Record<'active' | 'idle', string>> = {
  active: 'border-ng-purple bg-ng-purple/15 text-ng-text ring-1 ring-ng-purple/45',
  idle: 'border-ng-border bg-ng-bg text-ng-text-muted hover:border-ng-purple/45 hover:text-ng-text',
};

export const DI_TOGGLE_BTN_BASE_CLASS =
  'ui-btn flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left font-mono text-xs ';

export const DI_TOGGLE_BTN_STATE_CLASSES: Readonly<Record<'active' | 'idle', string>> = {
  active: 'border-ng-purple bg-ng-purple/15 text-ng-text font-semibold',
  idle: 'border-ng-border bg-ng-bg text-ng-text-muted hover:border-ng-purple/40 hover:text-ng-text',
};

export const DI_PROVIDER_PILL_BASE_CLASS =
  'ui-btn rounded border px-2 py-0.5 font-mono text-[11px] font-semibold ';

export const DI_PROVIDER_PILL_STATE_CLASSES: Readonly<
  Record<'active' | 'viewProviders' | 'idle' | 'locked', string>
> = {
  active: 'border-ng-success/50 bg-ng-success/15 text-ng-success',
  viewProviders: 'border-ng-info/50 bg-ng-info/15 text-ng-info',
  idle: 'border-ng-border bg-ng-surface text-ng-text-subtle hover:border-ng-purple/50 hover:text-ng-text',
  locked: 'border-ng-success/40 bg-ng-success/15 text-ng-success cursor-default',
};

export const DI_SEGMENT_BTN_BASE_CLASS =
  'ui-btn flex-1 rounded-md border px-2 py-1.5 text-center font-mono text-[11px] font-medium ';

export const DI_SEGMENT_BTN_STATE_CLASSES: Readonly<Record<'active' | 'idle', string>> = {
  active: 'border-ng-purple bg-ng-purple/15 text-ng-text font-semibold',
  idle: 'border-ng-border bg-ng-surface text-ng-text-muted hover:border-ng-purple/40 hover:text-ng-text',
};

export const DI_SWITCH_TRACK_CLASSES: Readonly<Record<'on' | 'off', string>> = {
  on: 'border-ng-purple bg-ng-purple',
  off: 'border-ng-border bg-ng-surface',
};

export const DI_SWITCH_THUMB_CLASSES: Readonly<Record<'on' | 'off', string>> = {
  on: 'h-4 w-4 translate-x-5 bg-white shadow-sm',
  off: 'h-3.5 w-3.5 translate-x-0.5 bg-ng-text-subtle',
};
