import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';

describe('REACTIVITY_ROUTES', () => {
  it('should redirect to the summary and serve one page per topic', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });

    const harness = await RouterTestingHarness.create('/reactivity');
    expect(TestBed.inject(Router).url).toBe('/reactivity/resumo');
    const heading = () => harness.routeNativeElement?.querySelector('h1')?.textContent;
    expect(heading()).toContain('a tela acompanha os seus dados');

    await harness.navigateByUrl('/reactivity/signals');
    expect(heading()).toContain('valores que avisam quando mudam');

    await harness.navigateByUrl('/reactivity/effect');
    expect(heading()).toContain('quando um valor muda, faça algo');

    await harness.navigateByUrl('/reactivity/resource');
    expect(heading()).toContain('dados que demoram a chegar');
  });
});
