import { Component, computed, effect, signal } from '@angular/core';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import {
  EQUALITY_CASES,
  EQUALITY_EXAMPLES,
  EQUALITY_INITIAL_USER,
} from '../../data/equality-demo.data';
import {
  EQUALITY_ARROW_CLASSES,
  EQUALITY_PANEL_CLASSES,
} from '../../data/equality-demo-visual.config';
import {
  SCENARIO_BUTTON_BASE_CLASS,
  SCENARIO_BUTTON_STATE_CLASSES,
} from '../../data/reactivity-visual.config';
import {
  EqualityBehavior,
  EqualityCase,
  EqualityPanel,
} from '../../interfaces/equality-demo.interface';
import { EQUALITY_BEHAVIORS } from '../../utils/signal-equality.util';

/** Cada painel tem um signal e um effect de verdade: o Angular decide quem é avisado. */
function createPanelLab(panel: EqualityPanel, { equal, change }: EqualityBehavior) {
  let wasEqual = false;
  const user = signal(
    { ...EQUALITY_INITIAL_USER },
    { equal: (before, after) => (wasEqual = equal(before, after)) },
  );
  const stored = signal(EQUALITY_INITIAL_USER.pontos);
  const isEqual = signal<boolean | null>(null);
  const screen = signal({ pontos: EQUALITY_INITIAL_USER.pontos, updates: 0 });

  effect(() => {
    const { pontos } = user();
    screen.update(({ updates }) => ({ pontos, updates: updates + 1 }));
  });

  return {
    ...panel,
    ...EQUALITY_PANEL_CLASSES[panel.kind],
    stored: stored.asReadonly(),
    isEqual: isEqual.asReadonly(),
    screen: screen.asReadonly(),
    arrow: computed(() => {
      const result = isEqual();
      return EQUALITY_ARROW_CLASSES[
        result === null ? 'waiting' : result ? 'silent' : 'notified'
      ];
    }),
    run: () => {
      user.update(change);
      isEqual.set(wasEqual);
      stored.set(user().pontos);
    },
  };
}

@Component({
  imports: [CodeDebuggerShell],
  selector: 'app-equality-demo',
  templateUrl: './equality-demo.html',
  host: { class: 'block' },
})
export class EqualityDemo {
  protected readonly examples = EQUALITY_EXAMPLES;
  protected readonly cases = EQUALITY_CASES;

  private readonly labs = EQUALITY_CASES.map(({ id, panels }) => ({
    id,
    panels: panels.map((panel) => createPanelLab(panel, EQUALITY_BEHAVIORS[id][panel.kind])),
  }));

  protected readonly selected = signal(EQUALITY_CASES[0]);
  protected readonly panels = computed(
    () => this.labs.find(({ id }) => id === this.selected().id)!.panels,
  );

  protected runAction(): void {
    this.panels().forEach((panel) => panel.run());
  }

  protected caseClass(option: EqualityCase): string {
    const state = this.selected() === option ? 'active' : 'idle';
    return SCENARIO_BUTTON_BASE_CLASS + SCENARIO_BUTTON_STATE_CLASSES[state];
  }
}
