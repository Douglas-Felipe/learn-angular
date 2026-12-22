import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Sidebar } from './sidebar';

@Component({ template: '' })
class DummyRouteComponent {}

describe('Sidebar', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sidebar],
      providers: [
        provideRouter([
          { path: '', component: DummyRouteComponent },
          {
            path: 'life-cycle',
            children: [
              { path: '', component: DummyRouteComponent },
              { path: 'sub', component: DummyRouteComponent },
            ],
          },
          {
            path: 'change-detection',
            children: [
              { path: '', redirectTo: 'resumo', pathMatch: 'full' },
              { path: 'resumo', component: DummyRouteComponent },
              { path: 'zone-js', component: DummyRouteComponent },
              { path: 'zoneless', component: DummyRouteComponent },
            ],
          },
          {
            path: 'rendering',
            children: [
              { path: '', redirectTo: 'resumo', pathMatch: 'full' },
              { path: 'resumo', component: DummyRouteComponent },
              { path: 'ciclo-ivy', component: DummyRouteComponent },
            ],
          },
          {
            path: 'dependency-injection',
            children: [
              { path: '', redirectTo: 'resumo', pathMatch: 'full' },
              { path: 'resumo', component: DummyRouteComponent },
              { path: 'arvore-di', component: DummyRouteComponent },
            ],
          },
          {
            path: 'reactivity',
            children: [
              { path: '', redirectTo: 'resumo', pathMatch: 'full' },
              { path: 'resumo', component: DummyRouteComponent },
              { path: 'signals', component: DummyRouteComponent },
              { path: 'effect', component: DummyRouteComponent },
              { path: 'resource', component: DummyRouteComponent },
            ],
          },
        ]),
      ],
    }).compileComponents();
  });

  it('should create the sidebar component', () => {
    const fixture = TestBed.createComponent(Sidebar);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should render navigation links, descriptions, icons, badges, expandable group, and active matching', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/life-cycle/sub');

    const fixture = TestBed.createComponent(Sidebar);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const links = Array.from(compiled.querySelectorAll('nav a'));
    expect(links).toHaveLength(13);
    expect(links[0].getAttribute('href')).toBe('/');
    expect(links[1].getAttribute('href')).toBe('/life-cycle');
    expect(links[2].getAttribute('href')).toBe('/change-detection/resumo');
    expect(links[3].getAttribute('href')).toBe('/change-detection/zone-js');
    expect(links[4].getAttribute('href')).toBe('/change-detection/zoneless');
    expect(links[5].getAttribute('href')).toBe('/rendering/resumo');
    expect(links[6].getAttribute('href')).toBe('/rendering/ciclo-ivy');
    expect(links[7].getAttribute('href')).toBe('/dependency-injection/resumo');
    expect(links[8].getAttribute('href')).toBe('/dependency-injection/arvore-di');
    expect(links[9].getAttribute('href')).toBe('/reactivity/resumo');
    expect(links[10].getAttribute('href')).toBe('/reactivity/signals');
    expect(links[11].getAttribute('href')).toBe('/reactivity/effect');
    expect(links[12].getAttribute('href')).toBe('/reactivity/resource');

    expect(compiled.textContent).toContain('Home');
    expect(compiled.textContent).toContain('Visão geral do projeto');
    expect(compiled.textContent).toContain('Lifecycle');
    expect(compiled.textContent).toContain('Ganchos de ciclo de vida');
    expect(compiled.textContent).toContain('Change Detection');
    expect(compiled.textContent).toContain('Zone.js vs Zoneless');
    expect(compiled.textContent).toContain('Renderização & DOM');
    expect(compiled.textContent).toContain('Ivy, DOM & Paint');
    expect(compiled.textContent).toContain('Injeção de Dependências');
    expect(compiled.textContent).toContain('@Service, Providers & Árvore DI');
    expect(compiled.textContent).toContain('Resumo');
    expect(links[2].textContent).toContain('Guia');
    expect(compiled.textContent).toContain('Zone.js (Clássico)');
    expect(links[3].textContent).toContain('Tick');
    expect(compiled.textContent).toContain('Zoneless + Signals');
    expect(links[4].textContent).toContain('v22');
    expect(links[5].textContent).toContain('Guia');
    expect(links[6].textContent).toContain('Ciclo do Ivy & Browser');
    expect(links[6].textContent).toContain('Lab');
    expect(links[7].textContent).toContain('Guia');
    expect(links[8].textContent).toContain('Árvore de DI & Modificadores');
    expect(links[8].textContent).toContain('Lab');
    expect(compiled.textContent).toContain('Signals & dados assíncronos');
    expect(links[9].textContent).toContain('Resumo');
    expect(links[10].textContent).toContain('Signal & linkedSignal');
    expect(compiled.querySelector('[data-testid="nav-group-reactivity"] svg')).toBeTruthy();

    // Home, Lifecycle, Change Detection, Rendering and DI groups each render their SVG icon
    expect(links[0].querySelector('svg')).toBeTruthy();
    expect(links[1].querySelector('svg')).toBeTruthy();
    expect(
      compiled.querySelector('[data-testid="nav-group-change-detection"] svg')
    ).toBeTruthy();
    expect(compiled.querySelector('[data-testid="nav-group-rendering"] svg')).toBeTruthy();
    expect(
      compiled.querySelector('[data-testid="nav-group-dependency-injection"] svg')
    ).toBeTruthy();

    // Home has exact: true so it is inactive on /life-cycle/sub; Lifecycle has exact: false so it stays active
    expect(links[0].classList.contains('ng-active-glow')).toBe(false);
    expect(links[1].classList.contains('ng-active-glow')).toBe(true);

    // Navigating to /change-detection/zoneless highlights the Zoneless child link
    await router.navigateByUrl('/change-detection/zoneless');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(links[1].classList.contains('ng-active-glow')).toBe(false);
    expect(links[2].classList.contains('ng-active-glow')).toBe(false);
    expect(links[3].classList.contains('ng-active-glow')).toBe(false);
    expect(links[4].classList.contains('ng-active-glow')).toBe(true);

    // Navigating to /rendering/ciclo-ivy highlights the Ivy Cycle child link
    await router.navigateByUrl('/rendering/ciclo-ivy');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(links[4].classList.contains('ng-active-glow')).toBe(false);
    expect(links[5].classList.contains('ng-active-glow')).toBe(false);
    expect(links[6].classList.contains('ng-active-glow')).toBe(true);

    // Navigating to /dependency-injection/arvore-di highlights the DI Tree child link
    await router.navigateByUrl('/dependency-injection/arvore-di');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(links[6].classList.contains('ng-active-glow')).toBe(false);
    expect(links[7].classList.contains('ng-active-glow')).toBe(false);
    expect(links[8].classList.contains('ng-active-glow')).toBe(true);

    // Navigating to /reactivity/resource highlights the Resource child link
    await router.navigateByUrl('/reactivity/resource');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(links[9].classList.contains('ng-active-glow')).toBe(false);
    expect(links[12].classList.contains('ng-active-glow')).toBe(true);
  });

  it('should toggle Change Detection, Rendering and DI group children when clicking the group buttons', () => {
    const fixture = TestBed.createComponent(Sidebar);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const cdGroupBtn = compiled.querySelector(
      '[data-testid="nav-group-change-detection"]'
    ) as HTMLButtonElement;
    const renderingGroupBtn = compiled.querySelector(
      '[data-testid="nav-group-rendering"]'
    ) as HTMLButtonElement;
    const diGroupBtn = compiled.querySelector(
      '[data-testid="nav-group-dependency-injection"]'
    ) as HTMLButtonElement;

    expect(cdGroupBtn.getAttribute('aria-expanded')).toBe('true');
    expect(renderingGroupBtn.getAttribute('aria-expanded')).toBe('true');
    expect(diGroupBtn.getAttribute('aria-expanded')).toBe('true');
    expect(compiled.querySelectorAll('nav a')).toHaveLength(13);

    cdGroupBtn.click();
    fixture.detectChanges();

    expect(cdGroupBtn.getAttribute('aria-expanded')).toBe('false');
    expect(compiled.querySelectorAll('nav a')).toHaveLength(10);

    renderingGroupBtn.click();
    fixture.detectChanges();

    expect(renderingGroupBtn.getAttribute('aria-expanded')).toBe('false');
    expect(compiled.querySelectorAll('nav a')).toHaveLength(8);

    diGroupBtn.click();
    fixture.detectChanges();

    expect(diGroupBtn.getAttribute('aria-expanded')).toBe('false');
    expect(compiled.querySelectorAll('nav a')).toHaveLength(6);

    cdGroupBtn.click();
    renderingGroupBtn.click();
    diGroupBtn.click();
    fixture.detectChanges();

    expect(cdGroupBtn.getAttribute('aria-expanded')).toBe('true');
    expect(renderingGroupBtn.getAttribute('aria-expanded')).toBe('true');
    expect(diGroupBtn.getAttribute('aria-expanded')).toBe('true');
    expect(compiled.querySelectorAll('nav a')).toHaveLength(13);
  });

  it('should collapse and expand the sidebar keeping active highlight on child routes', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/change-detection/zoneless');

    const fixture = TestBed.createComponent(Sidebar);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const aside = compiled.querySelector('aside') as HTMLElement;
    const toggleBtn = compiled.querySelector('[data-testid="sidebar-toggle"]') as HTMLButtonElement;

    expect(aside.getAttribute('data-collapsed')).toBe('false');
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('true');
    expect(compiled.textContent).toContain('Learn Angular');

    toggleBtn.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(aside.getAttribute('data-collapsed')).toBe('true');
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('false');
    expect(compiled.textContent).not.toContain('Learn Angular');

    // Collapsed mode exposes top-level Change Detection, Rendering and DI links with exact: false
    const collapsedLinks = Array.from(compiled.querySelectorAll('nav a'));
    expect(collapsedLinks).toHaveLength(6);
    expect(collapsedLinks[2].getAttribute('href')).toBe('/change-detection');
    expect(collapsedLinks[2].classList.contains('ng-active-glow')).toBe(true);
    expect(collapsedLinks[3].getAttribute('href')).toBe('/rendering');
    expect(collapsedLinks[4].getAttribute('href')).toBe('/dependency-injection');
    expect(collapsedLinks[5].getAttribute('href')).toBe('/reactivity');

    await router.navigateByUrl('/rendering/ciclo-ivy');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(collapsedLinks[3].classList.contains('ng-active-glow')).toBe(true);

    await router.navigateByUrl('/dependency-injection/arvore-di');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(collapsedLinks[4].classList.contains('ng-active-glow')).toBe(true);

    toggleBtn.click();
    fixture.detectChanges();

    expect(aside.getAttribute('data-collapsed')).toBe('false');
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('true');
    expect(compiled.textContent).toContain('Learn Angular');
  });
});
