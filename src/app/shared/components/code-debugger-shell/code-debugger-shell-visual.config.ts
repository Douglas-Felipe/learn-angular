import { CodeTokenKind } from '../../utils/code-tokenizer.util';

export const CODE_TOKEN_CLASSES: Readonly<Record<CodeTokenKind, string>> = {
  plain: 'text-ng-text-muted',
  keyword: 'text-ng-secondary',
  decorator: 'text-ng-accent',
  function: 'text-ng-info',
  variable: 'text-ng-text',
  property: 'text-rose-700 dark:text-rose-300',
  type: 'text-cyan-800 dark:text-cyan-300',
  string: 'text-ng-success',
  number: 'text-ng-warning',
  comment: 'text-ng-text-subtle',
  tag: 'text-ng-info',
  attribute: 'text-ng-secondary',
};
