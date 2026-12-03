import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { DiTreeWorkbench } from './components/di-tree-workbench/di-tree-workbench';
import { DEPENDENCY_INJECTION_ROUTES } from './dependency-injection.routes';
import { DiSummary } from './pages/di-summary/di-summary';

describe('DEPENDENCY_INJECTION_ROUTES', () => {
  it('should define redirect to resumo and lazy-loaded resumo and arvore-di routes', async () => {
    expect(DEPENDENCY_INJECTION_ROUTES).toHaveLength(3);

    const [redirectRoute, summaryRoute, diTreeRoute] = DEPENDENCY_INJECTION_ROUTES;

    expect(redirectRoute).toEqual({
      path: '',
      pathMatch: 'full',
      redirectTo: 'resumo',
    });

    expect(summaryRoute.path).toBe('resumo');
    expect(summaryRoute.title).toBe('Injeção de Dependências • Resumo');
    expect(summaryRoute.data?.docsUrl).toBe('https://angular.dev/guide/di');
    expect(await summaryRoute.loadComponent?.()).toBe(DiSummary);

    expect(diTreeRoute.path).toBe('arvore-di');
    expect(diTreeRoute.title).toBe('Injeção de Dependências • Árvore de DI & Modificadores');
    expect(diTreeRoute.data?.docsUrl).toBe(
      'https://angular.dev/guide/di/hierarchical-dependency-injection'
    );
    expect(await diTreeRoute.loadComponent?.()).toBe(DiTreeWorkbench);
  });

  it('should navigate between /resumo and /arvore-di', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(DEPENDENCY_INJECTION_ROUTES)],
    });

    const harness = await RouterTestingHarness.create('/resumo');
    expect(harness.routeNativeElement?.textContent).toContain('Injeção de Dependências');

    await harness.navigateByUrl('/arvore-di');
    expect(harness.routeNativeElement?.textContent).toContain('Árvore de Injetores');
  });
});
