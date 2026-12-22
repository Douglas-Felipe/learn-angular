import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FAKE_API_DELAY_MS } from '../../data/resource-demo.data';
import { ResourceWorkbench } from './resource-workbench';

describe('ResourceWorkbench', () => {
  let fixture: ComponentFixture<ResourceWorkbench>;

  beforeEach(async () => {
    vi.useFakeTimers();
    fixture = TestBed.createComponent(ResourceWorkbench);
    await advance(0);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const advance = async (ms: number): Promise<void> => {
    fixture.detectChanges();
    await vi.advanceTimersByTimeAsync(ms);
    fixture.detectChanges();
  };
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const query = (selector: string): HTMLElement => root().querySelector<HTMLElement>(selector)!;
  const text = (id: string): string => query(`[data-testid="resource-${id}"]`).textContent!.trim();
  const isDisabled = (id: string): boolean =>
    query(`[data-testid="resource-${id}-btn"]`).hasAttribute('disabled');
  const click = async (selector: string): Promise<void> => {
    query(selector).click();
    await advance(0);
  };
  const requests = (): string[] =>
    [...root().querySelectorAll('[data-testid="resource-request"]')].map((item) =>
      [...item.children].map((part) => part.textContent!.trim()).join(' '),
    );

  it('should stay idle without requests while nobody is selected', () => {
    expect(text('status')).toBe('idle');
    expect(text('params')).toBe('ninguém');
    expect(text('value')).toContain('Vazio');
    expect(requests()).toEqual([]);
    expect(isDisabled('reload')).toBe(true);
    expect(isDisabled('edit')).toBe(true);
    expect(query('[data-user="none"]').getAttribute('aria-pressed')).toBe('true');
  });

  it('should load the selected user', async () => {
    await click('[data-user="ana"]');
    expect(text('status')).toBe('loading');
    expect(text('value')).toContain('Carregando');
    expect(requests()).toEqual(['#1 ana em andamento']);
    expect(isDisabled('reload')).toBe(true);

    await advance(FAKE_API_DELAY_MS);
    expect(text('status')).toBe('resolved');
    expect(text('value')).toContain('Ana Souza');
    expect(requests()).toEqual(['#1 ana respondido']);
    expect(query('[data-status="resolved"]').getAttribute('aria-current')).toBe('true');
    expect(query('[data-status="idle"]').getAttribute('aria-current')).toBeNull();
  });

  it('should cancel the previous request when the user changes midway', async () => {
    await click('[data-user="ana"]');
    await advance(FAKE_API_DELAY_MS / 2);
    await click('[data-user="bruno"]');
    expect(requests()).toEqual(['#1 ana cancelado', '#2 bruno em andamento']);

    await advance(FAKE_API_DELAY_MS);
    expect(text('value')).toContain('Bruno Lima');
    expect(requests()).toEqual(['#1 ana cancelado', '#2 bruno respondido']);
  });

  it('should keep the current value on screen while reloading', async () => {
    await click('[data-user="ana"]');
    await advance(FAKE_API_DELAY_MS);
    await click('[data-testid="resource-reload-btn"]');

    expect(text('status')).toBe('reloading');
    expect(text('value')).toContain('Ana Souza');
    expect(text('explanation')).toContain('O valor antigo continua na tela');

    await advance(FAKE_API_DELAY_MS);
    expect(text('status')).toBe('resolved');
    expect(requests()).toHaveLength(2);
  });

  it('should show the error state and recover with another user', async () => {
    await click('[data-user="zeca"]');
    await advance(FAKE_API_DELAY_MS);

    expect(text('status')).toBe('error');
    expect(text('value')).toContain('Não deu para carregar');
    expect(requests()).toEqual(['#1 zeca falhou']);
    expect(isDisabled('edit')).toBe(true);

    await click('[data-testid="resource-reload-btn"]');
    expect(text('status')).toBe('reloading');
    expect(text('value')).toContain('Carregando');
    expect(text('value')).not.toContain('Não deu para carregar');
    expect(text('explanation')).toContain('A busca anterior falhou');

    await advance(FAKE_API_DELAY_MS);
    expect(text('status')).toBe('error');
    expect(text('value')).toContain('Não deu para carregar');

    await click('[data-user="ana"]');
    await advance(FAKE_API_DELAY_MS);
    expect(text('status')).toBe('resolved');
  });

  it('should show loading instead of the old error while reloading after a failure', async () => {
    await click('[data-user="zeca"]');
    await advance(FAKE_API_DELAY_MS);
    await click('[data-testid="resource-reload-btn"]');

    expect(text('status')).toBe('reloading');
    expect(text('value')).toContain('Carregando');
    expect(text('value')).not.toContain('Não deu para carregar');
  });

  it('should ignore, but not cancel, the pending response when nobody is selected', async () => {
    await click('[data-user="ana"]');
    expect(text('explanation')).toContain('a resposta é ignorada');
    await click('[data-user="none"]');
    expect(requests()).toEqual(['#1 ana em andamento']);

    await advance(FAKE_API_DELAY_MS);
    expect(requests()).toEqual(['#1 ana respondido']);
    expect(text('status')).toBe('idle');
    expect(text('value')).toContain('Vazio');
  });

  it('should set a local value without a new request', async () => {
    await click('[data-user="ana"]');
    await advance(FAKE_API_DELAY_MS);
    await click('[data-testid="resource-edit-btn"]');

    expect(text('status')).toBe('local');
    expect(text('value')).toContain('Nome editado na tela');
    expect(requests()).toHaveLength(1);
  });
});
