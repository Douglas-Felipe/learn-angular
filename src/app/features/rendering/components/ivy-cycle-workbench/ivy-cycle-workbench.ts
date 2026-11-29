import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { createStepPlayback } from '../../../../shared/utils/step-playback.util';
import {
  IVY_LAYER_FUNCTIONS,
  IVY_PLAYBACK_INTERVAL_MS,
  STATIC_PROFILE_TITLE,
  TEMPLATE_MOLD_POINTS,
  TRIGGER_PULSE_DURATION_MS,
} from '../../data/ivy-cycle.data';
import { ARROW_CLASSES, LAYER_CARD_CLASSES } from '../../data/ivy-visual.config';
import { IvyFlowStepId } from '../../interfaces/rendering.interface';
import { buildIvyFlowSteps } from '../../utils/ivy-cycle.util';

@Component({
  selector: 'app-ivy-cycle-workbench',
  templateUrl: './ivy-cycle-workbench.html',
})
export class IvyCycleWorkbench {
  private readonly destroyRef = inject(DestroyRef);
  private pulseTimerId: ReturnType<typeof setTimeout> | null = null;

  protected readonly profileTitle = STATIC_PROFILE_TITLE;
  protected readonly moldPoints = TEMPLATE_MOLD_POINTS;
  protected readonly layerIvyFunctions = IVY_LAYER_FUNCTIONS;

  protected readonly prevClicks = signal(0);
  protected readonly nextClicks = signal(0);
  protected readonly isButtonPulsing = signal(false);

  protected readonly steps = computed(() =>
    buildIvyFlowSteps(this.prevClicks(), this.nextClicks())
  );

  private readonly playback = createStepPlayback(
    computed(() => this.steps().length),
    IVY_PLAYBACK_INTERVAL_MS
  );

  protected readonly stepIndex = this.playback.stepIndex;
  protected readonly isPlaying = this.playback.isPlaying;
  protected readonly currentStep = computed(() => this.steps()[this.stepIndex()]);

  constructor() {
    this.destroyRef.onDestroy(() => this.clearPulseTimer());
  }

  protected triggerEvent(): void {
    this.playback.reset();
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
    if (!this.isPlaying() && this.prevClicks() === this.nextClicks()) {
      this.triggerEvent();
    }
    this.playback.togglePlay();
  }

  protected reset(): void {
    this.playback.reset();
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

  protected layerCardClass(layerId: IvyFlowStepId): string {
    const state = this.currentStep().layerStates[layerId];
    return (
      'ng-card flex flex-col justify-between space-y-4 p-5 transition-colors duration-200 ' +
      LAYER_CARD_CLASSES[layerId][state]
    );
  }

  protected arrowClass(arrowIndex: number): string {
    const state = this.currentStep().arrowStates[arrowIndex];
    return 'flex items-center justify-center transition-colors duration-200 ' + ARROW_CLASSES[state];
  }

  protected stepPillClass(index: number): string {
    const current = this.stepIndex();
    const stateClasses =
      index === current
        ? 'border-ng-purple bg-ng-purple/15 text-ng-text'
        : index < current
          ? 'border-ng-success/40 bg-ng-success/10 text-ng-text-muted hover:border-ng-purple/50'
          : 'border-ng-border bg-ng-bg text-ng-text-subtle hover:border-ng-purple/50 hover:text-ng-text';
    return `ui-btn ui-pill rounded-lg border px-3 py-2 text-left font-mono text-xs font-semibold ${stateClasses}`;
  }

  private clearPulseTimer(): void {
    if (this.pulseTimerId !== null) {
      clearTimeout(this.pulseTimerId);
      this.pulseTimerId = null;
    }
  }
}
