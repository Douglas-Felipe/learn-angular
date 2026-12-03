import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import { DebuggerCodeBlockView } from '../../../../shared/components/code-debugger-shell/code-debugger-shell.interface';
import { TermTooltip } from '../../../../shared/components/term-tooltip/term-tooltip';
import { DiDecoratorsComparison } from '../../components/di-decorators-comparison/di-decorators-comparison';
import { DiModifiersGuide } from '../../components/di-modifiers-guide/di-modifiers-guide';
import { DI_GLOSSARY } from '../../data/di-glossary.data';
import {
  DI_COMPONENT_DIRECTIVE_CURIOSITY,
  DI_MODERN_PATTERN_BLOCKS,
  DI_MODERN_PATTERNS_EXAMPLE,
  DI_OVERVIEW_PILLARS,
  DI_PROVIDER_SCOPE_ROWS,
  DI_PROVIDER_TYPE_CARDS,
  DI_SUMMARY_TO_LAB_CTA,
} from '../../data/di-summary.data';
import {
  DI_ACCENT_BADGE_CLASSES,
  DI_ACCENT_DEBUGGER_BLOCK_CLASSES,
  DI_DEBUGGER_THEME,
} from '../../data/di-visual.config';

const MODERN_PATTERN_VIEWS: readonly DebuggerCodeBlockView[] = DI_MODERN_PATTERN_BLOCKS.map(
  (block) => ({
    id: block.id,
    signature: block.signature,
    descriptionComment: block.descriptionComment,
    exampleLine: block.exampleLine,
    closingBrace: block.closingBrace,
    omitBraces: block.omitBraces,
    isActive: true,
    activeClasses: DI_ACCENT_DEBUGGER_BLOCK_CLASSES[block.accent].activeClasses,
    activeTextClass: DI_ACCENT_DEBUGGER_BLOCK_CLASSES[block.accent].activeTextClass,
    debugLine: block.debugLine,
  })
);

@Component({
  imports: [
    CodeDebuggerShell,
    DiDecoratorsComparison,
    DiModifiersGuide,
    RouterLink,
    TermTooltip,
  ],
  selector: 'app-di-summary',
  templateUrl: './di-summary.html',
})
export class DiSummary {
  protected readonly glossary = DI_GLOSSARY;
  protected readonly pillars = DI_OVERVIEW_PILLARS;
  protected readonly modernExample = DI_MODERN_PATTERNS_EXAMPLE;
  protected readonly modernBlocks = MODERN_PATTERN_VIEWS;
  protected readonly modernTheme = DI_DEBUGGER_THEME.consumer;
  protected readonly providerTypes = DI_PROVIDER_TYPE_CARDS;
  protected readonly providerScopes = DI_PROVIDER_SCOPE_ROWS;
  protected readonly curiosity = DI_COMPONENT_DIRECTIVE_CURIOSITY;
  protected readonly labCta = DI_SUMMARY_TO_LAB_CTA;
  protected readonly accentBadgeClasses = DI_ACCENT_BADGE_CLASSES;
}
