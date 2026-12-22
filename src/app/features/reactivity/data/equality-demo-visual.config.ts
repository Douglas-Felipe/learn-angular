import { EqualityPanelKind } from '../interfaces/equality-demo.interface';

export const EQUALITY_PANEL_CLASSES: Readonly<
  Record<EqualityPanelKind, { readonly label: string; readonly badge: string }>
> = {
  bug: { label: 'Com bug', badge: 'border-ng-error/40 bg-ng-error/15 text-ng-error' },
  fixed: { label: 'Correto', badge: 'border-ng-success/40 bg-ng-success/15 text-ng-success' },
};

export const EQUALITY_ARROW_CLASSES: Readonly<
  Record<'waiting' | 'notified' | 'silent', { readonly label: string; readonly classes: string }>
> = {
  waiting: { label: 'aguardando', classes: 'border-solid border-ng-text-subtle text-ng-text-subtle' },
  notified: { label: 'avisou', classes: 'border-solid border-ng-warning text-ng-warning' },
  silent: { label: 'não avisou', classes: 'border-dashed border-ng-text-subtle text-ng-text-subtle' },
};
