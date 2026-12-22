import { Component, computed, effect, signal, untracked } from '@angular/core';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import {
  UNTRACKED_BLOCK_CODE,
  UNTRACKED_FEEDBACK,
  UNTRACKED_INITIAL_FEEDBACK,
  UNTRACKED_KEY_LINE,
  UNTRACKED_PANELS,
  UNTRACKED_SOURCES,
  UNTRACKED_USERS,
  UNTRACKED_VISIBLE_LOGS,
} from '../../data/untracked-demo.data';
import {
  UNTRACKED_EFFECT_CLASSES,
  UNTRACKED_LINK_CLASSES,
} from '../../data/untracked-demo-visual.config';
import {
  UntrackedChange,
  UntrackedLinkState,
  UntrackedLogEntry,
  UntrackedPanelId,
} from '../../interfaces/untracked-demo.interface';

/** Os dois painéis usam effects de verdade: o que aparece na tela é o que o Angular executou. */
@Component({
  imports: [CodeDebuggerShell],
  selector: 'app-untracked-demo',
  templateUrl: './untracked-demo.html',
  host: { class: 'block' },
})
export class UntrackedDemo {
  protected readonly blockCode = UNTRACKED_BLOCK_CODE;
  protected readonly keyLine = UNTRACKED_KEY_LINE;

  private readonly currentUser = signal<string>(UNTRACKED_USERS[0]);
  private readonly counter = signal(0);
  private readonly change = signal<UntrackedChange>({ source: null });

  private readonly logs = {
    tracked: signal<readonly UntrackedLogEntry[]>([]),
    untracked: signal<readonly UntrackedLogEntry[]>([]),
  };

  protected readonly feedback = computed(() => {
    const { source } = this.change();
    return source ? UNTRACKED_FEEDBACK[source] : UNTRACKED_INITIAL_FEEDBACK;
  });

  protected readonly panels = computed(() => {
    const change = this.change();
    const values = { currentUser: this.currentUser(), counter: this.counter() };

    return UNTRACKED_PANELS.map((panel) => {
      const entries = this.logs[panel.id]();
      const hasRun = entries.at(-1)?.change === change;
      return {
        ...panel,
        hasRun,
        runs: entries.at(-1)?.run ?? 0,
        entries,
        effectClasses: UNTRACKED_EFFECT_CLASSES[hasRun ? 'ran' : 'idle'],
        links: UNTRACKED_SOURCES.map((id) => {
          const isConnected = panel.notifiedBy.includes(id);
          const connectedState = change.source === id ? 'fired' : 'connected';
          const state: UntrackedLinkState = isConnected ? connectedState : 'disconnected';
          return {
            id,
            value: values[id],
            state,
            isConnected,
            classes: UNTRACKED_LINK_CLASSES[state],
          };
        }),
      };
    });
  });

  constructor() {
    effect(() => this.log('tracked', this.currentUser(), this.counter()));
    effect(() => this.log('untracked', this.currentUser(), untracked(this.counter)));
  }

  protected changeUser(): void {
    this.currentUser.update(
      (user) =>
        UNTRACKED_USERS[
          (UNTRACKED_USERS.findIndex((name) => name === user) + 1) % UNTRACKED_USERS.length
        ],
    );
    this.change.set({ source: 'currentUser' });
  }

  protected incrementCounter(): void {
    this.counter.update((count) => count + 1);
    this.change.set({ source: 'counter' });
  }

  private log(panel: UntrackedPanelId, user: string, count: number): void {
    // untracked: `change` só alimenta o desenho e não pode virar gatilho dos effects da demo.
    const change = untracked(this.change);
    this.logs[panel].update((entries) =>
      [
        ...entries,
        {
          run: (entries.at(-1)?.run ?? 0) + 1,
          message: `Usuário ${user}, contador ${count}`,
          change,
        },
      ].slice(-UNTRACKED_VISIBLE_LOGS),
    );
  }
}
