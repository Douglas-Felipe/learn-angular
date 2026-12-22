import {
  ReactivityAccentTone,
  ReactivityFlow,
  ReactivityNodeId,
  ReactivityNodeStatus,
} from '../interfaces/reactivity.interface';

export const GRAPH_NODE_WIDTH = 158;
export const GRAPH_NODE_HEIGHT = 96;

/** Canto superior esquerdo de cada nó no viewBox 970x350 do SVG. */
export const GRAPH_NODE_POSITIONS: Readonly<
  Record<ReactivityNodeId, { readonly x: number; readonly y: number }>
> = {
  preco: { x: 6, y: 50 },
  quantidade: { x: 6, y: 224 },
  subtotal: { x: 206, y: 137 },
  frete: { x: 406, y: 20 },
  total: { x: 606, y: 137 },
  registro: { x: 806, y: 50 },
  parcela: { x: 806, y: 224 },
};

export const NODE_STATUS_CLASSES: Readonly<
  Record<ReactivityNodeStatus, { readonly box: string; readonly text: string }>
> = {
  clean: { box: 'fill-ng-surface stroke-ng-border', text: 'fill-ng-text-subtle' },
  dirty: { box: 'fill-ng-warning/10 stroke-ng-warning', text: 'fill-ng-warning' },
  unread: { box: 'fill-ng-surface stroke-ng-text-subtle', text: 'fill-ng-text-subtle' },
  written: { box: 'fill-ng-purple/15 stroke-ng-purple', text: 'fill-ng-purple' },
  checking: { box: 'fill-ng-info/10 stroke-ng-info', text: 'fill-ng-info' },
  recomputed: { box: 'fill-ng-info/15 stroke-ng-info', text: 'fill-ng-info' },
  reused: { box: 'fill-ng-success/10 stroke-ng-success', text: 'fill-ng-success' },
};

export const EDGE_FLOW_CLASSES: Readonly<Record<ReactivityFlow, string>> = {
  push: 'stroke-ng-warning',
  pull: 'stroke-ng-info',
  none: 'stroke-ng-text-subtle opacity-40',
};

export const SCENARIO_BUTTON_BASE_CLASS =
  'ui-btn rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold ';

export const SCENARIO_BUTTON_STATE_CLASSES: Readonly<Record<'active' | 'idle', string>> = {
  active: 'border-ng-purple bg-ng-purple/15 text-ng-text ring-1 ring-ng-purple/50',
  idle: 'border-ng-border bg-ng-bg text-ng-text-muted hover:border-ng-purple/45 hover:text-ng-text',
};

export const ACCENT_THEME: Readonly<
  Record<
    ReactivityAccentTone,
    {
      readonly badgeClasses: string;
      readonly dotClass: string;
      readonly activeClasses: string;
      readonly activeTextClass: string;
    }
  >
> = {
  info: {
    badgeClasses: 'border-ng-info/40 bg-ng-info/15 text-ng-info',
    dotClass: 'bg-ng-info',
    activeClasses: 'border-ng-info bg-ng-info/10 opacity-100',
    activeTextClass: 'text-ng-info',
  },
  purple: {
    badgeClasses: 'border-ng-purple/40 bg-ng-purple/15 text-ng-purple',
    dotClass: 'bg-ng-purple',
    activeClasses: 'border-ng-purple bg-ng-purple/10 opacity-100',
    activeTextClass: 'text-ng-purple',
  },
  warning: {
    badgeClasses: 'border-ng-warning/40 bg-ng-warning/15 text-ng-warning',
    dotClass: 'bg-ng-warning',
    activeClasses: 'border-ng-warning bg-ng-warning/10 opacity-100',
    activeTextClass: 'text-ng-warning',
  },
  success: {
    badgeClasses: 'border-ng-success/40 bg-ng-success/15 text-ng-success',
    dotClass: 'bg-ng-success',
    activeClasses: 'border-ng-success bg-ng-success/10 opacity-100',
    activeTextClass: 'text-ng-success',
  },
  error: {
    badgeClasses: 'border-ng-error/40 bg-ng-error/15 text-ng-error',
    dotClass: 'bg-ng-error',
    activeClasses: 'border-ng-error bg-ng-error/10 opacity-100',
    activeTextClass: 'text-ng-error',
  },
};
