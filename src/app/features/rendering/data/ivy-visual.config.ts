import {
  IvyFlowStepId,
  LayerHighlightState,
  TreeShakeNodeCategory,
} from '../interfaces/rendering.interface';

export const TREE_CATEGORY_CLASSES: Readonly<
  Record<TreeShakeNodeCategory, { label: string; badgeClass: string }>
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
};

export const ARROW_CLASSES: Readonly<Record<LayerHighlightState, string>> = {
  active: 'ivy-arrow-active text-ng-purple opacity-100',
  done: 'text-ng-success opacity-85',
  idle: 'text-ng-text-subtle opacity-35',
};
