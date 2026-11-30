/**
 * Resolves consistent Tailwind classes for interactive stepper pill buttons across workbenches.
 */
export function getStepPillClass(
  index: number,
  currentIndex: number,
  paddingClass = 'px-3 py-2'
): string {
  const stateClasses =
    index === currentIndex
      ? 'border-ng-purple bg-ng-purple/15 text-ng-text'
      : index < currentIndex
        ? 'border-ng-success/40 bg-ng-success/10 text-ng-text-muted hover:border-ng-purple/50'
        : 'border-ng-border bg-ng-bg text-ng-text-subtle hover:border-ng-purple/50 hover:text-ng-text';

  return `ui-btn ui-pill rounded-lg border ${paddingClass} text-left font-mono text-xs font-semibold ${stateClasses}`;
}
