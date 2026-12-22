import { Component, effect, signal } from '@angular/core';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import {
  DRAFT_CLEAN_CODE,
  DRAFT_LEAKY_CODE,
  DRAFT_SAVE_DELAY_MS,
} from '../../data/effect-guide.data';

@Component({
  imports: [CodeDebuggerShell],
  selector: 'app-draft-demo',
  templateUrl: './draft-demo.html',
  host: { class: 'block' },
})
export class DraftDemo {
  protected readonly text = signal('');

  private readonly leaky = signal({ saves: 0, last: '' });
  private readonly clean = signal({ saves: 0, last: '' });

  protected readonly panels = [
    { id: 'leaky', title: 'Sem limpeza', code: DRAFT_LEAKY_CODE, state: this.leaky },
    { id: 'clean', title: 'Com onCleanup', code: DRAFT_CLEAN_CODE, state: this.clean },
  ];

  constructor() {
    effect(() => {
      this.scheduleSave(this.leaky, this.text());
    });

    effect((onCleanup) => {
      const timer = this.scheduleSave(this.clean, this.text());
      onCleanup(() => clearTimeout(timer));
    });
  }

  /** Texto vazio não é rascunho: evita salvar assim que a tela abre. */
  private scheduleSave(
    target: typeof this.leaky,
    text: string,
  ): ReturnType<typeof setTimeout> | undefined {
    if (!text) {
      return undefined;
    }
    return setTimeout(
      () => target.update(({ saves }) => ({ saves: saves + 1, last: text })),
      DRAFT_SAVE_DELAY_MS,
    );
  }
}
