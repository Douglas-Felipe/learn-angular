import { Component, computed, signal } from '@angular/core';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import { TermTooltip } from '../../../../shared/components/term-tooltip/term-tooltip';
import { createStepPlayback } from '../../../../shared/utils/step-playback.util';
import { getStepPillClass } from '../../../../shared/utils/stepper-classes.util';
import { REACTIVITY_GLOSSARY } from '../../data/reactivity-glossary.data';
import {
  REACTIVITY_CODE_BLOCKS,
  REACTIVITY_PLAYBACK_INTERVAL_MS,
  REACTIVITY_SCENARIOS,
  REACTIVITY_STEP_COPY,
} from '../../data/reactivity-graph.data';
import {
  ACCENT_THEME,
  SCENARIO_BUTTON_BASE_CLASS,
  SCENARIO_BUTTON_STATE_CLASSES,
} from '../../data/reactivity-visual.config';
import { ReactivityScenario } from '../../interfaces/reactivity.interface';
import { buildReactivitySteps } from '../../utils/reactivity-simulation.util';
import { ReactivityGraph } from '../reactivity-graph/reactivity-graph';

@Component({
  imports: [CodeDebuggerShell, ReactivityGraph, TermTooltip],
  selector: 'app-reactivity-workbench',
  templateUrl: './reactivity-workbench.html',
})
export class ReactivityWorkbench {
  protected readonly glossary = REACTIVITY_GLOSSARY;
  protected readonly scenarios = REACTIVITY_SCENARIOS;

  protected readonly scenario = signal(REACTIVITY_SCENARIOS[0]);
  protected readonly steps = computed(() => buildReactivitySteps(this.scenario().actions));

  protected readonly playback = createStepPlayback(
    computed(() => this.steps().length),
    REACTIVITY_PLAYBACK_INTERVAL_MS,
  );

  protected readonly stepIndex = this.playback.stepIndex;
  protected readonly currentStep = computed(() => this.steps()[this.stepIndex()]);
  protected readonly copy = computed(() => REACTIVITY_STEP_COPY[this.currentStep().kind]);
  protected readonly theme = computed(() => ACCENT_THEME[this.copy().accent]);

  protected readonly codeBlocks = computed(() => {
    const { nodeId, title } = this.currentStep();
    const { activeClasses, activeTextClass } = this.theme();
    return REACTIVITY_CODE_BLOCKS.map((block) => ({
      ...block,
      isActive: block.id === nodeId,
      activeClasses,
      activeTextClass,
      debugLine: title,
    }));
  });

  protected selectScenario(scenario: ReactivityScenario): void {
    this.playback.reset();
    this.scenario.set(scenario);
  }

  protected scenarioButtonClass(scenario: ReactivityScenario): string {
    const state = this.scenario() === scenario ? 'active' : 'idle';
    return SCENARIO_BUTTON_BASE_CLASS + SCENARIO_BUTTON_STATE_CLASSES[state];
  }

  protected stepPillClass(index: number): string {
    return getStepPillClass(index, this.stepIndex());
  }
}
