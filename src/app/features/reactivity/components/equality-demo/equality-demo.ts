import { Component, computed, effect, signal } from '@angular/core';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import { getOptionButtonClass } from '../../../../shared/utils/stepper-classes.util';
import {
  EQUALITY_CASES,
  EQUALITY_EXAMPLES,
  EQUALITY_INITIAL_USER,
} from '../../data/equality-demo.data';
import {
  EQUALITY_ARROW_CLASSES,
  EQUALITY_PANEL_CLASSES,
} from '../../data/equality-demo-visual.config';
import { EqualityBehavior, EqualityPanel } from '../../interfaces/equality-demo.interface';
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
  protected readonly buttonClass = getOptionButtonClass;

  protected readonly cases = EQUALITY_CASES.map((item) => ({
    ...item,
    panels: item.panels.map((panel) =>
      createPanelLab(panel, EQUALITY_BEHAVIORS[item.id][panel.kind]),
    ),
  }));

  protected readonly selected = signal(this.cases[0]);

  protected runAction(): void {
    this.selected().panels.forEach((panel) => panel.run());
  }
}
