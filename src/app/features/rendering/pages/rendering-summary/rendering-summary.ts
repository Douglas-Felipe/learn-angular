import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import { DebuggerCodeBlockView } from '../../../../shared/components/code-debugger-shell/code-debugger-shell.interface';
import { TermTooltip } from '../../../../shared/components/term-tooltip/term-tooltip';
import { TreeShakingLab } from '../../components/tree-shaking-lab/tree-shaking-lab';
import {
  ACCENT_BADGE_CLASSES,
  ACCENT_DEBUGGER_BLOCK_CLASSES,
  ACCENT_STEP_CLASSES,
  IVY_DEBUGGER_THEME,
} from '../../data/ivy-visual.config';
import { RENDERING_GLOSSARY } from '../../data/rendering-glossary.data';
import {
  DOM_COMPARISON_ROWS,
  DOM_CONCEPT_CARDS,
  IVY_ACTIVATION_CYCLE_STEPS,
  IVY_ACTIVATION_EXAMPLE_BLOCKS,
  IVY_ACTIVATION_EXAMPLE_COMPONENT,
  IVY_STRUCTURE_CARDS,
  SUMMARY_TO_LAB_CTA,
} from '../../data/rendering-summary.data';

const ACTIVATION_EXAMPLE_BLOCK_VIEWS: readonly DebuggerCodeBlockView[] =
  IVY_ACTIVATION_EXAMPLE_BLOCKS.map((block) => ({
    id: block.id,
    signature: block.signature,
    descriptionComment: block.descriptionComment,
    exampleLine: block.exampleLine,
    closingBrace: block.closingBrace,
    isActive: true,
    activeClasses: ACCENT_DEBUGGER_BLOCK_CLASSES[block.accent].activeClasses,
    activeTextClass: ACCENT_DEBUGGER_BLOCK_CLASSES[block.accent].activeTextClass,
    debugLine: block.debugLine,
  }));

@Component({
  imports: [CodeDebuggerShell, RouterLink, TermTooltip, TreeShakingLab],
  selector: 'app-rendering-summary',
  templateUrl: './rendering-summary.html',
})
export class RenderingSummary {
  protected readonly conceptCards = DOM_CONCEPT_CARDS;
  protected readonly comparisonRows = DOM_COMPARISON_ROWS;
  protected readonly structureCards = IVY_STRUCTURE_CARDS;
  protected readonly activationExample = IVY_ACTIVATION_EXAMPLE_COMPONENT;
  protected readonly activationExampleBlocks = ACTIVATION_EXAMPLE_BLOCK_VIEWS;
  protected readonly activationExampleTheme = IVY_DEBUGGER_THEME.trigger;
  protected readonly activationSteps = IVY_ACTIVATION_CYCLE_STEPS;
  protected readonly labCta = SUMMARY_TO_LAB_CTA;
  protected readonly glossary = RENDERING_GLOSSARY;
  protected readonly accentBadgeClasses = ACCENT_BADGE_CLASSES;
  protected readonly accentStepClasses = ACCENT_STEP_CLASSES;
}
