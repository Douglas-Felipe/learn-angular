import { ResourceStatus } from '@angular/core';
import { ReactivityAccentTone } from './reactivity.interface';

export interface DemoUser {
  readonly name: string;
  readonly role: string;
}

export interface ResourceUserOption {
  /** `undefined` significa "ninguém escolhido": o loader não roda. */
  readonly userId: string | undefined;
  readonly label: string;
}

export type ResourceRequestOutcome = 'pending' | 'done' | 'failed' | 'cancelled';

export interface ResourceRequest {
  readonly id: number;
  readonly userId: string;
  readonly outcome: ResourceRequestOutcome;
}

export interface ResourceStatusCopy {
  readonly status: ResourceStatus;
  readonly accent: ReactivityAccentTone;
  /** O que a etapa do meio (a busca) está fazendo. */
  readonly loader: string;
  readonly meaning: string;
  readonly explanation: string;
}
