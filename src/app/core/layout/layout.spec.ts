import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AppRoute } from '@routing';
import { Layout } from './layout';

@Component({ template: '' })
class DummyPage {}

const testRoutes: AppRoute[] = [
  {
    path: '',
    component: DummyPage,
    title: 'Home',
    data: { docsUrl: 'https://angular.dev/overview' },
  },
  {
    path: 'life-cycle',
    component: DummyPage,
    title: 'Life Cycle',
    data: {
      docsUrl: 'https://angular.dev/guide/components/lifecycle',
      seo: {
        title: 'SEO',
        description: 'Desc',
        faq: [{ question: 'Pergunta?', answer: 'Resposta.' }],
      },
    },
  },
  {
    path: 'blocked',
    component: DummyPage,
    canActivate: [() => false],
  },
];

describe('Layout', () => {
  let component: Layout;
  let fixture: ComponentFixture<Layout>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Layout],
      providers: [provideRouter(testRoutes)],
    }).compileComponents();

    router = TestBed.inject(Router);
    await router.navigateByUrl('/');

    fixture = TestBed.createComponent(Layout);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  function scrollContainer(): HTMLElement {
    return (fixture.nativeElement as HTMLElement).querySelector(
      '[data-testid="layout-scroll-container"]'
    ) as HTMLElement;
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the sidebar and header with initial route data', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-sidebar')).toBeTruthy();

    const header = compiled.querySelector('app-header');
    expect(header).toBeTruthy();
    expect(header?.querySelector('[data-testid="header-title"]')?.textContent?.trim()).toBe('Home');
    expect(header?.querySelector('a')?.getAttribute('href')).toBe('https://angular.dev/overview');
  });

  it('should update header inputs and reset scroll position to top when route changes', async () => {
    const container = scrollContainer();
    container.scrollTop = 350;
    expect(container.scrollTop).toBe(350);

    await router.navigateByUrl('/life-cycle');
    fixture.detectChanges();

    expect(container.scrollTop).toBe(0);
    const compiled = fixture.nativeElement as HTMLElement;
    const header = compiled.querySelector('app-header');
    expect(header?.querySelector('[data-testid="header-title"]')?.textContent?.trim()).toBe('Life Cycle');
    expect(header?.querySelector('a')?.getAttribute('href')).toBe(
      'https://angular.dev/guide/components/lifecycle'
    );
  });

  it('should render the SEO FAQ only on routes that define it', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('[data-testid="seo-faq"]')).toBeNull();

    await router.navigateByUrl('/life-cycle');
    fixture.detectChanges();

    expect(compiled.querySelector('[data-testid="seo-faq"] h3')?.textContent?.trim()).toBe(
      'Pergunta?'
    );
  });

  it('should preserve scroll position when navigation is blocked before NavigationEnd', async () => {
    const container = scrollContainer();
    container.scrollTop = 250;

    const navigated = await router.navigateByUrl('/blocked');
    fixture.detectChanges();

    expect(navigated).toBe(false);
    expect(container.scrollTop).toBe(250);
  });

  it('should unsubscribe router events on destroy', async () => {
    const container = scrollContainer();
    fixture.destroy();

    container.scrollTop = 180;
    await router.navigateByUrl('/life-cycle');
    expect(container.scrollTop).toBe(180);
  });

  it('should safely handle navigation when scroll container is absent', async () => {
    scrollContainer().remove();

    await expect(router.navigateByUrl('/life-cycle')).resolves.toBe(true);
  });

  describe('gaveta de navegação', () => {
    const query = (selector: string) =>
      (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(selector);

    afterEach(() => vi.unstubAllGlobals());

    function resize(isDesktop: boolean): void {
      vi.stubGlobal('matchMedia', () => ({ matches: isDesktop }));
      window.dispatchEvent(new Event('resize'));
    }

    async function openMenu(): Promise<void> {
      document.body.append(fixture.nativeElement);
      query('[data-testid="menu-open"]')?.click();
      await fixture.whenStable();
    }

    function expectOpen(isOpen: boolean): void {
      expect(query('[data-testid="menu-open"]')?.getAttribute('aria-expanded')).toBe(`${isOpen}`);
      expect(query('aside')?.classList.contains('invisible')).toBe(!isOpen);
      expect(query('[data-testid="menu-backdrop"]') !== null).toBe(isOpen);
      expect(scrollContainer().inert).toBe(isOpen);
    }

    it('should start closed, open from the header and move focus into the drawer', async () => {
      expectOpen(false);
      await openMenu();
      expectOpen(true);
      expect(document.activeElement).toBe(query('[data-testid="menu-close"]'));
    });

    it.each<[string, () => unknown]>([
      ['close button', () => query('[data-testid="menu-close"]')?.click()],
      ['backdrop', () => query('[data-testid="menu-backdrop"]')?.click()],
      ['link of the current page', () => query('nav a')?.click()],
      ['Escape', () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))],
      ['resize to desktop', () => resize(true)],
      ['navigation', () => router.navigateByUrl('/life-cycle')],
    ])('should close and return focus to the menu button on %s', async (_, close) => {
      await openMenu();
      await close();
      await fixture.whenStable();
      expectOpen(false);
      expect(document.activeElement).toBe(query('[data-testid="menu-open"]'));
    });

    it('should stay open when a resize does not reach the desktop breakpoint', async () => {
      await openMenu();
      resize(false);
      await fixture.whenStable();
      expectOpen(true);
    });

    it('should show labels in the drawer even when the desktop sidebar is collapsed', async () => {
      query('[data-testid="sidebar-toggle"]')?.click();
      await fixture.whenStable();
      expect(query('aside')?.dataset['collapsed']).toBe('true');

      resize(false);
      await openMenu();
      expect(query('aside')?.dataset['collapsed']).toBe('false');

      query('[data-testid="menu-close"]')?.click();
      await fixture.whenStable();
      expect(query('aside')?.dataset['collapsed']).toBe('false');

      resize(true);
      await fixture.whenStable();
      expect(query('aside')?.dataset['collapsed']).toBe('true');
    });
  });
});
