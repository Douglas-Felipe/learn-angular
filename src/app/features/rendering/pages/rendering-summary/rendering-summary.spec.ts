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

  it('should render analogies for Real DOM, Virtual DOM, Angular Ivy, and Shadow DOM future note', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('[data-testid="concept-card-real-dom"]')).toBeTruthy();
    const virtualDomCard = compiled.querySelector('[data-testid="concept-card-virtual-dom"]');
    const ivyCard = compiled.querySelector('[data-testid="concept-card-angular-ivy"]');
    expect(virtualDomCard).toBeTruthy();
    expect(ivyCard).toBeTruthy();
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
    ).toContain('diffing');
    expect(
      compiled.querySelector('[data-testid="concept-steps-angular-ivy"]')?.textContent
    ).toContain('LView');

    const futureNote = compiled.querySelector('[data-testid="shadow-dom-future-note"]');
    expect(futureNote?.textContent).toContain('Módulo 06');
  });

  it('should explain TView, LView, and Render Tree (RNode), embed tree-shaking lab, and link to /rendering/ciclo-ivy', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('[data-testid="ivy-tree-tview"]')?.textContent).toContain('TView');
    expect(compiled.querySelector('[data-testid="ivy-tree-lview"]')?.textContent).toContain('LView');
    expect(compiled.querySelector('[data-testid="ivy-tree-render-tree"]')?.textContent).toContain(
      'Render Tree'
    );

    const mnemonic = compiled.querySelector('[data-testid="ivy-anatomy-mnemonic"]');
    expect(mnemonic?.textContent).toContain('Para decorar');
    expect(mnemonic?.textContent).toContain('classe');
    expect(mnemonic?.textContent).toContain('instância');

    expect(compiled.querySelector('app-tree-shaking-lab')).toBeTruthy();

    const activationCard = compiled.querySelector('[data-testid="ivy-activation-cycle-card"]');
    expect(activationCard).toBeTruthy();
    expect(activationCard?.textContent).toContain('ɵɵlistener');
    expect(activationCard?.textContent).toContain('ɵɵadvance');
    expect(activationCard?.textContent).toContain('ɵɵtextInterpolate1');
    expect(activationCard?.textContent).toContain('Renderer2.setValue');

    const ctaLink = compiled.querySelector('[data-testid="cta-ivy-cycle"]');
    expect(ctaLink?.getAttribute('href')).toBe('/rendering/ciclo-ivy');
  });
});
