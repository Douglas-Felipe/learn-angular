import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import { TermTooltip } from '../../../../shared/components/term-tooltip/term-tooltip';
import { createStepPlayback } from '../../../../shared/utils/step-playback.util';
import { getStepPillClass } from '../../../../shared/utils/stepper-classes.util';
import {
  IVY_FLOW_STEPS_COPY,
  IVY_PLAYBACK_INTERVAL_MS,
  MEMORY_STATUS_BADGES,
  STATIC_PROFILE_TITLE,
  TEMPLATE_MOLD_POINTS,
  TRIGGER_PULSE_DURATION_MS,
} from '../../data/ivy-cycle.data';
import {
  ARROW_BASE_CLASS,
  ARROW_CLASSES,
  IVY_DEBUGGER_THEME,
  LAYER_CARD_BASE_CLASS,
  LAYER_CARD_CLASSES,
  MODE_BUTTON_BASE_CLASS,
  MODE_BUTTON_STATE_CLASSES,
} from '../../data/ivy-visual.config';
import { RENDERING_GLOSSARY } from '../../data/rendering-glossary.data';
import { IvyCycleMode, IvyFlowStepId } from '../../interfaces/rendering.interface';
import { buildIvyDebuggerBlocks, buildIvyFlowSteps } from '../../utils/ivy-cycle.util';
import { IvyBrowserPaintCard } from '../ivy-browser-paint-card/ivy-browser-paint-card';

@Component({
  imports: [CodeDebuggerShell, IvyBrowserPaintCard, TermTooltip],
  selector: 'app-ivy-cycle-workbench',
  templateUrl: './ivy-cycle-workbench.html',
})
export class IvyCycleWorkbench {
  private readonly destroyRef = inject(DestroyRef);
  private pulseTimerId: ReturnType<typeof setTimeout> | null = null;

  protected readonly profileTitle = STATIC_PROFILE_TITLE;
  protected readonly moldPoints = TEMPLATE_MOLD_POINTS;
  protected readonly waitingMemoryBadge = MEMORY_STATUS_BADGES.waiting;
  protected readonly glossary = RENDERING_GLOSSARY;

  protected readonly mode = signal<IvyCycleMode>('initial');
  protected readonly prevClicks = signal(0);
  protected readonly nextClicks = signal(0);
  protected readonly isButtonPulsing = signal(false);

  protected readonly steps = computed(() =>
    buildIvyFlowSteps(this.mode(), this.prevClicks(), this.nextClicks())
  );

  private readonly playback = createStepPlayback(
    computed(() => this.steps().length),
    IVY_PLAYBACK_INTERVAL_MS
  );

  protected readonly stepIndex = this.playback.stepIndex;
  protected readonly isPlaying = this.playback.isPlaying;
  protected readonly currentStep = computed(() => this.steps()[this.stepIndex()]);
  protected readonly layerCopy = computed(() => IVY_FLOW_STEPS_COPY[this.mode()]);
  protected readonly debuggerBlocks = computed(() => buildIvyDebuggerBlocks(this.currentStep()));
  protected readonly debuggerTheme = computed(() => IVY_DEBUGGER_THEME[this.currentStep().stepId]);

  constructor() {
    this.destroyRef.onDestroy(() => this.clearPulseTimer());
  }

  protected selectMode(nextMode: IvyCycleMode): void {
    this.playback.reset();
    this.mode.set(nextMode);
    if (nextMode === 'initial') {
      this.prevClicks.set(0);
      this.nextClicks.set(0);
      return;
    }
    if (this.prevClicks() === this.nextClicks()) {
      this.nextClicks.update((count) => count + 1);
    }
  }

  protected triggerEvent(): void {
    this.playback.reset();
    this.mode.set('update');
    this.prevClicks.set(this.nextClicks());
    this.nextClicks.update((count) => count + 1);

    this.clearPulseTimer();
    this.isButtonPulsing.set(true);
    this.pulseTimerId = setTimeout(() => {
      this.isButtonPulsing.set(false);
      this.pulseTimerId = null;
    }, TRIGGER_PULSE_DURATION_MS);
  }

  protected toggleAutoPlay(): void {
    this.playback.togglePlay();
  }

  protected reset(): void {
    this.playback.reset();
    this.mode.set('initial');
    this.prevClicks.set(0);
    this.nextClicks.set(0);
    this.clearPulseTimer();
    this.isButtonPulsing.set(false);
  }

  protected prev(): void {
    this.playback.prev();
  }

  protected next(): void {
    this.playback.next();
  }

  protected goToStep(index: number): void {
    this.playback.goTo(index);
  }

  protected modeButtonClass(buttonMode: IvyCycleMode): string {
    const state = this.mode() === buttonMode ? 'active' : 'idle';
    return MODE_BUTTON_BASE_CLASS + MODE_BUTTON_STATE_CLASSES[state];
  }

  protected layerCardClass(layerId: IvyFlowStepId): string {
    const state = this.currentStep().layerStates[layerId];
    return LAYER_CARD_BASE_CLASS + LAYER_CARD_CLASSES[layerId][state];
  }

  protected arrowClass(arrowIndex: number): string {
    const state = this.currentStep().arrowStates[arrowIndex];
    return ARROW_BASE_CLASS + ARROW_CLASSES[state];
  }

  protected stepPillClass(index: number): string {
    return getStepPillClass(index, this.stepIndex());
  }

  private clearPulseTimer(): void {
    if (this.pulseTimerId !== null) {
      clearTimeout(this.pulseTimerId);
      this.pulseTimerId = null;
    }
  }
}
