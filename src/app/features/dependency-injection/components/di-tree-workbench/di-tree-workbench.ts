import { Component, computed, signal } from '@angular/core';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import { TermTooltip } from '../../../../shared/components/term-tooltip/term-tooltip';
import { createStepPlayback } from '../../../../shared/utils/step-playback.util';
import { getStepPillClass } from '../../../../shared/utils/stepper-classes.util';
import { DI_GLOSSARY } from '../../data/di-glossary.data';
import {
  DI_DEFAULT_CONFIG,
  DI_MODIFIER_OPTIONS,
  DI_PARENT_PROVIDER_OPTIONS,
  DI_PLAYBACK_INTERVAL_MS,
  DI_PRESETS,
} from '../../data/di-tree.data';
import {
  DI_DEBUGGER_THEME,
  DI_OUTCOME_BANNER_CLASSES,
  DI_PRESET_BTN_BASE_CLASS,
  DI_PRESET_BTN_STATE_CLASSES,
  DI_SEGMENT_BTN_BASE_CLASS,
  DI_SEGMENT_BTN_STATE_CLASSES,
  DI_TOGGLE_BTN_BASE_CLASS,
  DI_TOGGLE_BTN_STATE_CLASSES,
} from '../../data/di-visual.config';
import {
  DiModifierFlags,
  DiParentProviderKind,
  DiPreset,
  DiProviderFlags,
  DiResolutionOutcome,
  DiSimulationConfig,
  ServiceDecoratorKind,
} from '../../interfaces/dependency-injection.interface';
import {
  buildDiDebuggerBlocks,
  buildDiLookupSteps,
  cycleParentProviderKind,
  isAutoProvidedDecorator,
  isRootProvided,
  isSameDiConfig,
} from '../../utils/di-simulation.util';
import { DiToggleSwitch } from '../di-toggle-switch/di-toggle-switch';
import { DiTreeDiagram } from '../di-tree-diagram/di-tree-diagram';

@Component({
  imports: [CodeDebuggerShell, DiToggleSwitch, DiTreeDiagram, TermTooltip],
  selector: 'app-di-tree-workbench',
  templateUrl: './di-tree-workbench.html',
})
export class DiTreeWorkbench {
  protected readonly glossary = DI_GLOSSARY;
  protected readonly modifierOptions = DI_MODIFIER_OPTIONS;
  protected readonly parentProviderOptions = DI_PARENT_PROVIDER_OPTIONS;
  protected readonly presets = DI_PRESETS;

  protected readonly decorator = signal<ServiceDecoratorKind>(DI_DEFAULT_CONFIG.decorator);
  protected readonly providers = signal<DiProviderFlags>(DI_DEFAULT_CONFIG.providers);
  protected readonly modifiers = signal<DiModifierFlags>(DI_DEFAULT_CONFIG.modifiers);

  protected readonly config = computed<DiSimulationConfig>(() => ({
    decorator: this.decorator(),
    providers: this.providers(),
    modifiers: this.modifiers(),
  }));

  protected readonly isAutoProvided = computed(() => isAutoProvidedDecorator(this.decorator()));
  protected readonly isRootActive = computed(() => isRootProvided(this.config()));
  protected readonly steps = computed(() => buildDiLookupSteps(this.config()));

  private readonly playback = createStepPlayback(
    computed(() => this.steps().length),
    DI_PLAYBACK_INTERVAL_MS
  );

  protected readonly stepIndex = this.playback.stepIndex;
  protected readonly isPlaying = this.playback.isPlaying;
  protected readonly currentStep = computed(() => this.steps()[this.stepIndex()]);
  protected readonly debuggerBlocks = computed(() =>
    buildDiDebuggerBlocks(this.config(), this.currentStep())
  );

  protected readonly debuggerTheme = computed(() => {
    const step = this.currentStep();
    if (step.outcome?.kind === 'provider-not-found') {
      return DI_DEBUGGER_THEME.error;
    }
    if (step.outcome?.kind === 'resolved') {
      return DI_DEBUGGER_THEME.resolved;
    }
    return DI_DEBUGGER_THEME[step.activeCodeBlockId];
  });

  protected readonly activePresetId = computed(() => {
    const current = this.config();
    const match = DI_PRESETS.find((preset) => isSameDiConfig(preset.config, current));
    return match ? match.id : null;
  });

  protected toggleAutoProvided(): void {
    this.decorator.update((curr) =>
      curr === 'service-auto' ? 'service-manual' : 'service-auto'
    );
    this.playback.reset();
  }

  protected toggleProvider(scope: 'child' | 'appRoot' | 'rootAppConfig'): void {
    this.providers.update((prev) => ({
      ...prev,
      [scope]: !prev[scope],
    }));
    this.playback.reset();
  }

  protected setParentProvider(kind: DiParentProviderKind): void {
    this.providers.update((prev) => ({
      ...prev,
      parent: kind,
    }));
    this.playback.reset();
  }

  protected cycleParentProvider(): void {
    this.providers.update((prev) => ({
      ...prev,
      parent: cycleParentProviderKind(prev.parent),
    }));
    this.playback.reset();
  }

  protected toggleModifier(key: keyof DiModifierFlags): void {
    this.modifiers.update((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    this.playback.reset();
  }

  protected applyPreset(preset: DiPreset): void {
    this.decorator.set(preset.config.decorator);
    this.providers.set({ ...preset.config.providers });
    this.modifiers.set({ ...preset.config.modifiers });
    this.playback.reset();
  }

  protected reset(): void {
    this.decorator.set(DI_DEFAULT_CONFIG.decorator);
    this.providers.set({ ...DI_DEFAULT_CONFIG.providers });
    this.modifiers.set({ ...DI_DEFAULT_CONFIG.modifiers });
    this.playback.reset();
  }

  protected prev(): void {
    this.playback.prev();
  }

  protected next(): void {
    this.playback.next();
  }

  protected toggleAutoPlay(): void {
    this.playback.togglePlay();
  }

  protected goToStep(index: number): void {
    this.playback.goTo(index);
  }

  protected outcomeBannerClass(kind: DiResolutionOutcome['kind']): string {
    return DI_OUTCOME_BANNER_CLASSES[kind];
  }

  protected presetButtonClass(presetId: string): string {
    const state = this.activePresetId() === presetId ? 'active' : 'idle';
    return DI_PRESET_BTN_BASE_CLASS + DI_PRESET_BTN_STATE_CLASSES[state];
  }

  protected toggleButtonClass(isActive: boolean): string {
    return DI_TOGGLE_BTN_BASE_CLASS + DI_TOGGLE_BTN_STATE_CLASSES[isActive ? 'active' : 'idle'];
  }

  protected segmentButtonClass(isActive: boolean): string {
    return DI_SEGMENT_BTN_BASE_CLASS + DI_SEGMENT_BTN_STATE_CLASSES[isActive ? 'active' : 'idle'];
  }

  protected stepPillClass(index: number): string {
    return getStepPillClass(index, this.stepIndex(), 'px-2.5 py-1.5');
  }
}
