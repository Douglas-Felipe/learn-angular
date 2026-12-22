import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import {
  CodeLanguage,
  CodeToken,
  tokenizeCode,
  tokenizeCodeLines,
} from '../../utils/code-tokenizer.util';
import { CODE_TOKEN_CLASSES } from './code-debugger-shell-visual.config';
import { DebuggerCodeBlockView } from './code-debugger-shell.interface';

@Component({
  imports: [NgTemplateOutlet],
  selector: 'app-code-debugger-shell',
  templateUrl: './code-debugger-shell.html',
  host: {
    // Trilha minmax(0, 1fr): linhas longas rolam aqui dentro, sem alargar quem usa o componente.
    class: 'grid grid-cols-1 content-start',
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

  /** Código fixo exibido antes de `blocks`. */
  readonly classHeader = input<string>('');

  protected readonly plainClass = CODE_TOKEN_CLASSES.plain;

  private readonly language = computed<CodeLanguage>(() =>
    this.fileName().endsWith('.html') ? 'html' : 'ts',
  );
  protected readonly languageLabel = computed(() => this.language().toUpperCase());

  protected readonly headerTokens = computed(() =>
    tokenizeCode(this.classHeader(), this.language()),
  );

  protected readonly blockViews = computed(() =>
    this.blocks().map((block) => ({
      ...block,
      signatureTokens: tokenizeCode(block.signature, this.language()),
      commentTokens: tokenizeCode(block.descriptionComment, this.language()),
      exampleTokens: tokenizeCode(block.exampleLine, this.language()),
      closingTokens: tokenizeCode(block.closingBrace ?? '}', this.language()),
    })),
  );

  protected readonly codeLines = computed(() => {
    const code = this.code();
    return code === undefined ? undefined : tokenizeCodeLines(code, this.language());
  });

  protected tokenClass(token: CodeToken): string {
    return CODE_TOKEN_CLASSES[token.kind];
  }
}
