import { getOptionButtonClass, getStepPillClass } from './stepper-classes.util';

describe('stepper-classes.util', () => {
  it('should highlight only the active option button', () => {
    expect(getOptionButtonClass(true)).toContain('bg-ng-purple/15 text-ng-text ring-1');
    expect(getOptionButtonClass(false)).toContain('border-ng-border bg-ng-bg text-ng-text-muted');
    expect(getOptionButtonClass(false)).not.toContain('ring-1');
  });

  it('should return active, done, and pending classes with default and custom padding', () => {
    const active = getStepPillClass(1, 1);
    expect(active).toContain('px-3 py-2');
    expect(active).toContain('border-ng-purple bg-ng-purple/15 text-ng-text');

    const done = getStepPillClass(0, 1, 'px-2.5 py-2');
    expect(done).toContain('px-2.5 py-2');
    expect(done).toContain('border-ng-success/40 bg-ng-success/10 text-ng-text-muted');

    const pending = getStepPillClass(2, 1);
    expect(pending).toContain('px-3 py-2');
    expect(pending).toContain('border-ng-border bg-ng-bg text-ng-text-subtle');
  });
});
