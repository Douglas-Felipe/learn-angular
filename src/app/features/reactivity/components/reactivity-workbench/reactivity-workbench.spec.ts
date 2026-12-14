import { ComponentFixture, TestBed } from '@angular/core/testing';
import { routes } from '../../../../app.routes';
import { REACTIVITY_PLAYBACK_INTERVAL_MS } from '../../data/reactivity-graph.data';
import { ReactivityWorkbench } from './reactivity-workbench';

describe('ReactivityWorkbench', () => {
  let fixture: ComponentFixture<ReactivityWorkbench>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ReactivityWorkbench);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const query = (selector: string): HTMLElement =>
    (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(selector)!;
  const text = (testId: string): string => query(`[data-testid="${testId}"]`).textContent!.trim();
  const click = (selector: string): void => {
    query(selector).click();
    fixture.detectChanges();
  };
  const status = (node: string): string | null =>
    query(`[data-node="${node}"]`).getAttribute('data-status');

  it('should be lazy loaded by the /reactivity route', async () => {
    const route = routes.find(({ path }) => path === 'reactivity');

    expect(await route?.loadComponent?.()).toBe(ReactivityWorkbench);
    expect(route?.data?.docsUrl).toBe('https://angular.dev/guide/signals');
  });

  it('should start at the stable step of the first scenario', () => {
    expect(text('step-phase')).toBe('Estável');
    expect(text('scenario-description')).toContain('dois caminhos');
    expect(query('[data-scenario="diamond"]').getAttribute('aria-pressed')).toBe('true');
    expect(query('[data-scenario="diamond"]').className).toContain('bg-ng-purple/15');
    expect(query('[data-scenario="lazy"]').getAttribute('aria-pressed')).toBe('false');
    expect(query('[data-scenario="lazy"]').className).not.toContain('bg-ng-purple/15');
    expect(query('[data-testid="reactivity-prev-btn"]').hasAttribute('disabled')).toBe(true);
    expect(query('[data-testid="reactivity-graph"]').getAttribute('aria-label')).toBe(
      'Grafo de reatividade. preco: 50, limpo; quantidade: 2, limpo; subtotal: 100, limpo; ' +
        'frete: Padrão, limpo; total: 120, limpo; registro: 120, limpo; parcela: —, nunca lido',
    );
    expect(query('[data-phase-block="quantidade"]').className).toContain('opacity-45');
  });

  it('should walk through write, push and pull updating graph, edges and code', () => {
    click('[data-testid="reactivity-next-btn"]');
    expect(text('step-title')).toBe('quantidade.set(4)');
    expect(status('quantidade')).toBe('written');
    expect(query('[data-phase-block="quantidade"]').textContent).toContain(
      '[DEBUG] quantidade.set(4)',
    );
    expect(query('[data-phase-block="quantidade"]').className).toContain('bg-ng-purple/10');
    expect(query('[data-step="1"]').getAttribute('aria-current')).toBe('step');
    expect(query('[data-step="1"]').className).toContain('border-ng-purple');

    click('[data-testid="reactivity-next-btn"]');
    const pushed = query('[data-edge="quantidade->subtotal"]');
    expect(status('total')).toBe('dirty');
    expect(pushed.getAttribute('data-flow')).toBe('push');
    expect(pushed.getAttribute('class')).toBe('stroke-ng-warning');
    expect(pushed.getAttribute('marker-end')).toBe('url(#reactivity-push-arrow)');
    expect(pushed.getAttribute('x1')).toBe('168');
    expect(pushed.getAttribute('y1')).toBe('272');
    expect(pushed.getAttribute('x2')).toBe('202');
    expect(pushed.getAttribute('y2')).toBe('185');
    expect(query('[data-edge="total->parcela"]').getAttribute('data-flow')).toBe('none');
    expect(query('[data-edge="total->parcela"]').getAttribute('class')).toContain('opacity-40');
    expect(query('[data-edge="total->parcela"]').getAttribute('stroke-dasharray')).toBe('6 5');
    expect(pushed.getAttribute('stroke-dasharray')).toBeNull();

    click('[data-step="7"]');
    expect(text('step-phase')).toBe('Effect');
    expect(query('[data-edge="total->registro"]').getAttribute('marker-start')).toBe(
      'url(#reactivity-pull-arrow)',
    );
    expect(query('[data-testid="reactivity-next-btn"]').hasAttribute('disabled')).toBe(true);

    click('[data-testid="reactivity-prev-btn"]');
    expect(text('step-title')).toBe('total recalcula: 120 → 200');

    click('[data-testid="reactivity-reset-btn"]');
    expect(text('step-phase')).toBe('Estável');
  });

  it('should restart from the first step when switching scenarios', () => {
    click('[data-step="7"]');
    click('[data-scenario="same-value"]');

    expect(text('step-phase')).toBe('Estável');
    expect((fixture.nativeElement as HTMLElement).querySelectorAll('[data-step]')).toHaveLength(2);
    expect(query('[data-scenario="same-value"]').getAttribute('aria-pressed')).toBe('true');
  });

  it('should advance automatically while auto-play is on', () => {
    vi.useFakeTimers();
    const play = '[data-testid="reactivity-play-btn"]';

    click(play);
    expect(query(play).getAttribute('aria-label')).toBe('Pausar Auto-Play');

    vi.advanceTimersByTime(REACTIVITY_PLAYBACK_INTERVAL_MS);
    fixture.detectChanges();
    expect(text('step-title')).toBe('quantidade.set(4)');

    click(play);
    vi.advanceTimersByTime(REACTIVITY_PLAYBACK_INTERVAL_MS);
    fixture.detectChanges();
    expect(text('step-title')).toBe('quantidade.set(4)');
  });
});
