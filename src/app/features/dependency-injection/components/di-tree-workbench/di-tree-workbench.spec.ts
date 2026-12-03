import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DI_PLAYBACK_INTERVAL_MS, DI_PRESETS } from '../../data/di-tree.data';
import { DiTreeWorkbench } from './di-tree-workbench';

describe('DiTreeWorkbench', () => {
  let component: DiTreeWorkbench;
  let fixture: ComponentFixture<DiTreeWorkbench>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiTreeWorkbench],
    }).compileComponents();

    fixture = TestBed.createComponent(DiTreeWorkbench);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const el = (): HTMLElement => fixture.nativeElement as HTMLElement;

  const nodeState = (nodeId: string): string | null =>
    el().querySelector(`[data-di-node="${nodeId}"]`)?.getAttribute('data-node-state') ?? null;

  const edgeState = (edgeId: string): string | null =>
    el().querySelector(`[data-di-edge="${edgeId}"]`)?.getAttribute('data-edge-state') ?? null;

  const outcomeKind = (): string | null =>
    el().querySelector('[data-testid="di-result-banner"]')?.getAttribute('data-outcome-kind') ?? null;

  const stepCounterText = (): string =>
    el().querySelector('[data-testid="di-step-counter"]')?.textContent?.trim() ?? '';

  const goToLastStep = (): void => {
    const pills = el().querySelectorAll('[data-di-step]');
    (pills[pills.length - 1] as HTMLButtonElement).click();
    fixture.detectChanges();
  };

  it('should create and start at Passo 0 (ChildComponent checking) with step 0 / 4 and valid CodeDebuggerShell syntax', () => {
    expect(component).toBeTruthy();
    expect(stepCounterText()).toBe('Passo 0 / 4');
    expect(el().querySelector('[data-testid="di-result-banner"]')).toBeNull();

    const prevBtn = el().querySelector('[data-testid="di-prev-btn"]') as HTMLButtonElement;
    const nextBtn = el().querySelector('[data-testid="di-next-btn"]') as HTMLButtonElement;
    expect(prevBtn.disabled).toBe(true);
    expect(nextBtn.disabled).toBe(false);

    expect(nodeState('child')).toBe('checking');
    expect(nodeState('parent')).toBe('idle');
    expect(nodeState('root-env')).toBe('idle');
    expect(edgeState('child-to-parent')).toBe('idle');

    // Step explanation container exposes aria-live="polite"
    const stepExp = el().querySelector('[data-testid="di-step-explanation"]');
    expect(stepExp?.parentElement?.getAttribute('aria-live')).toBe('polite');

    // Code debugger starts on consumer block (purple theme) without braces on service/providers
    const codeShell = el().querySelector('[data-testid="di-playground-code-shell"]');
    expect(codeShell?.textContent).toContain('Breakpoint: 0. Child');
    const serviceBlock = codeShell?.querySelector('[data-phase-block="service"]') as HTMLElement;
    const providersBlock = codeShell?.querySelector('[data-phase-block="providers"]') as HTMLElement;
    const consumerBlock = codeShell?.querySelector('[data-phase-block="consumer"]') as HTMLElement;
    expect(serviceBlock.textContent).not.toContain('@Service() {');
    expect(providersBlock.textContent).not.toContain('{');
    expect(consumerBlock.className).toContain('opacity-100');
    expect(consumerBlock.textContent).toContain('export class ChildComponent{');

    // Preset 0 (root-default) should be highlighted as active
    const rootPreset = el().querySelector('[data-testid="di-preset-root-default"]');
    const selfPreset = el().querySelector('[data-testid="di-preset-self-error"]');
    expect(rootPreset?.getAttribute('aria-pressed')).toBe('true');
    expect(rootPreset?.className).toContain('ring-1');
    expect(selfPreset?.getAttribute('aria-pressed')).toBe('false');
    expect(selfPreset?.className).not.toContain('ring-1');

    // Step pill uses px-2.5 py-1.5
    const step0Pill = el().querySelector('[data-di-step="0"]') as HTMLButtonElement;
    expect(step0Pill.className).toContain('px-2.5 py-1.5');
    expect(step0Pill.getAttribute('aria-current')).toBe('step');

    // Advancing to Passo 4 / 4 resolves at Root EnvironmentInjector
    goToLastStep();
    expect(stepCounterText()).toBe('Passo 4 / 4');
    expect(outcomeKind()).toBe('resolved');
    const banner = el().querySelector('[data-testid="di-result-banner"]');
    expect(banner?.getAttribute('aria-live')).toBe('polite');
    expect(banner?.className).toContain('border-ng-success/50');
    expect(banner?.textContent).toContain('LoggerService#root');
    expect(nodeState('child')).toBe('missed');
    expect(nodeState('parent')).toBe('missed');
    expect(nodeState('app-root')).toBe('missed');
    expect(nodeState('root-env')).toBe('found');
    expect(nodeState('null-injector')).toBe('idle');
    expect(edgeState('child-to-parent')).toBe('done');
    expect(edgeState('root-env-to-null')).toBe('idle');
  });

  it('should toggle autoProvided switch and unlock rootAppConfig when disabled', () => {
    const rootToggle = el().querySelector(
      '[data-testid="provider-toggle-rootAppConfig"]'
    ) as HTMLButtonElement;
    const treeRootBtn = el().querySelector(
      '[data-testid="tree-provider-rootAppConfig"]'
    ) as HTMLButtonElement;
    const autoProvidedToggle = el().querySelector(
      '[data-testid="di-autoprovided-toggle"]'
    ) as HTMLButtonElement;

    expect(autoProvidedToggle.getAttribute('role')).toBe('switch');
    expect(autoProvidedToggle.getAttribute('aria-checked')).toBe('true');
    expect(autoProvidedToggle.textContent).toContain('@Service() • autoProvided: true');
    expect(autoProvidedToggle.className).toContain('border-ng-purple');
    const autoTrack = autoProvidedToggle.querySelector('[data-switch-state]') as HTMLElement;
    expect(autoTrack.getAttribute('data-switch-state')).toBe('on');
    expect(autoTrack.className).toContain('bg-ng-purple');
    expect(autoTrack.querySelector('span')?.className).toContain('translate-x-5');

    expect(rootToggle.getAttribute('role')).toBe('switch');
    expect(rootToggle.getAttribute('aria-checked')).toBe('true');
    expect(rootToggle.disabled).toBe(true);
    expect(rootToggle.getAttribute('title')).toContain('autoProvided: true');
    expect(treeRootBtn.disabled).toBe(true);
    expect(treeRootBtn.getAttribute('aria-pressed')).toBe('true');
    expect(treeRootBtn.getAttribute('aria-label')).toContain('autoProvided');
    expect(rootToggle.textContent).toContain('AUTO');
    expect(treeRootBtn.className).toContain('cursor-default');

    // Toggle autoProvided OFF -> starts at step 0, and stepping to end hits NG0201
    autoProvidedToggle.click();
    fixture.detectChanges();

    expect(autoProvidedToggle.getAttribute('aria-checked')).toBe('false');
    expect(autoProvidedToggle.textContent).toContain('@Service({ autoProvided: false })');
    expect(autoProvidedToggle.className).toContain('border-ng-border');
    expect(autoTrack.getAttribute('data-switch-state')).toBe('off');
    expect(autoTrack.className).toContain('bg-ng-surface');
    expect(autoTrack.querySelector('span')?.className).toContain('translate-x-0.5');

    expect(stepCounterText()).toBe('Passo 0 / 4');
    expect(rootToggle.disabled).toBe(false);
    expect(rootToggle.getAttribute('aria-checked')).toBe('false');
    expect(rootToggle.getAttribute('title')).toContain('ApplicationConfig.providers');
    expect(treeRootBtn.disabled).toBe(false);
    expect(treeRootBtn.getAttribute('aria-pressed')).toBe('false');
    expect(rootToggle.className).toContain('border-ng-border');
    expect(treeRootBtn.className).toContain('border-ng-border');

    goToLastStep();
    expect(outcomeKind()).toBe('provider-not-found');
    expect(nodeState('null-injector')).toBe('error');
    expect(el().querySelector('[data-testid="di-result-banner"]')?.className).toContain(
      'border-ng-error/60'
    );
    expect(el().querySelector('[data-testid="di-result-banner"]')?.textContent).toContain('NG0201');

    // Enabling rootAppConfig resets to Passo 0 and resolves at root-env on final step
    rootToggle.click();
    fixture.detectChanges();
    expect(stepCounterText()).toBe('Passo 0 / 4');
    expect(rootToggle.getAttribute('aria-checked')).toBe('true');
    expect(rootToggle.className).toContain('border-ng-purple');
    expect(treeRootBtn.className).toContain('border-ng-success/50');

    goToLastStep();
    expect(outcomeKind()).toBe('resolved');
    expect(nodeState('root-env')).toBe('found');

    // Toggling autoProvided back ON restores autoProvided: true and resets to Passo 0 / 4
    autoProvidedToggle.click();
    fixture.detectChanges();
    expect(autoProvidedToggle.getAttribute('aria-checked')).toBe('true');
    expect(rootToggle.disabled).toBe(true);
    expect(stepCounterText()).toBe('Passo 0 / 4');
  });

  it('should support 3-state ParentComponent selector and inline tree cycle between OFF, providers, and viewProviders', () => {
    const parentNoneBtn = el().querySelector(
      '[data-testid="provider-parent-none"]'
    ) as HTMLButtonElement;
    const parentProvidersBtn = el().querySelector(
      '[data-testid="provider-parent-providers"]'
    ) as HTMLButtonElement;
    const parentViewProvidersBtn = el().querySelector(
      '[data-testid="provider-parent-viewProviders"]'
    ) as HTMLButtonElement;
    const treeParentBtn = el().querySelector(
      '[data-testid="tree-provider-parent"]'
    ) as HTMLButtonElement;

    expect(parentNoneBtn.getAttribute('aria-pressed')).toBe('true');
    expect(parentNoneBtn.className).toContain('border-ng-purple');
    expect(parentProvidersBtn.getAttribute('aria-pressed')).toBe('false');
    expect(parentProvidersBtn.className).toContain('border-ng-border');
    expect(treeParentBtn.getAttribute('aria-pressed')).toBe('false');
    expect(treeParentBtn.getAttribute('aria-label')).toContain('ParentComponent');
    expect(treeParentBtn.textContent?.trim()).toBe('+ Provider');
    expect(treeParentBtn.className).toContain('border-ng-border');

    // Cycle via tree button: none -> providers
    treeParentBtn.click();
    fixture.detectChanges();
    expect(parentProvidersBtn.getAttribute('aria-pressed')).toBe('true');
    expect(treeParentBtn.getAttribute('aria-pressed')).toBe('true');
    expect(treeParentBtn.textContent?.trim()).toBe('providers: ON');
    expect(treeParentBtn.className).toContain('border-ng-success/50');

    // Cycle via tree button: providers -> viewProviders
    treeParentBtn.click();
    fixture.detectChanges();
    expect(parentViewProvidersBtn.getAttribute('aria-pressed')).toBe('true');
    expect(treeParentBtn.textContent?.trim()).toBe('viewProviders: ON');
    expect(treeParentBtn.className).toContain('border-ng-info/50');

    // Cycle via tree button: viewProviders -> none
    treeParentBtn.click();
    fixture.detectChanges();
    expect(parentNoneBtn.getAttribute('aria-pressed')).toBe('true');
    expect(treeParentBtn.textContent?.trim()).toBe('+ Provider');

    // Select providers directly from left segmented control
    parentProvidersBtn.click();
    fixture.detectChanges();
    expect(parentProvidersBtn.getAttribute('aria-pressed')).toBe('true');
    expect(treeParentBtn.textContent?.trim()).toBe('providers: ON');
  });

  it('should resolve locally when toggling child, parent, or appRoot providers via left panel or tree cards', () => {
    const childBtn = el().querySelector('[data-testid="tree-provider-child"]') as HTMLButtonElement;
    expect(childBtn.getAttribute('aria-pressed')).toBe('false');
    expect(childBtn.getAttribute('aria-label')).toContain('ChildComponent');
    expect(childBtn.className).toContain('border-ng-border');
    childBtn.click();
    fixture.detectChanges();

    expect(stepCounterText()).toBe('Passo 0 / 1');
    expect(childBtn.getAttribute('aria-pressed')).toBe('true');
    expect(childBtn.className).toContain('border-ng-success/50');
    goToLastStep();

    expect(outcomeKind()).toBe('resolved');
    expect(nodeState('child')).toBe('found');
    expect(nodeState('root-env')).toBe('idle');
    expect(el().querySelector('[data-testid="di-result-banner"]')?.textContent).toContain(
      'LoggerService#filho'
    );

    // Enable skipSelf and Parent providers -> resets to Passo 0 / 2 and resolves Parent
    const skipSelfBtn = el().querySelector(
      '[data-testid="modifier-toggle-skipSelf"]'
    ) as HTMLButtonElement;
    const parentProvidersBtn = el().querySelector(
      '[data-testid="provider-parent-providers"]'
    ) as HTMLButtonElement;
    expect(skipSelfBtn.getAttribute('role')).toBe('switch');
    expect(skipSelfBtn.getAttribute('aria-checked')).toBe('false');

    skipSelfBtn.click();
    parentProvidersBtn.click();
    fixture.detectChanges();

    expect(skipSelfBtn.getAttribute('aria-checked')).toBe('true');
    expect(skipSelfBtn.querySelector('[data-switch-state]')?.getAttribute('data-switch-state')).toBe(
      'on'
    );
    expect(parentProvidersBtn.getAttribute('aria-pressed')).toBe('true');

    expect(stepCounterText()).toBe('Passo 0 / 2');
    goToLastStep();
    expect(nodeState('child')).toBe('skipped');
    expect(nodeState('parent')).toBe('found');
    expect(el().querySelector('[data-testid="di-result-banner"]')?.textContent).toContain(
      'LoggerService#pai'
    );

    // Toggle AppRoot via tree button after turning off parent
    const parentNoneBtn = el().querySelector(
      '[data-testid="provider-parent-none"]'
    ) as HTMLButtonElement;
    parentNoneBtn.click();
    const treeAppRoot = el().querySelector(
      '[data-testid="tree-provider-appRoot"]'
    ) as HTMLButtonElement;
    expect(treeAppRoot.getAttribute('aria-label')).toContain('AppRootComponent');
    treeAppRoot.click();
    fixture.detectChanges();

    goToLastStep();
    expect(nodeState('app-root')).toBe('found');
    expect(el().querySelector('[data-testid="di-result-banner"]')?.textContent).toContain(
      'LoggerService#app-root'
    );
  });

  it('should visualize self, host (providers blocked vs viewProviders resolved), and optional barriers', () => {
    expect(el().querySelectorAll('[data-testid^="di-context-"]')).toHaveLength(0);

    // Self error
    const selfBtn = el().querySelector('[data-testid="modifier-toggle-self"]') as HTMLButtonElement;
    selfBtn.click();
    fixture.detectChanges();

    goToLastStep();
    expect(outcomeKind()).toBe('provider-not-found');
    expect(nodeState('child')).toBe('blocked');
    expect(edgeState('child-to-parent')).toBe('blocked');
    expect(el().querySelector('[data-testid="di-barrier-child"]')?.textContent).toContain(
      'Barreira: self: true'
    );

    // Add optional: true -> optional-null
    const optionalBtn = el().querySelector(
      '[data-testid="modifier-toggle-optional"]'
    ) as HTMLButtonElement;
    optionalBtn.click();
    fixture.detectChanges();

    goToLastStep();
    expect(outcomeKind()).toBe('optional-null');
    expect(el().querySelector('[data-testid="di-result-banner"]')?.className).toContain(
      'border-ng-info/50'
    );
    expect(el().querySelector('[data-testid="di-result-banner"]')?.textContent).toContain('null');

    // Apply host-boundary preset (Parent has providers[], host: true blocks it with NG0201)
    const hostPreset = el().querySelector(
      '[data-testid="di-preset-host-boundary"]'
    ) as HTMLButtonElement;
    hostPreset.click();
    fixture.detectChanges();
    expect(stepCounterText()).toBe('Passo 0 / 2');

    goToLastStep();
    expect(outcomeKind()).toBe('provider-not-found');
    expect(nodeState('parent')).toBe('blocked');
    expect(edgeState('parent-to-app-root')).toBe('blocked');
    expect(el().querySelector('[data-testid="di-barrier-parent"]')?.textContent).toContain(
      'Barreira: host exige viewProviders'
    );
    expect(el().querySelector('[data-testid="di-result-banner"]')?.textContent).toContain('NG0201');

    const consumerBlock = el().querySelector(
      '[data-testid="di-playground-code-shell"] [data-phase-block="consumer"]'
    );
    const serviceBlock = el().querySelector(
      '[data-testid="di-playground-code-shell"] [data-phase-block="service"]'
    );
    expect(consumerBlock?.className).toContain('opacity-100');
    expect(consumerBlock?.textContent).toContain('// [DEBUG]');
    expect(serviceBlock?.className).toContain('opacity-45');
    expect(serviceBlock?.textContent).not.toContain('// [DEBUG]');

    // Apply host-view-providers preset -> resolves LoggerService#pai
    const hostViewPreset = el().querySelector(
      '[data-testid="di-preset-host-view-providers"]'
    ) as HTMLButtonElement;
    hostViewPreset.click();
    fixture.detectChanges();
    expect(stepCounterText()).toBe('Passo 0 / 2');

    goToLastStep();
    expect(outcomeKind()).toBe('resolved');
    expect(nodeState('parent')).toBe('found');
    expect(el().querySelector('[data-testid="di-result-banner"]')?.textContent).toContain(
      'LoggerService#pai'
    );
  });

  it('should support slow-motion step navigation, auto-play with di-arrow-active, and reset stopping playback', () => {
    vi.useFakeTimers();

    const prevBtn = el().querySelector('[data-testid="di-prev-btn"]') as HTMLButtonElement;
    const nextBtn = el().querySelector('[data-testid="di-next-btn"]') as HTMLButtonElement;
    const playBtn = el().querySelector('[data-testid="di-play-btn"]') as HTMLButtonElement;
    const resetBtn = el().querySelector('[data-testid="di-reset-btn"]') as HTMLButtonElement;

    expect(stepCounterText()).toBe('Passo 0 / 4');
    expect(prevBtn.disabled).toBe(true);
    expect(nextBtn.disabled).toBe(false);

    // Step 1 (Parent checking -> providers active block + di-arrow-active on child-to-parent)
    nextBtn.click();
    fixture.detectChanges();
    expect(stepCounterText()).toBe('Passo 1 / 4');
    expect(nodeState('parent')).toBe('checking');
    expect(
      el().querySelector('[data-di-edge="child-to-parent"]')?.className
    ).toContain('di-arrow-active');
    expect(
      el().querySelector('[data-testid="di-playground-code-shell"] [data-phase-block="providers"]')
        ?.className
    ).toContain('opacity-100');

    // Step back to 0
    prevBtn.click();
    fixture.detectChanges();
    expect(stepCounterText()).toBe('Passo 0 / 4');
    expect(nodeState('child')).toBe('checking');

    // Auto-play advances through all remaining steps to the end
    playBtn.click();
    fixture.detectChanges();
    expect(playBtn.textContent).toContain('Pausar');

    vi.advanceTimersByTime(DI_PLAYBACK_INTERVAL_MS * 4);
    fixture.detectChanges();
    expect(stepCounterText()).toBe('Passo 4 / 4');
    expect(outcomeKind()).toBe('resolved');
    expect(playBtn.textContent).toContain('Câmera Lenta');
    expect(nextBtn.disabled).toBe(true);

    // Start playback again and verify toggle/reset cancels it and resets to Passo 0
    playBtn.click();
    fixture.detectChanges();
    vi.advanceTimersByTime(DI_PLAYBACK_INTERVAL_MS);
    fixture.detectChanges();
    expect(stepCounterText()).toBe('Passo 1 / 4');
    expect(playBtn.textContent).toContain('Pausar');

    resetBtn.click();
    fixture.detectChanges();
    expect(stepCounterText()).toBe('Passo 0 / 4');
    expect(playBtn.textContent).toContain('Câmera Lenta');

    // Apply a preset while at step 4 and verify reset brings everything back to Passo 0
    const selfPreset = el().querySelector('[data-testid="di-preset-self-error"]') as HTMLButtonElement;
    selfPreset.click();
    fixture.detectChanges();
    expect(stepCounterText()).toBe('Passo 0 / 1');

    nextBtn.click();
    fixture.detectChanges();
    expect(outcomeKind()).toBe('provider-not-found');

    resetBtn.click();
    fixture.detectChanges();
    expect(stepCounterText()).toBe('Passo 0 / 4');
    expect(prevBtn.disabled).toBe(true);
    expect(el().querySelector('[data-testid="di-preset-root-default"]')?.getAttribute('aria-pressed')).toBe(
      'true'
    );
  });

  it('should render active/inactive preset classes and cover all presets', () => {
    for (const preset of DI_PRESETS) {
      const btn = el().querySelector(`[data-testid="di-preset-${preset.id}"]`) as HTMLButtonElement;
      btn.click();
      fixture.detectChanges();
      expect(btn.getAttribute('aria-pressed')).toBe('true');
      expect(stepCounterText()).toContain('Passo 0 /');
    }
  });
});
