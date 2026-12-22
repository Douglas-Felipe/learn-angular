import { Component, computed, effect, resource, signal } from '@angular/core';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import {
  RACE_DELAYS_MS,
  RACE_MANUAL_CODE,
  RACE_RESOURCE_CODE,
  RACE_SWITCH_MS,
} from '../../data/resource-guide.data';
import { DEMO_USERS } from '../../data/resource-demo.data';
import { DemoUser } from '../../interfaces/resource-demo.interface';
import { fetchDemoUser } from '../../utils/fake-user-api.util';

@Component({
  imports: [CodeDebuggerShell],
  selector: 'app-race-demo',
  templateUrl: './race-demo.html',
  host: { class: 'block' },
})
export class RaceDemo {
  private readonly userId = signal<keyof typeof RACE_DELAYS_MS | undefined>(undefined);
  protected readonly isRunning = signal(false);

  protected readonly selectedName = computed(() => {
    const id = this.userId();
    return id && DEMO_USERS[id]?.name;
  });

  private readonly manualUser = signal<DemoUser | undefined>(undefined);
  private readonly user = resource({
    params: () => this.userId(),
    loader: ({ params: id, abortSignal }) => fetchDemoUser(id, abortSignal, RACE_DELAYS_MS[id]),
  });

  protected readonly panels = [
    {
      id: 'manual',
      title: 'Buscando à mão com effect',
      code: RACE_MANUAL_CODE,
      shown: computed(() => this.manualUser()?.name),
    },
    {
      id: 'resource',
      title: 'Com resource',
      code: RACE_RESOURCE_CODE,
      shown: computed(() => (this.user.hasValue() ? this.user.value().name : undefined)),
    },
  ];

  constructor() {
    // Sem cancelamento de propósito: é o bug demonstrado.
    effect(() => {
      const id = this.userId();
      if (id) {
        void fetchDemoUser(id, undefined, RACE_DELAYS_MS[id]).then((user) =>
          this.manualUser.set(user),
        );
      }
    });
  }

  protected run(): void {
    this.isRunning.set(true);
    this.manualUser.set(undefined);
    this.userId.set('ana');
    setTimeout(() => this.userId.set('bruno'), RACE_SWITCH_MS);
    setTimeout(() => this.isRunning.set(false), RACE_DELAYS_MS.ana + RACE_SWITCH_MS);
  }
}
