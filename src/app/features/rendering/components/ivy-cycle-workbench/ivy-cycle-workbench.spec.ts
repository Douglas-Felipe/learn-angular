import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import {
  IVY_PLAYBACK_INTERVAL_MS,
  TRIGGER_PULSE_DURATION_MS,
} from '../../data/ivy-cycle.data';
import { IvyCycleWorkbench } from './ivy-cycle-workbench';

describe('IvyCycleWorkbench', () => {
  let fixture: ComponentFixture<IvyCycleWorkbench>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvyCycleWorkbench],
    }).compileComponents();

    fixture = TestBed.createComponent(IvyCycleWorkbench);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should render all 4 horizontal layers and 3 arrows in initial unchanged state', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('[data-testid="layer-trigger"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="layer-template"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="layer-memory"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="layer-dom"]')).toBeTruthy();

    expect(compiled.querySelector('[data-testid="flow-arrow-0"]')?.getAttribute('data-arrow-state')).toBe('idle');
    expect(compiled.querySelector('[data-testid="flow-arrow-1"]')?.getAttribute('data-arrow-state')).toBe('idle');
    expect(compiled.querySelector('[data-testid="flow-arrow-2"]')?.getAttribute('data-arrow-state')).toBe('idle');

    expect(compiled.querySelector('[data-testid="trigger-clicks-text"]')?.textContent).toContain('0');
    expect(compiled.querySelector('[data-testid="dom-clicks-value"]')?.textContent?.trim()).toBe('0');
    expect(compiled.querySelector('[data-testid="memory-badge-title"]')?.textContent?.trim()).toBe(
      'Sem mudança (ignorado)'
    );
    expect(compiled.querySelector('[data-testid="memory-badge-clicks"]')?.textContent?.trim()).toBe(
      'Sem mudança (ignorado)'
    );
    expect(compiled.querySelector('[data-testid="dom-updated-badge"]')).toBeNull();

    expect(compiled.querySelector('[data-testid="layer-ivy-fn-trigger"]')?.textContent).toContain(
      'ɵɵlistener'
    );
    expect(compiled.querySelector('[data-testid="layer-ivy-fn-template"]')?.textContent).toContain(
      'ɵɵadvance'
    );
    expect(compiled.querySelector('[data-testid="layer-ivy-fn-memory"]')?.textContent).toContain(
      'ɵɵtextInterpolate1'
    );
    expect(compiled.querySelector('[data-testid="layer-ivy-fn-dom"]')?.textContent).toContain(
      'Renderer2.setValue'
    );
  });

  it('should trigger event pulse, step through all 4 explanations, and flash DOM only on step 4', () => {
    vi.useFakeTimers();
    const compiled = fixture.nativeElement as HTMLElement;

    const triggerBtn = compiled.querySelector('[data-testid="trigger-event-btn"]') as HTMLButtonElement;
    const cardBtn = compiled.querySelector('[data-testid="card-increment-btn"]') as HTMLButtonElement;
    const nextBtn = compiled.querySelector('[data-testid="ivy-next-btn"]') as HTMLButtonElement;
    const prevBtn = compiled.querySelector('[data-testid="ivy-prev-btn"]') as HTMLButtonElement;

    triggerBtn.click();
    fixture.detectChanges();

    // Step 1: Trigger active, button pulsing, DOM still shows 0
    expect(cardBtn.classList.contains('ivy-trigger-pulse')).toBe(true);
    expect(compiled.querySelector('[data-testid="trigger-clicks-text"]')?.textContent).toContain('1');
    expect(compiled.querySelector('[data-testid="dom-clicks-value"]')?.textContent?.trim()).toBe('0');
    expect(compiled.querySelector('[data-testid="ivy-step-explanation"]')?.textContent).toContain(
      'O usuário interagiu com o componente'
    );
    expect(compiled.querySelector('[data-testid="ivy-step-function"]')?.textContent).toContain(
      'ɵɵlistener'
    );
    expect(compiled.querySelector('[data-testid="ivy-step-detail"]')?.textContent).toContain(
      'Signal atualizado'
    );
    expect(compiled.querySelector('[data-testid="ivy-step-takeaway"]')?.textContent).toContain(
      'Por que isso importa:'
    );
    expect(compiled.querySelector('[data-testid="memory-badge-clicks"]')?.textContent?.trim()).toBe(
      'Mudou! Atualizar tela'
    );

    vi.advanceTimersByTime(TRIGGER_PULSE_DURATION_MS);
    fixture.detectChanges();
    expect(cardBtn.classList.contains('ivy-trigger-pulse')).toBe(false);

    // Step 2: Template mold active, arrow 0 active
    nextBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="layer-template"]')?.getAttribute('data-layer-state')).toBe(
      'active'
    );
    expect(compiled.querySelector('[data-testid="flow-arrow-0"]')?.classList.contains('ivy-arrow-active')).toBe(
      true
    );
    expect(compiled.querySelector('[data-testid="ivy-step-explanation"]')?.textContent).toContain(
      'O Ivy consulta o molde do componente'
    );
    expect(compiled.querySelector('[data-testid="ivy-step-function"]')?.textContent).toContain(
      'ɵɵadvance'
    );
    expect(compiled.querySelector('[data-testid="ivy-step-detail"]')?.textContent).toContain(
      'TView'
    );
    expect(compiled.querySelector('[data-testid="dom-clicks-value"]')?.textContent?.trim()).toBe('0');

    // Step 3: Memory comparison active, pill classes reflect done/active/pending
    nextBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="layer-memory"]')?.getAttribute('data-layer-state')).toBe(
      'active'
    );
    expect(compiled.querySelector('[data-step-id="trigger"]')?.classList.contains('border-ng-success/40')).toBe(
      true
    );
    expect(compiled.querySelector('[data-step-id="memory"]')?.classList.contains('border-ng-purple')).toBe(
      true
    );
    expect(compiled.querySelector('[data-step-id="dom"]')?.classList.contains('border-ng-border')).toBe(
      true
    );
    expect(compiled.querySelector('[data-testid="ivy-step-explanation"]')?.textContent).toContain(
      'Ele compara os valores novos'
    );
    expect(compiled.querySelector('[data-testid="ivy-step-function"]')?.textContent).toContain(
      'ɵɵtextInterpolate1'
    );
    expect(compiled.querySelector('[data-testid="ivy-step-detail"]')?.textContent).toContain(
      'LView'
    );
    expect(compiled.querySelector('[data-testid="dom-clicks-value"]')?.textContent?.trim()).toBe('0');

    // Step 4: DOM updates surgically to 1 and flashes
    nextBtn.click();
    fixture.detectChanges();
    expect(nextBtn.disabled).toBe(true);
    expect(compiled.querySelector('[data-testid="layer-dom"]')?.getAttribute('data-layer-state')).toBe(
      'active'
    );
    expect(compiled.querySelector('[data-testid="dom-clicks-value"]')?.textContent?.trim()).toBe('1');
    expect(compiled.querySelector('[data-testid="dom-dynamic-clicks"]')?.classList.contains('ivy-dom-flash')).toBe(
      true
    );
    expect(compiled.querySelector('[data-testid="dom-updated-badge"]')?.textContent?.trim()).toBe(
      'Atualizado!'
    );
    expect(compiled.querySelector('[data-testid="ivy-step-explanation"]')?.textContent).toContain(
      'Apenas o elemento cujo valor mudou'
    );
    expect(compiled.querySelector('[data-testid="ivy-step-function"]')?.textContent).toContain(
      'Renderer2.setValue'
    );
    expect(compiled.querySelector('[data-testid="ivy-step-detail"]')?.textContent).toContain(
      'Renderer2'
    );

    // Clicking card's own +1 button increments to 2 and resets back to step 1
    cardBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="trigger-clicks-text"]')?.textContent).toContain('2');
    expect(compiled.querySelector('[data-testid="dom-clicks-value"]')?.textContent?.trim()).toBe('1');
    expect(prevBtn.disabled).toBe(true);
  });

  it('should auto-trigger event on Auto-Play from 0->0, support pause/prev/goToStep/reset, and clean timer on destroy', () => {
    vi.useFakeTimers();
    const compiled = fixture.nativeElement as HTMLElement;

    const playBtn = compiled.querySelector('[data-testid="ivy-play-btn"]') as HTMLButtonElement;
    const prevBtn = compiled.querySelector('[data-testid="ivy-prev-btn"]') as HTMLButtonElement;
    const resetBtn = compiled.querySelector('[data-testid="ivy-reset-btn"]') as HTMLButtonElement;
    const cardBtn = compiled.querySelector('[data-testid="card-increment-btn"]') as HTMLButtonElement;

    // Auto-Play from initial 0->0 automatically triggers +1 event and starts advancing
    playBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="trigger-clicks-text"]')?.textContent).toContain('1');
    expect(playBtn.getAttribute('aria-label')).toBe('Pausar Auto-Play');

    vi.advanceTimersByTime(IVY_PLAYBACK_INTERVAL_MS);
    fixture.detectChanges();
    expect(compiled.querySelector('[data-step-id="template"]')?.getAttribute('aria-current')).toBe('step');

    // Pause keeps step without re-triggering event when resuming
    playBtn.click();
    fixture.detectChanges();
    expect(playBtn.getAttribute('aria-label')).toBe('Iniciar Auto-Play');
    playBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="trigger-clicks-text"]')?.textContent).toContain('1');

    // Manual prev and direct pill navigation
    prevBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-step-id="trigger"]')?.getAttribute('aria-current')).toBe('step');

    (compiled.querySelector('[data-step-id="memory"]') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-step-id="memory"]')?.getAttribute('aria-current')).toBe('step');

    // Reset clears active pulse timer and returns clicks to 0
    const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout');
    cardBtn.click();
    fixture.detectChanges();
    expect(cardBtn.classList.contains('ivy-trigger-pulse')).toBe(true);

    resetBtn.click();
    fixture.detectChanges();
    expect(clearTimeoutSpy).toHaveBeenCalled();
    expect(cardBtn.classList.contains('ivy-trigger-pulse')).toBe(false);
    expect(compiled.querySelector('[data-testid="trigger-clicks-text"]')?.textContent).toContain('0');
    expect(compiled.querySelector('[data-testid="dom-clicks-value"]')?.textContent?.trim()).toBe('0');

    // Destroy cleans pending pulse timer
    clearTimeoutSpy.mockClear();
    cardBtn.click();
    fixture.destroy();
    expect(clearTimeoutSpy).toHaveBeenCalled();
    clearTimeoutSpy.mockRestore();
  });
});
