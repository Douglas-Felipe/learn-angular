import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UntrackedDemo } from './untracked-demo';

describe('UntrackedDemo', () => {
  let fixture: ComponentFixture<UntrackedDemo>;

  beforeEach(() => {
    fixture = TestBed.createComponent(UntrackedDemo);
    fixture.detectChanges();
  });

  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const click = (id: 'counter' | 'user'): void => {
    root().querySelector<HTMLElement>(`[data-testid="untracked-${id}-btn"]`)!.click();
    fixture.detectChanges();
  };
  const panel = (id: 'tracked' | 'untracked') => {
    const element = root().querySelector<HTMLElement>(`[data-panel="${id}"]`)!;
    return {
      effect: element
        .querySelector('[data-testid="effect-box"]')!
        .textContent!.replace(/\s+/g, ' ')
        .trim(),
      logs: [...element.querySelectorAll('ol li')].map((li) => li.textContent!.trim()),
      links: [...element.querySelectorAll('[data-link]')].map((li) =>
        li.getAttribute('data-state'),
      ),
    };
  };
  const feedback = (): string =>
    root().querySelector('[data-testid="untracked-feedback"]')!.textContent!;

  it('should run both effects once on start', () => {
    for (const id of ['tracked', 'untracked'] as const) {
      expect(panel(id).effect).toContain('rodou');
      expect(panel(id).logs).toEqual(['1. Usuário Ana, contador 0']);
    }
    expect(panel('tracked').links).toEqual(['connected', 'connected']);
    expect(panel('untracked').links).toEqual(['connected', 'disconnected']);
    expect(feedback()).toContain('ao abrir a tela');
  });

  it('should rerun only the effect without untracked when the counter changes', () => {
    click('counter');

    expect(panel('tracked').effect).toContain('rodoutotal: 2x');
    expect(panel('tracked').links).toEqual(['connected', 'fired']);
    expect(panel('untracked').effect).toContain('ficou paradototal: 1x');
    expect(panel('untracked').links).toEqual(['connected', 'disconnected']);
    expect(feedback()).toContain('O contador mudou');
  });

  it('should rerun both on user change, reading the latest counter', () => {
    click('counter');
    click('counter');
    click('user');

    expect(panel('untracked').effect).toContain('rodoutotal: 2x');
    expect(panel('untracked').links).toEqual(['fired', 'disconnected']);
    expect(panel('untracked').logs).toEqual([
      '1. Usuário Ana, contador 0',
      '2. Usuário Bruno, contador 2',
    ]);
    expect(panel('tracked').logs).toEqual([
      '2. Usuário Ana, contador 1',
      '3. Usuário Ana, contador 2',
      '4. Usuário Bruno, contador 2',
    ]);
    expect(feedback()).toContain('O usuário mudou');
  });

  it('should cycle back to the first user', () => {
    click('user');
    click('user');
    click('user');

    expect(panel('tracked').logs.at(-1)).toBe('4. Usuário Ana, contador 0');
  });
});
