import { ResourceRequestOutcome } from '../interfaces/resource-demo.interface';

export const RESOURCE_OUTCOME_CLASSES: Readonly<Record<ResourceRequestOutcome, string>> = {
  pending: 'text-ng-warning',
  done: 'text-ng-success',
  failed: 'text-ng-error',
  cancelled: 'text-ng-text-subtle line-through',
};
