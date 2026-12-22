import { TestBed } from '@angular/core/testing';
import { DRAFT_SAVE_DELAY_MS } from '../../data/effect-guide.data';
import { DraftDemo } from './draft-demo';

describe('DraftDemo', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should save every keystroke without cleanup and once with onCleanup', () => {
    vi.useFakeTimers();
    const fixture = TestBed.createComponent(DraftDemo);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const input = root.querySelector<HTMLInputElement>('[data-testid="draft-input"]')!;
    const panel = (id: string): string[] =>
      ['saves', 'last'].map((part) =>
        root
          .querySelector(`[data-draft-panel="${id}"] [data-testid="draft-${part}"]`)!
          .textContent!.trim(),
      );

    vi.advanceTimersByTime(DRAFT_SAVE_DELAY_MS);
    fixture.detectChanges();
    expect(panel('leaky')).toEqual(['0', 'Último: nada ainda']);

    for (const value of ['o', 'ol', 'olá']) {
      input.value = value;
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
    }
    vi.advanceTimersByTime(DRAFT_SAVE_DELAY_MS);
    fixture.detectChanges();

    expect(panel('leaky')).toEqual(['3', 'Último: olá']);
    expect(panel('clean')).toEqual(['1', 'Último: olá']);
  });
});
