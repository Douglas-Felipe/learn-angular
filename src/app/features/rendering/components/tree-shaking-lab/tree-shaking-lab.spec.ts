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
  });

  it('should render hierarchical tree without any Thanos GIF and show full initial progress bars', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('img')).toBeNull();
    expect(compiled.querySelector('[data-testid="thanos-gif"]')).toBeNull();
    expect(compiled.querySelector('[data-testid="thanos-gif-fallback"]')).toBeNull();
    expect(compiled.querySelector('[data-testid="tree-shake-reset"]')).toBeNull();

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

    const branchEdge = compiled.querySelector('[data-testid="tree-edge-header-bar"]') as HTMLElement;
    const leafEdge = compiled.querySelector('[data-testid="tree-edge-legacy-modal"]') as HTMLElement;
    expect(branchEdge.classList.contains('border-ng-success/55')).toBe(true);
    expect(leafEdge.classList.contains('border-ng-warning/50')).toBe(true);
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
    const fancyDateLeaf = compiled.querySelector('[data-testid="tree-node-unused-date-pipe"]') as HTMLElement;
    const leafEdge = compiled.querySelector('[data-testid="tree-edge-legacy-modal"]') as HTMLElement;
    expect(legacyModal.getAttribute('data-shaken')).toBe('true');
    expect(legacyModal.getAttribute('aria-hidden')).toBe('true');
    expect(legacyModal.getAttribute('tabindex')).toBe('-1');
    expect(legacyModal.classList.contains('ivy-leaf-falling')).toBe(true);
    expect(fancyDateLeaf.getAttribute('data-shaken')).toBe('false');
    expect(fancyDateLeaf.classList.contains('ivy-leaf-falling')).toBe(false);
    expect(leafEdge.classList.contains('border-dashed')).toBe(true);
    expect(chartWidget.style.animationDelay).toBe('270ms');

    // Midway through tween (300ms = 10 ticks): metrics are strictly between initial and final values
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

    // After full tween (600ms total), final target numbers stop changing even with extra timer ticks
    const clearIntervalSpy = vi.spyOn(globalThis, 'clearInterval');
    vi.advanceTimersByTime(METRIC_TWEEN_STEPS * METRIC_TWEEN_TICK_MS);
    fixture.detectChanges();
    expect(clearIntervalSpy).toHaveBeenCalled();
    clearIntervalSpy.mockRestore();

    expect(compiled.querySelector('[data-testid="bundle-after-kb"]')?.textContent?.trim()).toBe('92 KB');
    expect(compiled.querySelector('[data-testid="memory-after-mb"]')?.textContent?.trim()).toBe('5.9 MB');

    vi.advanceTimersByTime(300);
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="bundle-after-kb"]')?.textContent?.trim()).toBe('92 KB');
    expect(compiled.querySelector('[data-testid="memory-after-mb"]')?.textContent?.trim()).toBe('5.9 MB');
    expect(compiled.querySelector('[data-testid="bundle-savings-badge"]')?.textContent).toContain(
      '-133 KB (59%)'
    );
    expect(compiled.querySelector('[data-testid="memory-savings-badge"]')?.textContent).toContain(
      '-8.9 MB (60%)'
    );
    expect(compiled.querySelector('[data-testid="bundle-progress"]')?.getAttribute('aria-valuenow')).toBe(
      '92'
    );
    expect(compiled.querySelector('[data-testid="memory-progress"]')?.getAttribute('aria-valuenow')).toBe(
      '5.9'
    );
  });

  it('should toggle leaf/branch usage, cancel pending shake timers on unshake, and clear timers on destroy', () => {
    vi.useFakeTimers();
    const compiled = fixture.nativeElement as HTMLElement;
    const shakeBtn = compiled.querySelector('[data-testid="tree-shake-btn"]') as HTMLButtonElement;
    const headerBarBtn = compiled.querySelector('[data-testid="tree-node-header-bar"]') as HTMLButtonElement;
    const legacyModalBtn = compiled.querySelector('[data-testid="tree-node-legacy-modal"]') as HTMLButtonElement;
    const canopy = compiled.querySelector('[data-testid="tree-shake-canopy"]') as HTMLElement;

    // Shake first -> 92 KB (app-root + header-bar + counter-card + unused-date-pipe)
    shakeBtn.click();
    vi.advanceTimersByTime(METRIC_TWEEN_STEPS * METRIC_TWEEN_TICK_MS);
    fixture.detectChanges();
    expect(compiled.querySelector('[data-testid="bundle-after-kb"]')?.textContent?.trim()).toBe('92 KB');

    // Toggle leaf legacy-modal while shaken -> toggleNodeUsage triggers metric tween to 138 KB
    legacyModalBtn.click();
    vi.advanceTimersByTime(METRIC_TWEEN_STEPS * METRIC_TWEEN_TICK_MS);
    fixture.detectChanges();
    expect(legacyModalBtn.getAttribute('data-used')).toBe('true');
    expect(legacyModalBtn.getAttribute('data-shaken')).toBe('false');
    expect(compiled.querySelector('[data-testid="bundle-after-kb"]')?.textContent?.trim()).toBe('138 KB');

    // Disable branch header-bar -> cascades so legacy-modal falls as unreachable (74 KB)
    headerBarBtn.click();
    vi.advanceTimersByTime(METRIC_TWEEN_STEPS * METRIC_TWEEN_TICK_MS);
    fixture.detectChanges();
    expect(headerBarBtn.getAttribute('data-used')).toBe('false');
    expect(headerBarBtn.getAttribute('data-shaken')).toBe('true');
    expect(legacyModalBtn.getAttribute('data-shaken')).toBe('true');
    expect(compiled.querySelector('[data-testid="bundle-after-kb"]')?.textContent?.trim()).toBe('74 KB');

    // Unshake, then shake and immediately unshake before 480ms -> clears shake timer and restores 225 KB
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

    // Starting shake + tween and immediately destroying clears both timers cleanly
    const clearIntervalSpy = vi.spyOn(globalThis, 'clearInterval');
    clearTimeoutSpy.mockClear();
    shakeBtn.click();
    fixture.destroy();
    expect(clearIntervalSpy).toHaveBeenCalled();
    expect(clearTimeoutSpy).toHaveBeenCalled();
    clearIntervalSpy.mockRestore();
    clearTimeoutSpy.mockRestore();
  });
});
