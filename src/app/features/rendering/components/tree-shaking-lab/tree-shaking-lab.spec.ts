import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import {
  METRIC_TWEEN_STEPS,
  METRIC_TWEEN_TICK_MS,
  TREE_SHAKE_DURATION_MS,
} from '../../data/tree-shaking.data';
import { TreeShakingLab } from './tree-shaking-lab';

describe('TreeShakingLab', () => {
  let fixture: ComponentFixture<TreeShakingLab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TreeShakingLab],
    }).compileComponents();

    fixture = TestBed.createComponent(TreeShakingLab);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('should render hierarchical tree with initial metrics, progress bars, and real Ivy instructions', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('[data-testid="bundle-after-kb"]')?.textContent?.trim()).toBe('225 KB');
    expect(compiled.querySelector('[data-testid="memory-after-mb"]')?.textContent?.trim()).toBe('14.8 MB');

    const bundleProgress = compiled.querySelector('[data-testid="bundle-progress"]');
    const memoryProgress = compiled.querySelector('[data-testid="memory-progress"]');
    const bundleFill = compiled.querySelector('[data-testid="bundle-progress-fill"]') as HTMLElement;
    const memoryFill = compiled.querySelector('[data-testid="memory-progress-fill"]') as HTMLElement;

    expect(bundleProgress?.getAttribute('aria-valuenow')).toBe('225');
    expect(memoryProgress?.getAttribute('aria-valuenow')).toBe('14.8');
    expect(bundleFill.style.transform).toBe('scaleX(1)');
    expect(memoryFill.style.transform).toBe('scaleX(1)');

    const rootNode = compiled.querySelector('[data-testid="tree-node-app-root"]') as HTMLButtonElement;
    expect(rootNode.disabled).toBe(true);
    expect(rootNode.classList.contains('border-ng-success/45')).toBe(true);

    const leafNode = compiled.querySelector('[data-testid="tree-node-legacy-modal"]') as HTMLElement;
    expect(leafNode.getAttribute('data-shaken')).toBe('false');
    expect(leafNode.classList.contains('border-ng-warning/40')).toBe(true);

    const chartWidget = compiled.querySelector('[data-testid="tree-node-chart-widget"]') as HTMLElement;
    expect(chartWidget.textContent).toContain('ɵɵdefer');
    expect(chartWidget.textContent).not.toContain('ɵɵcanvasBridge');

    const branchEdge = compiled.querySelector('[data-testid="tree-edge-header-bar"]') as HTMLElement;
    const leafEdge = compiled.querySelector('[data-testid="tree-edge-legacy-modal"]') as HTMLElement;
    expect(branchEdge.classList.contains('border-ng-success/55')).toBe(true);
    expect(leafEdge.classList.contains('border-ng-warning/50')).toBe(true);

    const instructionsTooltipTrigger = compiled.querySelector(
      '[data-testid="tree-shaking-term-instructions"] [data-testid="term-tooltip-trigger"]'
    ) as HTMLButtonElement;
    expect(instructionsTooltipTrigger.textContent).toContain('ɵɵ*');
    instructionsTooltipTrigger.click();
    fixture.detectChanges();
    const instructionsPopover = compiled.querySelector(
      '[data-testid="tree-shaking-term-instructions"] [data-testid="term-tooltip-popover"]'
    ) as HTMLElement;
    expect(instructionsPopover).toBeTruthy();
    expect(instructionsPopover.textContent).toContain('Instruções Ivy');
  });

  it('should shake the canopy, drop unused leaves with stagger, and gradually reduce bundle and memory bars', () => {
    vi.useFakeTimers();
    const compiled = fixture.nativeElement as HTMLElement;
    const shakeBtn = compiled.querySelector('[data-testid="tree-shake-btn"]') as HTMLButtonElement;
    const canopy = compiled.querySelector('[data-testid="tree-shake-canopy"]') as HTMLElement;

    shakeBtn.click();
    fixture.detectChanges();

    expect(shakeBtn.getAttribute('aria-pressed')).toBe('true');
    expect(canopy.classList.contains('ivy-tree-shaking')).toBe(true);

    const legacyModal = compiled.querySelector('[data-testid="tree-node-legacy-modal"]') as HTMLElement;
    const chartWidget = compiled.querySelector('[data-testid="tree-node-chart-widget"]') as HTMLElement;
    const fancyDateLeaf = compiled.querySelector('[data-testid="tree-node-fancy-date-pipe"]') as HTMLElement;
    const leafEdge = compiled.querySelector('[data-testid="tree-edge-legacy-modal"]') as HTMLElement;

    expect(legacyModal.getAttribute('data-shaken')).toBe('true');
    expect(legacyModal.getAttribute('aria-hidden')).toBe('true');
    expect(legacyModal.getAttribute('tabindex')).toBe('-1');
    expect(legacyModal.classList.contains('ivy-leaf-falling')).toBe(true);
    expect(fancyDateLeaf.getAttribute('data-shaken')).toBe('false');
    expect(fancyDateLeaf.classList.contains('ivy-leaf-falling')).toBe(false);
    expect(leafEdge.classList.contains('border-dashed')).toBe(true);
    expect(chartWidget.style.animationDelay).toBe('270ms');

    // Midway through tween (10 ticks): metrics strictly between initial and final values
    vi.advanceTimersByTime(10 * METRIC_TWEEN_TICK_MS);
    fixture.detectChanges();

    const midBundleKb = Number.parseInt(
      compiled.querySelector('[data-testid="bundle-after-kb"]')?.textContent ?? '0',
      10
    );
    const midMemoryMb = Number.parseFloat(
      compiled.querySelector('[data-testid="memory-after-mb"]')?.textContent ?? '0'
    );
    expect(midBundleKb).toBeLessThan(225);
    expect(midBundleKb).toBeGreaterThan(92);
    expect(midMemoryMb).toBeLessThan(14.8);
    expect(midMemoryMb).toBeGreaterThan(5.9);

    const bundleFill = compiled.querySelector('[data-testid="bundle-progress-fill"]') as HTMLElement;
    expect(bundleFill.style.transform).not.toBe('scaleX(1)');

    // After shake duration (480ms), canopy stops shaking
    vi.advanceTimersByTime(TREE_SHAKE_DURATION_MS - 10 * METRIC_TWEEN_TICK_MS);
    fixture.detectChanges();
    expect(canopy.classList.contains('ivy-tree-shaking')).toBe(false);

    // After full tween, interval clears and values stabilize
    const clearIntervalSpy = vi.spyOn(globalThis, 'clearInterval');
    vi.advanceTimersByTime(METRIC_TWEEN_STEPS * METRIC_TWEEN_TICK_MS);
    fixture.detectChanges();
    expect(clearIntervalSpy).toHaveBeenCalled();

    expect(compiled.querySelector('[data-testid="bundle-after-kb"]')?.textContent?.trim()).toBe('92 KB');
    expect(compiled.querySelector('[data-testid="memory-after-mb"]')?.textContent?.trim()).toBe('5.9 MB');
    expect(compiled.querySelector('[data-testid="bundle-savings-badge"]')?.textContent).toContain(
      '-133 KB (59%)'
    );
    expect(compiled.querySelector('[data-testid="memory-savings-badge"]')?.textContent).toContain(
      '-8.9 MB (60%)'
    );
  });

  it('should toggle leaf/branch usage before shaking, cascade unreachability, and clean timers on destroy', () => {
    vi.useFakeTimers();
    const compiled = fixture.nativeElement as HTMLElement;
    const shakeBtn = compiled.querySelector('[data-testid="tree-shake-btn"]') as HTMLButtonElement;
    const headerBarBtn = compiled.querySelector('[data-testid="tree-node-header-bar"]') as HTMLButtonElement;
    const legacyModalBtn = compiled.querySelector('[data-testid="tree-node-legacy-modal"]') as HTMLButtonElement;
    const canopy = compiled.querySelector('[data-testid="tree-shake-canopy"]') as HTMLElement;

    // Enable legacy-modal while visible (not shaken), then shake -> 138 KB
    legacyModalBtn.click();
    fixture.detectChanges();
    expect(legacyModalBtn.getAttribute('data-used')).toBe('true');

    shakeBtn.click();
    vi.advanceTimersByTime(METRIC_TWEEN_STEPS * METRIC_TWEEN_TICK_MS);
    fixture.detectChanges();
    expect(legacyModalBtn.getAttribute('data-shaken')).toBe('false');
    expect(compiled.querySelector('[data-testid="bundle-after-kb"]')?.textContent?.trim()).toBe('138 KB');

    // Disable active branch header-bar -> cascades so legacy-modal falls as unreachable (74 KB)
    headerBarBtn.click();
    vi.advanceTimersByTime(METRIC_TWEEN_STEPS * METRIC_TWEEN_TICK_MS);
    fixture.detectChanges();
    expect(headerBarBtn.getAttribute('data-used')).toBe('false');
    expect(headerBarBtn.getAttribute('data-shaken')).toBe('true');
    expect(legacyModalBtn.getAttribute('data-shaken')).toBe('true');
    expect(compiled.querySelector('[data-testid="bundle-after-kb"]')?.textContent?.trim()).toBe('74 KB');

    // Unshake restores 225 KB, and rapid shake -> unshake cancels timeout
    shakeBtn.click();
    vi.advanceTimersByTime(METRIC_TWEEN_STEPS * METRIC_TWEEN_TICK_MS);
    fixture.detectChanges();
    expect(shakeBtn.getAttribute('aria-pressed')).toBe('false');
    expect(compiled.querySelector('[data-testid="bundle-after-kb"]')?.textContent?.trim()).toBe('225 KB');

    const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout');
    shakeBtn.click();
    fixture.detectChanges();
    expect(canopy.classList.contains('ivy-tree-shaking')).toBe(true);

    shakeBtn.click();
    fixture.detectChanges();
    expect(clearTimeoutSpy).toHaveBeenCalled();
    expect(canopy.classList.contains('ivy-tree-shaking')).toBe(false);

    // Destroying mid-shake clears both interval and timeout
    const clearIntervalSpy = vi.spyOn(globalThis, 'clearInterval');
    clearTimeoutSpy.mockClear();
    shakeBtn.click();
    fixture.destroy();
    expect(clearIntervalSpy).toHaveBeenCalled();
    expect(clearTimeoutSpy).toHaveBeenCalled();
  });

  it('should update metrics immediately without interval when prefers-reduced-motion is enabled', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: true,
      } as MediaQueryList)
    );
    const setIntervalSpy = vi.spyOn(globalThis, 'setInterval');

    const compiled = fixture.nativeElement as HTMLElement;
    const shakeBtn = compiled.querySelector('[data-testid="tree-shake-btn"]') as HTMLButtonElement;

    shakeBtn.click();
    fixture.detectChanges();

    expect(setIntervalSpy).not.toHaveBeenCalledWith(
      expect.any(Function),
      METRIC_TWEEN_TICK_MS
    );
    expect(compiled.querySelector('[data-testid="bundle-after-kb"]')?.textContent?.trim()).toBe('92 KB');
    expect(compiled.querySelector('[data-testid="memory-after-mb"]')?.textContent?.trim()).toBe('5.9 MB');
  });
});
