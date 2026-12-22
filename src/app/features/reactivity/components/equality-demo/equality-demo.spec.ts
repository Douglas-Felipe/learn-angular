import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EqualityDemo } from './equality-demo';

describe('EqualityDemo', () => {
  let fixture: ComponentFixture<EqualityDemo>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EqualityDemo);
    fixture.detectChanges();
  });

  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const click = (selector: string): void => {
    root().querySelector<HTMLElement>(selector)!.click();
    fixture.detectChanges();
  };
  const act = (): void => click('[data-testid="equality-action-btn"]');
  const panel = (kind: 'bug' | 'fixed'): string[] =>
    ['stored', 'arrow', 'screen', 'updates'].map((id) =>
      root()
        .querySelector(`[data-equality-panel="${kind}"] [data-testid="equality-${id}"]`)!
        .textContent!.trim(),
    );

  it('should wait for the first click', () => {
    expect(panel('bug')).toEqual(['100', 'aguardando', '100', 'atualizou 1x']);
    expect(root().querySelector('[data-testid="equality-verdict"]')).toBeNull();
    expect(root().querySelector('[data-case="mutation"]')!.getAttribute('aria-pressed')).toBe(
      'true',
    );
  });

  it('should leave the screen stale when the same object is mutated', () => {
    act();
    act();

    expect(panel('bug')).toEqual(['120', 'não avisou', '100', 'atualizou 1x']);
    expect(panel('fixed')).toEqual(['120', 'avisou', '120', 'atualizou 3x']);
    expect(root().querySelectorAll('[data-testid="equality-verdict"]')).toHaveLength(2);
  });

  it('should notify for equal content unless a custom equal is given', () => {
    click('[data-case="same-content"]');
    act();

    expect(panel('bug')).toEqual(['100', 'avisou', '100', 'atualizou 2x']);
    expect(panel('fixed')).toEqual(['100', 'não avisou', '100', 'atualizou 1x']);
  });

  it('should discard the new value when equal ignores the changed field', () => {
    click('[data-case="incomplete-equal"]');
    act();

    expect(panel('bug')).toEqual(['100', 'não avisou', '100', 'atualizou 1x']);
    expect(panel('fixed')).toEqual(['110', 'avisou', '110', 'atualizou 2x']);
  });
});
