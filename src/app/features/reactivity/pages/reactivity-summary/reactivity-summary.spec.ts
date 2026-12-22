import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ReactivitySummary } from './reactivity-summary';

describe('ReactivitySummary', () => {
  it('should link each concept to its page and render the decision table', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ReactivitySummary);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const href = (name: string) =>
      root.querySelector(`[data-testid="concept-${name}"]`)?.getAttribute('href');

    expect(href('signal')).toBe('/reactivity/signals');
    expect(href('computed')).toBe('/reactivity/signals');
    expect(href('linkedSignal')).toBe('/reactivity/signals');
    expect(href('effect')).toBe('/reactivity/effect');
    expect(href('resource')).toBe('/reactivity/resource');
    expect(root.querySelectorAll('tbody tr')).toHaveLength(5);
  });
});
