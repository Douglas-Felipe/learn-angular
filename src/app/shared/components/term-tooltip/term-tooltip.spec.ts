import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TermTooltip } from './term-tooltip';

describe('TermTooltip', () => {
  let fixture: ComponentFixture<TermTooltip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TermTooltip],
    }).compileComponents();

    fixture = TestBed.createComponent(TermTooltip);
    fixture.componentRef.setInput('label', 'Sem Virtual DOM');
    fixture.componentRef.setInput('title', 'Por que o Ivy dispensa Virtual DOM?');
    fixture.componentRef.setInput(
      'description',
      'O Ivy compara valores diretamente nos slots do LView e muta o DOM real via Renderer2.'
    );
    fixture.detectChanges();
  });

  it('should start closed and toggle open/closed on click', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector('[data-testid="term-tooltip-trigger"]') as HTMLButtonElement;

    expect(trigger.textContent).toContain('Sem Virtual DOM');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeNull();

    trigger.click();
    fixture.detectChanges();

    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    const popover = compiled.querySelector('[data-testid="term-tooltip-popover"]') as HTMLElement;
    expect(popover).toBeTruthy();
    expect(popover.getAttribute('role')).toBe('tooltip');
    expect(popover.textContent).toContain('Por que o Ivy dispensa Virtual DOM?');
    expect(popover.textContent).toContain('muta o DOM real via Renderer2');

    trigger.click();
    fixture.detectChanges();

    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeNull();
  });

  it('should open and close on hover, focus/blur, and Escape key', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const wrapper = compiled.querySelector('span.relative') as HTMLElement;
    const trigger = compiled.querySelector('[data-testid="term-tooltip-trigger"]') as HTMLButtonElement;

    wrapper.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeTruthy();

    wrapper.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeNull();

    trigger.dispatchEvent(new FocusEvent('focus'));
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeTruthy();

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeNull();

    trigger.dispatchEvent(new FocusEvent('focus'));
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeTruthy();

    trigger.dispatchEvent(new FocusEvent('blur'));
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="term-tooltip-popover"]')).toBeNull();
  });
});
