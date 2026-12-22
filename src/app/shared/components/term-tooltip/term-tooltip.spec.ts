import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TermTooltip } from './term-tooltip';

describe('TermTooltip', () => {
  let fixture: ComponentFixture<TermTooltip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TermTooltip],
    }).compileComponents();

    fixture = TestBed.createComponent(TermTooltip);
    fixture.componentRef.setInput('label', 'TView');
    fixture.componentRef.setInput('title', 'Template View (Molde Compartilhado)');
    fixture.componentRef.setInput(
      'description',
      'Estrutura estática criada 1x em runtime no firstCreatePass e reutilizada por todas as instâncias.'
    );
    fixture.detectChanges();
  });

  it('should start closed without aria-describedby and toggle pinned popover on click', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector('[data-testid="term-tooltip-trigger"]') as HTMLButtonElement;

    expect(trigger.textContent?.trim()).toBe('TView');
    expect(trigger.classList.contains('underline')).toBe(true);
    expect(trigger.classList.contains('cursor-pointer')).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.getAttribute('aria-describedby')).toBeNull();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeNull();

    trigger.click();
    fixture.detectChanges();

    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    const popover = compiled.querySelector('[data-testid="term-tooltip-popover"]') as HTMLElement;
    expect(popover).toBeTruthy();
    expect(popover.id).toMatch(/^term-tooltip-\d+$/);
    expect(trigger.getAttribute('aria-describedby')).toBe(popover.id);
    expect(popover.getAttribute('role')).toBe('tooltip');
    expect(popover.textContent).toContain('Template View (Molde Compartilhado)');
    expect(popover.textContent).toContain('firstCreatePass');

    trigger.click();
    fixture.detectChanges();

    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.getAttribute('aria-describedby')).toBeNull();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeNull();
  });

  it.each([
    [100, 'sm:left-0'],
    [900, 'sm:right-0'],
  ])('should keep the popover on screen when the term starts at %ipx', (left, expectedClass) => {
    const compiled = fixture.nativeElement as HTMLElement;
    vi.spyOn(compiled, 'getBoundingClientRect').mockReturnValue(new DOMRect(left, 0, 50, 20));
    compiled.querySelector<HTMLElement>('[data-testid="term-tooltip-trigger"]')?.click();
    fixture.detectChanges();

    const popover = compiled.querySelector('[data-testid="term-tooltip-popover"]');
    expect(popover?.classList.contains(expectedClass)).toBe(true);
  });

  it('should generate unique tooltip ids across separate instances', () => {
    const secondFixture = TestBed.createComponent(TermTooltip);
    secondFixture.componentRef.setInput('label', 'LView');
    secondFixture.componentRef.setInput('title', 'Logical View');
    secondFixture.componentRef.setInput('description', 'Estado vivo por instância.');
    secondFixture.detectChanges();

    const firstTrigger = fixture.nativeElement.querySelector(
      '[data-testid="term-tooltip-trigger"]'
    ) as HTMLButtonElement;
    const secondTrigger = secondFixture.nativeElement.querySelector(
      '[data-testid="term-tooltip-trigger"]'
    ) as HTMLButtonElement;

    firstTrigger.click();
    secondTrigger.click();
    fixture.detectChanges();
    secondFixture.detectChanges();

    const firstId = firstTrigger.getAttribute('aria-describedby');
    const secondId = secondTrigger.getAttribute('aria-describedby');
    expect(firstId).toBeTruthy();
    expect(secondId).toBeTruthy();
    expect(firstId).not.toBe(secondId);
  });

  it('should support hover, hover+click pinning without closing on mouseleave, blur, and Escape', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const wrapper = compiled.querySelector('span.inline-flex') as HTMLElement;
    const trigger = compiled.querySelector('[data-testid="term-tooltip-trigger"]') as HTMLButtonElement;

    // Hover opens and mouseleave closes when not pinned
    wrapper.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeTruthy();

    wrapper.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeNull();

    // Hover + click pins open across mouseleave; second click unpins
    wrapper.dispatchEvent(new MouseEvent('mouseenter'));
    trigger.click();
    fixture.detectChanges();
    wrapper.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeTruthy();

    trigger.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeNull();

    // Escape closes even when hovered, focused, and pinned simultaneously
    wrapper.dispatchEvent(new MouseEvent('mouseenter'));
    trigger.dispatchEvent(new FocusEvent('focus'));
    trigger.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeTruthy();

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeNull();

    // Blur closes both focus and pinned state
    trigger.dispatchEvent(new FocusEvent('focus'));
    trigger.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeTruthy();

    trigger.dispatchEvent(new FocusEvent('blur'));
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeNull();
  });
});
