import { Component, input } from '@angular/core';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import { CodeCase } from '../../interfaces/reactivity-guide.interface';

@Component({
  imports: [CodeDebuggerShell],
  selector: 'app-code-cases',
  templateUrl: './code-cases.html',
  host: { class: 'block' },
})
export class CodeCases {
  readonly heading = input.required<string>();
  readonly intro = input.required<string>();
  readonly cases = input.required<readonly CodeCase[]>();
}
