import { TestBed } from '@angular/core/testing';
import { RACE_DELAYS_MS, RACE_SWITCH_MS } from '../../data/resource-guide.data';
import { RaceDemo } from './race-demo';

describe('RaceDemo', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should show the wrong person only in the manual version, on every run', async () => {
    vi.useFakeTimers();
    const fixture = TestBed.createComponent(RaceDemo);
    const root = fixture.nativeElement as HTMLElement;
    const advance = async (ms: number): Promise<void> => {
      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(ms);
      fixture.detectChanges();
    };
    const shown = (id: string): string =>
      root.querySelector(`[data-race-panel="${id}"] [data-testid="race-shown"]`)!.textContent!;
    const button = (): HTMLButtonElement => root.querySelector('[data-testid="race-run-btn"]')!;

    await advance(0);
    expect(shown('manual')).toContain('Vazio');

    for (let run = 0; run < 2; run++) {
      button().click();
      await advance(RACE_SWITCH_MS);
      expect(button().disabled).toBe(true);
      expect(shown('resource')).toContain('Carregando');

      await advance(RACE_DELAYS_MS.bruno);
      expect(shown('manual')).toContain('Bruno Lima');
      expect(shown('resource')).toContain('Bruno Lima');

      await advance(RACE_DELAYS_MS.ana);
      expect(shown('manual')).toContain('Ana Souza');
      expect(shown('manual')).toContain('Pessoa errada');
      expect(shown('resource')).toContain('Bruno Lima');
      expect(shown('resource')).not.toContain('Pessoa errada');
      expect(button().disabled).toBe(false);
    }
  });
});
