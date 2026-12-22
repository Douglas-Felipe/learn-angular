import { Component } from '@angular/core';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import { TermTooltip } from '../../../../shared/components/term-tooltip/term-tooltip';
import { DI_GLOSSARY } from '../../data/di-glossary.data';
import { DI_DECORATOR_CARDS, DI_DECORATOR_COMPARISON_ROWS } from '../../data/di-summary.data';
import { DI_ACCENT_BADGE_CLASSES } from '../../data/di-visual.config';

@Component({
  selector: 'app-di-decorators-comparison',
  imports: [CodeDebuggerShell, TermTooltip],
  templateUrl: './di-decorators-comparison.html',
  host: {
    class: 'block'
  }
})
export class DiDecoratorsComparison {
  protected readonly glossary = DI_GLOSSARY;
  protected readonly decoratorCards = DI_DECORATOR_CARDS;
  protected readonly comparisonRows = DI_DECORATOR_COMPARISON_ROWS;
  protected readonly accentBadgeClasses = DI_ACCENT_BADGE_CLASSES;
}
