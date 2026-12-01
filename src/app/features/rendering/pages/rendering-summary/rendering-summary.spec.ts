import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RenderingSummary } from './rendering-summary';

describe('RenderingSummary', () => {
  let fixture: ComponentFixture<RenderingSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RenderingSummary],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(RenderingSummary);
    fixture.detectChanges();
  });

  it('should render analogies for Real DOM, Shadow DOM, Virtual DOM, and Angular Ivy', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('[data-testid="concept-card-real-dom"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="concept-card-virtual-dom"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="concept-card-angular-ivy"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="concept-card-shadow-dom"]')).toBeTruthy();

    const orderedCardIds = Array.from(
      compiled.querySelectorAll('[data-testid^="concept-card-"]')
    ).map((el) => el.getAttribute('data-testid'));
    expect(orderedCardIds).toEqual([
      'concept-card-real-dom',
      'concept-card-shadow-dom',
      'concept-card-virtual-dom',
      'concept-card-angular-ivy',
    ]);

    expect(
      compiled.querySelector('[data-testid="concept-steps-virtual-dom"]')?.textContent
    ).toContain('Fiber');
    expect(
      compiled.querySelector('[data-testid="concept-steps-angular-ivy"]')?.textContent
    ).toContain('firstCreatePass');

    const futureNote = compiled.querySelector('[data-testid="shadow-dom-future-note"]');
    expect(futureNote?.textContent).toContain('Módulo 06');
  });

  it('should explain TView (firstCreatePass), LView + LContainer, Render Tree, 5 activation steps, and link to /rendering/ciclo-ivy', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    const tviewCard = compiled.querySelector('[data-testid="ivy-tree-tview"]');
    const lviewCard = compiled.querySelector('[data-testid="ivy-tree-lview"]');
    const renderTreeCard = compiled.querySelector('[data-testid="ivy-tree-render-tree"]');

    expect(tviewCard?.textContent).toContain('firstCreatePass');
    expect(lviewCard?.textContent).toContain('LContainer');
    expect(renderTreeCard?.textContent).toContain('Render Tree');

    const mnemonic = compiled.querySelector('[data-testid="ivy-anatomy-mnemonic"]');
    expect(mnemonic?.textContent).toContain('Para decorar');
    expect(mnemonic?.textContent).toContain('firstCreatePass');
    expect(mnemonic?.textContent).toContain('LContainer');

    expect(compiled.querySelector('app-tree-shaking-lab')).toBeTruthy();
    expect(
      compiled.querySelector('[data-testid="tree-shaking-section-badge"]')?.textContent?.trim()
    ).toBe('3. Tree Shaking do Angular Ivy');

    const activationCard = compiled.querySelector('[data-testid="ivy-activation-cycle-card"]');
    expect(activationCard).toBeTruthy();

    const codeExample = activationCard?.querySelector(
      'app-code-debugger-shell[data-testid="ivy-activation-code-example"]'
    );
    expect(codeExample).toBeTruthy();
    expect(codeExample?.textContent).toContain('profile-card.component.ts');
    expect(codeExample?.textContent).toContain('Breakpoint: rf & 2 (Update)');
    expect(codeExample?.textContent).toContain('ProfileCard');
    expect(codeExample?.textContent).toContain('this.cliques.update((c) => c + 1)');
    expect(codeExample?.textContent).toContain('afterNextRender');
    expect(codeExample?.textContent).toContain('afterEveryRender');

    expect(
      codeExample?.querySelector('[data-phase-block="incrementar"]')?.classList.contains('border-ng-purple')
    ).toBe(true);
    expect(
      codeExample?.querySelector('[data-phase-block="afterNextRender"]')?.classList.contains('border-ng-success')
    ).toBe(true);
    expect(
      codeExample?.querySelector('[data-phase-block="afterEveryRender"]')?.classList.contains('border-ng-warning')
    ).toBe(true);

    const stepsGrid = activationCard?.querySelector('[data-testid="ivy-activation-steps-grid"]');
    expect(stepsGrid).toBeTruthy();
    expect(stepsGrid?.classList.contains('md:grid-cols-2')).toBe(true);
    expect(stepsGrid?.classList.contains('lg:grid-cols-5')).toBe(false);
    expect(
      stepsGrid?.querySelectorAll('[data-testid^="ivy-activation-step-"]').length
    ).toBe(5);

    expect(activationCard?.textContent).toContain('ReactiveLViewConsumer');
    expect(activationCard?.textContent).toContain('ɵɵadvance');
    expect(activationCard?.textContent).toContain('bindingUpdated');
    expect(activationCard?.textContent).toContain('rNode.textContent');
    expect(activationCard?.textContent).toContain('afterNextRender');
    expect(activationCard?.textContent).toContain('afterEveryRender');

    const ctaLink = compiled.querySelector('[data-testid="cta-ivy-cycle"]');
    expect(ctaLink?.getAttribute('href')).toBe('/rendering/ciclo-ivy');
  });

  it('should render interactive TermTooltips for technical terms and open definitions on click', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('[data-testid="summary-term-tview"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="summary-term-lview"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="summary-term-lcontainer"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="summary-term-rnode"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="summary-term-first-create-pass"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="summary-term-render-flags"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="summary-term-after-next-render"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="summary-term-after-every-render"]')).toBeTruthy();

    const aotTerm = compiled.querySelector(
      '[data-testid="ivy-anatomy-mnemonic"] [data-testid="summary-term-aot"]'
    );
    const cmpDefTerm = compiled.querySelector(
      '[data-testid="ivy-anatomy-mnemonic"] [data-testid="summary-term-cmp-def"]'
    );
    expect(aotTerm?.textContent?.trim()).toBe('AOT');
    expect(cmpDefTerm?.textContent?.trim()).toBe('ɵcmp');

    const aotTrigger = aotTerm?.querySelector('[data-testid="term-tooltip-trigger"]') as HTMLButtonElement;
    aotTrigger.click();
    fixture.detectChanges();
    const aotPopover = aotTerm?.querySelector('[data-testid="term-tooltip-popover"]') as HTMLElement;
    expect(aotPopover).toBeTruthy();
    expect(aotPopover.textContent).toContain('Ahead-of-Time');

    const cmpDefTrigger = cmpDefTerm?.querySelector('[data-testid="term-tooltip-trigger"]') as HTMLButtonElement;
    cmpDefTrigger.click();
    fixture.detectChanges();
    const cmpDefPopover = cmpDefTerm?.querySelector('[data-testid="term-tooltip-popover"]') as HTMLElement;
    expect(cmpDefPopover).toBeTruthy();
    expect(cmpDefPopover.textContent).toContain('ɵɵdefineComponent()');

    const firstCreatePassTrigger = compiled.querySelector(
      '[data-testid="summary-term-first-create-pass"] [data-testid="term-tooltip-trigger"]'
    ) as HTMLButtonElement;
    firstCreatePassTrigger.click();
    fixture.detectChanges();

    const popover = compiled.querySelector(
      '[data-testid="summary-term-first-create-pass"] [data-testid="term-tooltip-popover"]'
    ) as HTMLElement;
    expect(popover).toBeTruthy();
    expect(popover.textContent).toContain('TView e seus TNodes');
  });
});
