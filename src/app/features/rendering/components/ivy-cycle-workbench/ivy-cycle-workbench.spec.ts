import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import {
  IVY_PLAYBACK_INTERVAL_MS,
  MEMORY_STATUS_BADGES,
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

  it('should start in initial-mount mode (rf & 1 + rf & 2) with 5 layers, 4 arrows, and debugger synced', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    const initialModeBtn = compiled.querySelector('[data-testid="ivy-mode-initial"]') as HTMLButtonElement;
    const updateModeBtn = compiled.querySelector('[data-testid="ivy-mode-update"]') as HTMLButtonElement;

    expect(initialModeBtn.getAttribute('aria-pressed')).toBe('true');
    expect(initialModeBtn.classList.contains('border-ng-purple')).toBe(true);
    expect(updateModeBtn.getAttribute('aria-pressed')).toBe('false');
    expect(updateModeBtn.classList.contains('border-ng-border')).toBe(true);
    expect(
      compiled.querySelector('[data-testid="card-increment-btn"]')?.classList.contains('ivy-trigger-pulse')
    ).toBe(false);

    expect(compiled.querySelector('[data-testid="layer-trigger"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="layer-template"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="layer-memory"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="layer-dom"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="layer-browser"]')).toBeTruthy();

    expect(compiled.querySelector('[data-testid="flow-arrow-0"]')?.getAttribute('data-arrow-state')).toBe('idle');
    expect(compiled.querySelector('[data-testid="flow-arrow-1"]')?.getAttribute('data-arrow-state')).toBe('idle');
    expect(compiled.querySelector('[data-testid="flow-arrow-2"]')?.getAttribute('data-arrow-state')).toBe('idle');
    expect(compiled.querySelector('[data-testid="flow-arrow-3"]')?.getAttribute('data-arrow-state')).toBe('idle');

    // Memory comparison stays hidden until step 3
    expect(compiled.querySelector('[data-testid="memory-badge-title"]')?.textContent?.trim()).toBe(
      MEMORY_STATUS_BADGES.waiting
    );
    expect(compiled.querySelector('[data-testid="memory-badge-clicks"]')?.textContent?.trim()).toBe(
      MEMORY_STATUS_BADGES.waiting
    );

    // Debugger highlights trigger block and shows initial signature
    const debuggerHost = compiled.querySelector('app-code-debugger-shell');
    const browserCardHost = compiled.querySelector('app-ivy-browser-paint-card');
    expect(debuggerHost?.classList.contains('block')).toBe(true);
    expect(browserCardHost?.classList.contains('block')).toBe(true);

    const triggerBlock = compiled.querySelector('[data-phase-block="trigger"]');
    const templateBlock = compiled.querySelector('[data-phase-block="template"]');
    expect(triggerBlock?.classList.contains('opacity-100')).toBe(true);
    expect(triggerBlock?.textContent).toContain('// [DEBUG]');
    expect(templateBlock?.classList.contains('opacity-45')).toBe(true);

    // Technical TermTooltips are rendered and interactive on layers
    expect(compiled.querySelector('[data-testid="workbench-term-render-flags"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="workbench-term-lview"]')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="workbench-term-trigger"]')?.textContent).toContain(
      'firstCreatePass'
    );
    expect(compiled.querySelector('[data-testid="workbench-term-tview"]')?.textContent).toContain(
      'TView'
    );
    expect(compiled.querySelector('[data-testid="workbench-term-rnode"]')?.textContent).toContain(
      'Render Tree (RNode)'
    );

    const bindingUpdatedTrigger = compiled.querySelector(
      '[data-testid="workbench-term-binding-updated"] [data-testid="term-tooltip-trigger"]'
    ) as HTMLButtonElement;
    bindingUpdatedTrigger.click();
    fixture.detectChanges();
    const bindingPopover = compiled.querySelector(
      '[data-testid="workbench-term-binding-updated"] [data-testid="term-tooltip-popover"]'
    ) as HTMLElement;
    expect(bindingPopover).toBeTruthy();
    expect(bindingPopover.textContent).toContain('NO_CHANGE');
  });

  it('should walk through all 5 steps in initial mode including rf & 1 DOM creation and both render hooks', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const nextBtn = compiled.querySelector('[data-testid="ivy-next-btn"]') as HTMLButtonElement;

    // Step 2: Template (rf & 1 + rf & 2)
    nextBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="ivy-step-function"]')?.textContent).toContain('rf & 1');
    expect(compiled.querySelector('[data-phase-block="template"]')?.classList.contains('opacity-100')).toBe(true);
    expect(compiled.querySelector('[data-testid="memory-badge-clicks"]')?.textContent?.trim()).toBe(
      MEMORY_STATUS_BADGES.waiting
    );

    // Step 3: Memory reveals NO_CHANGE -> 1ª escrita
    nextBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="memory-badge-title"]')?.textContent?.trim()).toBe(
      MEMORY_STATUS_BADGES.initialCreate
    );
    expect(compiled.querySelector('[data-testid="memory-badge-clicks"]')?.textContent?.trim()).toBe(
      MEMORY_STATUS_BADGES.initialCreate
    );

    // Step 4: DOM Real creates static and dynamic nodes
    nextBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="dom-title-node"]')?.textContent).toContain('Criado!');
    expect(compiled.querySelector('[data-testid="dom-static-button"]')?.textContent).toContain('Criado (rf & 1)');
    expect(compiled.querySelector('[data-testid="dom-updated-badge"]')?.textContent?.trim()).toBe('Criado!');

    // Step 5: Browser Paint & both afterNextRender + afterEveryRender execute
    nextBtn.click();
    fixture.detectChanges();
    expect(nextBtn.disabled).toBe(true);
    expect(compiled.querySelector('[data-testid="layer-browser"]')?.getAttribute('data-layer-state')).toBe('active');
    expect(compiled.querySelector('[data-testid="browser-paint-status"]')?.textContent).toContain('Pintando frame');
    expect(compiled.querySelector('[data-testid="render-hook-afterNextRender"]')?.getAttribute('data-executed')).toBe('true');
    expect(compiled.querySelector('[data-testid="render-hook-afterEveryRender"]')?.getAttribute('data-executed')).toBe('true');
  });

  it('should switch to update mode on triggerEvent, skip static nodes & afterNextRender, and flash only clicks', () => {
    vi.useFakeTimers();
    const compiled = fixture.nativeElement as HTMLElement;

    const triggerBtn = compiled.querySelector('[data-testid="trigger-event-btn"]') as HTMLButtonElement;
    const cardBtn = compiled.querySelector('[data-testid="card-increment-btn"]') as HTMLButtonElement;
    const nextBtn = compiled.querySelector('[data-testid="ivy-next-btn"]') as HTMLButtonElement;

    triggerBtn.click();
    fixture.detectChanges();

    expect(compiled.querySelector('[data-testid="ivy-mode-update"]')?.getAttribute('aria-pressed')).toBe('true');
    expect(compiled.querySelector('[data-testid="workbench-term-trigger"]')?.textContent).toContain(
      'ReactiveLViewConsumer'
    );
    expect(cardBtn.classList.contains('ivy-trigger-pulse')).toBe(true);
    expect(compiled.querySelector('[data-testid="trigger-clicks-text"]')?.textContent).toContain('1');
    expect(compiled.querySelector('[data-testid="dom-clicks-value"]')?.textContent?.trim()).toBe('0');
    expect(compiled.querySelector('[data-testid="memory-badge-clicks"]')?.textContent?.trim()).toBe(
      MEMORY_STATUS_BADGES.waiting
    );

    // A second click restarts the pulse timer instead of letting the first timeout end it early
    vi.advanceTimersByTime(TRIGGER_PULSE_DURATION_MS - 100);
    triggerBtn.click();
    fixture.detectChanges();
    vi.advanceTimersByTime(200);
    fixture.detectChanges();
    expect(cardBtn.classList.contains('ivy-trigger-pulse')).toBe(true);

    vi.advanceTimersByTime(TRIGGER_PULSE_DURATION_MS);
    fixture.detectChanges();
    expect(cardBtn.classList.contains('ivy-trigger-pulse')).toBe(false);

    // Step 2: rf & 2 advance
    nextBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="flow-arrow-0"]')?.classList.contains('ivy-arrow-active')).toBe(true);
    expect(compiled.querySelector('[data-testid="ivy-step-function"]')?.textContent).toContain('ɵɵadvance');

    // Step 3: Memory reveals title unchanged vs clicks changed
    nextBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="memory-badge-title"]')?.textContent?.trim()).toBe(
      MEMORY_STATUS_BADGES.unchanged
    );
    expect(compiled.querySelector('[data-testid="memory-badge-clicks"]')?.textContent?.trim()).toBe(
      MEMORY_STATUS_BADGES.changed
    );

    // Step 4: DOM updates only clicks (1 -> 2 after the second trigger); title and button remain intact
    nextBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="dom-clicks-value"]')?.textContent?.trim()).toBe('2');
    expect(compiled.querySelector('[data-testid="dom-dynamic-clicks"]')?.classList.contains('ivy-dom-flash')).toBe(true);
    expect(compiled.querySelector('[data-testid="dom-updated-badge"]')?.textContent?.trim()).toBe('Atualizado!');
    expect(compiled.querySelector('[data-testid="dom-title-node"]')?.textContent).toContain('(intacto)');
    expect(compiled.querySelector('[data-testid="dom-static-button"]')?.textContent).toContain('(intacto)');

    // Step 5: Browser Paint -> afterNextRender does NOT run again, afterEveryRender runs
    nextBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="flow-arrow-3"]')?.classList.contains('ivy-arrow-active')).toBe(true);
    expect(compiled.querySelector('[data-testid="render-hook-afterNextRender"]')?.getAttribute('data-executed')).toBe('false');
    expect(compiled.querySelector('[data-testid="render-hook-badge-afterNextRender"]')?.textContent?.trim()).toBe(
      'Não roda novamente'
    );
    expect(compiled.querySelector('[data-testid="render-hook-afterEveryRender"]')?.getAttribute('data-executed')).toBe('true');
  });

  it('should support mode switcher, auto-play, prev/goToStep, reset, and clean timers on destroy', () => {
    vi.useFakeTimers();
    const compiled = fixture.nativeElement as HTMLElement;

    const updateModeBtn = compiled.querySelector('[data-testid="ivy-mode-update"]') as HTMLButtonElement;
    const initialModeBtn = compiled.querySelector('[data-testid="ivy-mode-initial"]') as HTMLButtonElement;
    const playBtn = compiled.querySelector('[data-testid="ivy-play-btn"]') as HTMLButtonElement;
    const prevBtn = compiled.querySelector('[data-testid="ivy-prev-btn"]') as HTMLButtonElement;
    const resetBtn = compiled.querySelector('[data-testid="ivy-reset-btn"]') as HTMLButtonElement;
    const cardBtn = compiled.querySelector('[data-testid="card-increment-btn"]') as HTMLButtonElement;

    // Switching to update mode from initial (0 === 0) seeds a 0 -> 1 change
    updateModeBtn.click();
    fixture.detectChanges();
    expect(updateModeBtn.classList.contains('border-ng-purple')).toBe(true);
    expect(initialModeBtn.classList.contains('border-ng-border')).toBe(true);
    expect(compiled.querySelector('[data-testid="trigger-clicks-text"]')?.textContent).toContain('1');
    expect(compiled.querySelector('[data-testid="dom-clicks-value"]')?.textContent?.trim()).toBe('0');

    // Triggering +1 advances clicks to 1 -> 2, and clicking update mode again preserves 1 -> 2
    cardBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="trigger-clicks-text"]')?.textContent).toContain('2');
    expect(compiled.querySelector('[data-testid="dom-clicks-value"]')?.textContent?.trim()).toBe('1');

    (compiled.querySelector('[data-step-id="memory"]') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-step-id="memory"]')?.getAttribute('aria-current')).toBe('step');

    updateModeBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-step-id="trigger"]')?.getAttribute('aria-current')).toBe('step');
    expect(compiled.querySelector('[data-testid="trigger-clicks-text"]')?.textContent).toContain('2');

    // Auto-Play advances step; triggering +1 mid-playback stops auto-play and returns to step 1
    playBtn.click();
    fixture.detectChanges();
    expect(playBtn.getAttribute('aria-label')).toBe('Pausar Auto-Play');
    vi.advanceTimersByTime(IVY_PLAYBACK_INTERVAL_MS);
    fixture.detectChanges();
    expect(compiled.querySelector('[data-step-id="template"]')?.getAttribute('aria-current')).toBe('step');

    cardBtn.click();
    fixture.detectChanges();
    expect(playBtn.getAttribute('aria-label')).toBe('Iniciar Auto-Play');
    expect(compiled.querySelector('[data-step-id="trigger"]')?.getAttribute('aria-current')).toBe('step');
    expect(compiled.querySelector('[data-testid="trigger-clicks-text"]')?.textContent).toContain('3');

    // Manual next/prev and direct pill navigation
    (compiled.querySelector('[data-testid="ivy-next-btn"]') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-step-id="template"]')?.getAttribute('aria-current')).toBe('step');

    prevBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-step-id="trigger"]')?.getAttribute('aria-current')).toBe('step');

    (compiled.querySelector('[data-step-id="browser"]') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-step-id="browser"]')?.getAttribute('aria-current')).toBe('step');

    // Switching back to initial resets both prev and next clicks to 0 and step to 1
    initialModeBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="trigger-clicks-text"]')?.textContent).toContain('0');
    expect(compiled.querySelector('[data-testid="dom-clicks-value"]')?.textContent?.trim()).toBe('0');
    expect(compiled.querySelector('[data-step-id="trigger"]')?.getAttribute('aria-current')).toBe('step');

    // Reset from step > 1 clears active pulse timer, returns to step 1, initial mode, and clicks 0
    const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout');
    cardBtn.click();
    (compiled.querySelector('[data-step-id="memory"]') as HTMLButtonElement).click();
    fixture.detectChanges();
    cardBtn.click();
    (compiled.querySelector('[data-step-id="dom"]') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(cardBtn.classList.contains('ivy-trigger-pulse')).toBe(true);
    expect(compiled.querySelector('[data-step-id="dom"]')?.getAttribute('aria-current')).toBe('step');

    clearTimeoutSpy.mockClear();
    resetBtn.click();
    fixture.detectChanges();
    expect(clearTimeoutSpy).toHaveBeenCalled();
    expect(cardBtn.classList.contains('ivy-trigger-pulse')).toBe(false);
    expect(compiled.querySelector('[data-step-id="trigger"]')?.getAttribute('aria-current')).toBe('step');
    expect(compiled.querySelector('[data-testid="ivy-mode-initial"]')?.getAttribute('aria-pressed')).toBe('true');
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
