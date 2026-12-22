import { Component, computed, resource, signal } from '@angular/core';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import {
  EDITED_USER,
  RESOURCE_CLASS_CODE,
  RESOURCE_OUTCOME_LABELS,
  RESOURCE_RETRY_EXPLANATION,
  RESOURCE_STATUSES,
  RESOURCE_TEMPLATE_CODE,
  RESOURCE_USER_OPTIONS,
  RESOURCE_VISIBLE_REQUESTS,
} from '../../data/resource-demo.data';
import { RESOURCE_OUTCOME_CLASSES } from '../../data/resource-demo-visual.config';
import {
  ACCENT_THEME,
  SCENARIO_BUTTON_BASE_CLASS,
  SCENARIO_BUTTON_STATE_CLASSES,
} from '../../data/reactivity-visual.config';
import {
  DemoUser,
  ResourceRequest,
  ResourceRequestOutcome,
} from '../../interfaces/resource-demo.interface';
import { fetchDemoUser } from '../../utils/fake-user-api.util';

/** Usa um `resource` de verdade; só o servidor é de mentira. */
@Component({
  imports: [CodeDebuggerShell],
  selector: 'app-resource-workbench',
  templateUrl: './resource-workbench.html',
})
export class ResourceWorkbench {
  protected readonly options = RESOURCE_USER_OPTIONS;
  protected readonly statuses = RESOURCE_STATUSES;
  protected readonly outcomeLabels = RESOURCE_OUTCOME_LABELS;
  protected readonly outcomeClasses = RESOURCE_OUTCOME_CLASSES;
  protected readonly classCode = RESOURCE_CLASS_CODE;
  protected readonly templateCode = RESOURCE_TEMPLATE_CODE;

  protected readonly userId = signal<string | undefined>(undefined);
  protected readonly requests = signal<readonly ResourceRequest[]>([]);

  protected readonly user = resource({
    params: () => this.userId(),
    loader: ({ params, abortSignal }) => this.loadUser(params, abortSignal),
  });

  protected readonly current = computed(
    () => RESOURCE_STATUSES.find(({ status }) => status === this.user.status())!,
  );
  protected readonly explanation = computed(() =>
    this.user.status() === 'reloading' && !this.user.hasValue()
      ? RESOURCE_RETRY_EXPLANATION
      : this.current().explanation,
  );
  protected readonly theme = computed(() => ACCENT_THEME[this.current().accent]);

  protected editLocally(): void {
    this.user.set(EDITED_USER);
  }

  protected optionClass(userId: string | undefined): string {
    const state = this.userId() === userId ? 'active' : 'idle';
    return SCENARIO_BUTTON_BASE_CLASS + SCENARIO_BUTTON_STATE_CLASSES[state];
  }

  private async loadUser(userId: string, abortSignal: AbortSignal): Promise<DemoUser> {
    const id = (this.requests().at(-1)?.id ?? 0) + 1;
    this.requests.update((requests) =>
      [...requests, { id, userId, outcome: 'pending' as const }].slice(-RESOURCE_VISIBLE_REQUESTS),
    );

    try {
      const user = await fetchDemoUser(userId, abortSignal);
      this.finishRequest(id, 'done');
      return user;
    } catch (error) {
      this.finishRequest(id, abortSignal.aborted ? 'cancelled' : 'failed');
      throw error;
    }
  }

  private finishRequest(id: number, outcome: ResourceRequestOutcome): void {
    this.requests.update((requests) =>
      requests.map((request) => (request.id === id ? { ...request, outcome } : request)),
    );
  }
}
