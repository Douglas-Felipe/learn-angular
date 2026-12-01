import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { IvyCycleWorkbench } from './components/ivy-cycle-workbench/ivy-cycle-workbench';
import { RenderingSummary } from './pages/rendering-summary/rendering-summary';
import { RENDERING_ROUTES } from './rendering.routes';

describe('RENDERING_ROUTES', () => {
  it('should define redirect to resumo and lazy-loaded resumo and ciclo-ivy routes', async () => {
    expect(RENDERING_ROUTES).toHaveLength(3);

    const [redirectRoute, summaryRoute, ivyCycleRoute] = RENDERING_ROUTES;

    expect(redirectRoute).toEqual({
      path: '',
      pathMatch: 'full',
      redirectTo: 'resumo',
    });

    expect(summaryRoute.path).toBe('resumo');
    expect(summaryRoute.title).toBe('Renderização & DOM • Resumo');
    expect(summaryRoute.data?.docsUrl).toBe('https://blog.angular.dev/ivys-internal-data-structures-f410509c7480');
    expect(await summaryRoute.loadComponent?.()).toBe(RenderingSummary);

    expect(ivyCycleRoute.path).toBe('ciclo-ivy');
    expect(ivyCycleRoute.title).toBe('Renderização & DOM • Ciclo do Angular Ivy');
    expect(ivyCycleRoute.data?.docsUrl).toBe(
      'https://angular.dev/guide/components/lifecycle#aftereveryrender-and-afternextrender'
    );
    expect(await ivyCycleRoute.loadComponent?.()).toBe(IvyCycleWorkbench);
  });

  it('should navigate between /resumo and /ciclo-ivy', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(RENDERING_ROUTES)],
    });

    const harness = await RouterTestingHarness.create('/resumo');
    expect(harness.routeNativeElement?.textContent).toContain('Angular Ivy');

    await harness.navigateByUrl('/ciclo-ivy');
    expect(harness.routeNativeElement?.textContent).toContain('Como o Angular Ivy Atualiza a Tela');
  });
});
