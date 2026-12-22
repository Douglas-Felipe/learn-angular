import { Component, computed, input } from '@angular/core';
import { DebuggerCodeBlockView } from './code-debugger-shell.interface';

@Component({
  selector: 'app-code-debugger-shell',
  templateUrl: './code-debugger-shell.html',
  host: {
    class: 'block',
  },
})
export class CodeDebuggerShell {
  readonly ariaLabel = input.required<string>();
  readonly fileName = input.required<string>();
  /** Sem rótulo, o selo de breakpoint não aparece. */
  readonly breakpointLabel = input<string>();
  readonly breakpointBadgeClasses = input<string>('');
  readonly breakpointDotClass = input<string>('');
  readonly blocks = input<readonly DebuggerCodeBlockView[]>([]);
  readonly showClassClosingBrace = input<boolean>(true);

  /** Trecho estático, exibido no lugar de `blocks`. */
  readonly code = input<string>();
  /** Linha do trecho em destaque, a partir de 1. */
  readonly highlightedLine = input<number>();

  protected readonly language = computed(() => (this.fileName().endsWith('.html') ? 'HTML' : 'TS'));

  protected readonly codeLines = computed(() =>
    this.code()
      ?.split('\n')
      .map((line, index) => {
        const commentStart = line.search(/(?<=^|\s)\/\//);
        const codeEnd = commentStart === -1 ? line.length : commentStart;
        return {
          text: line.slice(0, codeEnd),
          comment: line.slice(codeEnd),
          isHighlighted: index + 1 === this.highlightedLine(),
        };
      }),
  );
}
