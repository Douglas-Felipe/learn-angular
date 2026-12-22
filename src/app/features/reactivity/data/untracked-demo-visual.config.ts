import { UntrackedLinkState } from '../interfaces/untracked-demo.interface';

export const UNTRACKED_LINK_CLASSES: Readonly<
  Record<UntrackedLinkState, { readonly box: string; readonly text: string; readonly line: string }>
> = {
  fired: {
    box: 'border-ng-warning bg-ng-warning/10',
    text: 'text-ng-warning',
    line: 'border-solid border-ng-warning',
  },
  connected: {
    box: 'border-ng-border bg-ng-surface',
    text: 'text-ng-text-muted',
    line: 'border-solid border-ng-text-subtle',
  },
  disconnected: {
    box: 'border-dashed border-ng-text-subtle bg-ng-surface',
    text: 'text-ng-text-subtle',
    line: 'border-dashed border-ng-text-subtle',
  },
};

export const UNTRACKED_EFFECT_CLASSES: Readonly<Record<'ran' | 'idle', string>> = {
  ran: 'border-ng-warning bg-ng-warning/10 text-ng-warning',
  idle: 'border-ng-success bg-ng-success/10 text-ng-success',
};
