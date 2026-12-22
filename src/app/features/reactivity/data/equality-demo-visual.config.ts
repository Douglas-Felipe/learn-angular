import { EqualityPanelKind } from '../interfaces/equality-demo.interface';
import { ACCENT_THEME } from './reactivity-visual.config';

export const EQUALITY_PANEL_CLASSES: Readonly<
  Record<EqualityPanelKind, { readonly label: string; readonly badge: string }>
> = {
  bug: { label: 'Com bug', badge: ACCENT_THEME.error.badgeClasses },
  fixed: { label: 'Correto', badge: ACCENT_THEME.success.badgeClasses },
};

export const EQUALITY_ARROW_CLASSES: Readonly<
  Record<'waiting' | 'notified' | 'silent', { readonly label: string; readonly classes: string }>
> = {
  waiting: { label: 'aguardando', classes: 'border-solid border-ng-text-subtle text-ng-text-subtle' },
  notified: { label: 'avisou', classes: 'border-solid border-ng-warning text-ng-warning' },
  silent: { label: 'não avisou', classes: 'border-dashed border-ng-text-subtle text-ng-text-subtle' },
};
