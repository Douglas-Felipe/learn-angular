import {
  IvyFlowStepId,
  LayerHighlightState,
  RenderingAccentTone,
  TreeShakeNodeCategory,
} from '../interfaces/rendering.interface';

export const ACCENT_BADGE_CLASSES: Readonly<Record<RenderingAccentTone, string>> = {
  info: 'border-ng-info/40 bg-ng-info/15 text-ng-info',
  purple: 'border-ng-purple/40 bg-ng-purple/15 text-ng-purple',
  warning: 'border-ng-warning/40 bg-ng-warning/15 text-ng-warning',
  success: 'border-ng-success/40 bg-ng-success/15 text-ng-success',
};

export const ACCENT_STEP_CLASSES: Readonly<Record<RenderingAccentTone, string>> = {
  info: 'border-ng-info/40 bg-ng-info/10 text-ng-info',
  purple: 'border-ng-purple/40 bg-ng-purple/10 text-ng-purple',
  warning: 'border-ng-warning/40 bg-ng-warning/10 text-ng-warning',
  success: 'border-ng-success/40 bg-ng-success/10 text-ng-success',
};

export const ACCENT_DEBUGGER_BLOCK_CLASSES: Readonly<
  Record<RenderingAccentTone, { readonly activeClasses: string; readonly activeTextClass: string }>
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
};

export const TREE_CATEGORY_CLASSES: Readonly<
  Record<TreeShakeNodeCategory, { readonly label: string; readonly badgeClass: string }>
> = {
  component: {
    label: 'Component',
    badgeClass: 'border-ng-info/35 bg-ng-info/10 text-ng-info',
  },
  pipe: {
    label: 'Pipe',
    badgeClass: 'border-ng-warning/35 bg-ng-warning/10 text-ng-warning',
  },
  directive: {
    label: 'Directive',
    badgeClass: 'border-ng-purple/35 bg-ng-purple/10 text-ng-purple',
  },
};

export const LAYER_CARD_CLASSES: Readonly<
  Record<IvyFlowStepId, Readonly<Record<LayerHighlightState, string>>>
> = {
  trigger: {
    active: 'border-ng-purple bg-ng-purple/10 ring-2 ring-ng-purple/35 opacity-100',
    done: 'border-ng-success/40 bg-ng-surface opacity-95',
    idle: 'border-ng-border bg-ng-surface opacity-90',
  },
  template: {
    active: 'border-ng-info bg-ng-info/10 ring-2 ring-ng-info/35 opacity-100',
    done: 'border-ng-success/40 bg-ng-surface opacity-95',
    idle: 'border-ng-border bg-ng-surface opacity-90',
  },
  memory: {
    active: 'border-ng-purple bg-ng-purple/10 ring-2 ring-ng-purple/35 opacity-100',
    done: 'border-ng-success/40 bg-ng-surface opacity-95',
    idle: 'border-ng-border bg-ng-surface opacity-90',
  },
  dom: {
    active: 'border-ng-success bg-ng-success/10 ring-2 ring-ng-success/40 opacity-100',
    done: 'border-ng-success/40 bg-ng-surface opacity-95',
    idle: 'border-ng-border bg-ng-surface opacity-90',
  },
  browser: {
    active: 'border-ng-warning bg-ng-warning/10 ring-2 ring-ng-warning/35 opacity-100',
    done: 'border-ng-success/40 bg-ng-surface opacity-95',
    idle: 'border-ng-border bg-ng-surface opacity-90',
  },
};

export const LAYER_CARD_BASE_CLASS =
  'ng-card flex flex-col justify-between space-y-4 p-5 transition-colors duration-200 ';

export const ARROW_BASE_CLASS =
  'flex items-center justify-center transition-colors duration-200 ';

export const MODE_BUTTON_BASE_CLASS =
  'ui-btn rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold ';

export const MODE_BUTTON_STATE_CLASSES: Readonly<Record<'active' | 'idle', string>> = {
  active: 'border-ng-purple bg-ng-purple/15 text-ng-text ring-1 ring-ng-purple/50',
  idle: 'border-ng-border bg-ng-bg text-ng-text-muted hover:border-ng-purple/45 hover:text-ng-text',
};

export const ARROW_CLASSES: Readonly<Record<LayerHighlightState, string>> = {
  active: 'ivy-arrow-active text-ng-purple opacity-100',
  done: 'text-ng-success opacity-85',
  idle: 'text-ng-text-subtle opacity-35',
};

export const IVY_DEBUGGER_THEME: Readonly<
  Record<
    IvyFlowStepId,
    {
      readonly badgeClasses: string;
      readonly dotClass: string;
      readonly blockActiveClasses: string;
      readonly blockTextClass: string;
    }
  >
> = {
  trigger: {
    badgeClasses: 'border-ng-purple/40 bg-ng-purple/15 text-ng-purple',
    dotClass: 'bg-ng-purple',
    blockActiveClasses: 'border-ng-purple bg-ng-purple/10 opacity-100',
    blockTextClass: 'text-ng-purple',
  },
  template: {
    badgeClasses: 'border-ng-info/40 bg-ng-info/15 text-ng-info',
    dotClass: 'bg-ng-info',
    blockActiveClasses: 'border-ng-info bg-ng-info/10 opacity-100',
    blockTextClass: 'text-ng-info',
  },
  memory: {
    badgeClasses: 'border-ng-purple/40 bg-ng-purple/15 text-ng-purple',
    dotClass: 'bg-ng-purple',
    blockActiveClasses: 'border-ng-purple bg-ng-purple/10 opacity-100',
    blockTextClass: 'text-ng-purple',
  },
  dom: {
    badgeClasses: 'border-ng-success/40 bg-ng-success/15 text-ng-success',
    dotClass: 'bg-ng-success',
    blockActiveClasses: 'border-ng-success bg-ng-success/10 opacity-100',
    blockTextClass: 'text-ng-success',
  },
  browser: {
    badgeClasses: 'border-ng-warning/40 bg-ng-warning/15 text-ng-warning',
    dotClass: 'bg-ng-warning',
    blockActiveClasses: 'border-ng-warning bg-ng-warning/10 opacity-100',
    blockTextClass: 'text-ng-warning',
  },
};
