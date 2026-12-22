import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  DI_DECORATOR_CARDS,
  DI_DECORATOR_COMPARISON_ROWS,
  DI_MODIFIER_COMBINATIONS,
  DI_MODIFIER_GUIDE_CARDS,
  DI_OVERVIEW_PILLARS,
  DI_PROVIDER_SCOPE_ROWS,
  DI_PROVIDER_TYPE_CARDS,
} from '../../data/di-summary.data';
import { DiSummary } from './di-summary';

describe('DiSummary', () => {
  let component: DiSummary;
  let fixture: ComponentFixture<DiSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiSummary],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(DiSummary);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the 3 overview pillars and glossary tooltip', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Injeção de Dependências');

    for (const pillar of DI_OVERVIEW_PILLARS) {
      const card = compiled.querySelector(`[data-testid="di-pillar-${pillar.id}"]`);
      expect(card).toBeTruthy();
      expect(card?.textContent).toContain(pillar.title);
    }

    const diTooltipBtn = compiled.querySelector('[data-testid="di-term-di"] button') as HTMLButtonElement;
    expect(diTooltipBtn).toBeTruthy();
    diTooltipBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="di-term-di"] [role="tooltip"]')).toBeTruthy();
  });

  it('should compare @Service() (v22) and @Injectable() with cards and table', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    for (const card of DI_DECORATOR_CARDS) {
      const el = compiled.querySelector(`[data-testid="decorator-card-${card.id}"]`);
      expect(el).toBeTruthy();
      expect(el?.textContent).toContain(card.title);
      expect(el?.textContent).toContain(card.ivyInstruction);
    }

    for (const row of DI_DECORATOR_COMPARISON_ROWS) {
      expect(compiled.textContent).toContain(row.criterion);
    }
  });

  it('should render modern DI patterns inside CodeDebuggerShell with valid TypeScript syntax', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const shell = compiled.querySelector('[data-testid="di-modern-code-shell"]');
    expect(shell).toBeTruthy();

    expect(shell?.textContent).toContain("export const API_URL = new InjectionToken<string>('API_URL');");
    expect(shell?.textContent).not.toContain('onResetLate(): void { {');

    const injectBlock = shell?.querySelector('[data-phase-block="inject"]');
    expect(injectBlock?.textContent).toContain('inject(CartService)');
    expect(injectBlock?.textContent).not.toContain('{');

    const tokenBlock = shell?.querySelector('[data-phase-block="token"]');
    expect(tokenBlock?.textContent).toContain('inject(API_URL)');
    expect(tokenBlock?.textContent).not.toContain('export const API_URL');

    const injectAsyncBlock = shell?.querySelector('[data-phase-block="injectAsync"]');
    expect(injectAsyncBlock?.textContent).toContain(
      "import('./analytics.service').then((m) => m.AnalyticsService)"
    );

    const runInContextBlock = shell?.querySelector('[data-phase-block="runInContext"]');
    expect(runInContextBlock?.textContent).toContain('runInInjectionContext');
    expect(runInContextBlock?.textContent).toContain('onResetLate(): void{');
  });

  it('should render all 4 provider types and scope rows', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    for (const pType of DI_PROVIDER_TYPE_CARDS) {
      const el = compiled.querySelector(`[data-testid="provider-type-${pType.id}"]`);
      expect(el).toBeTruthy();
      expect(el?.textContent).toContain(pType.badge);
      expect(el?.textContent).toContain(pType.snippet.replaceAll('\n', ''));
    }

    for (const scope of DI_PROVIDER_SCOPE_ROWS) {
      expect(compiled.textContent).toContain(scope.where);
    }
  });

  it('should render all 4 injection modifiers with accurate host/viewProviders guidance', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    for (const mod of DI_MODIFIER_GUIDE_CARDS) {
      const card = compiled.querySelector(`[data-testid="modifier-guide-${mod.id}"]`);
      expect(card).toBeTruthy();
      expect(card?.textContent).toContain(mod.badge);
      expect(card?.textContent).toContain(mod.legacyDecorator);
      expect(card?.textContent).toContain(mod.snippet);
      expect(card?.textContent).toContain(mod.howItWorks);
    }

    const hostCard = compiled.querySelector('[data-testid="modifier-guide-host"]');
    expect(hostCard?.textContent).toContain('viewProviders');
    expect(hostCard?.textContent).toContain('ignorando providers comuns');

    const combinations = compiled.querySelector('[data-testid="di-modifier-combinations"]');
    expect(combinations).toBeTruthy();
    for (const combo of DI_MODIFIER_COMBINATIONS) {
      expect(combinations?.textContent).toContain(combo.combination);
      expect(combinations?.textContent).toContain(combo.behavior);
    }
  });

  it('should render the component/directive injection curiosity clearly marked as not recommended', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const curiosity = compiled.querySelector('[data-testid="di-component-injection-curiosity"]');
    expect(curiosity).toBeTruthy();
    expect(curiosity?.textContent).toContain('Curiosidade • Não recomendado como padrão');
    expect(curiosity?.textContent).toContain('Componentes e Diretivas');
    expect(curiosity?.textContent).toContain('useExisting: forwardRef');
    expect(curiosity?.textContent).not.toContain('@Service/useExisting');
    expect(curiosity?.textContent).toContain('input(), output() e model()');
  });

  it('should link the CTA card to /dependency-injection/arvore-di', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const cta = compiled.querySelector('[data-testid="cta-di-tree"]');
    expect(cta?.getAttribute('href')).toBe('/dependency-injection/arvore-di');
  });
});
