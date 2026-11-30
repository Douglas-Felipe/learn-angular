import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TermTooltip } from '../../../../shared/components/term-tooltip/term-tooltip';
import { TreeShakingLab } from '../../components/tree-shaking-lab/tree-shaking-lab';
import { ACCENT_BADGE_CLASSES, ACCENT_STEP_CLASSES } from '../../data/ivy-visual.config';
import { RENDERING_GLOSSARY } from '../../data/rendering-glossary.data';
import {
  DOM_COMPARISON_ROWS,
  DOM_CONCEPT_CARDS,
  IVY_ACTIVATION_CYCLE_STEPS,
  IVY_ANATOMY_MNEMONIC,
  IVY_STRUCTURE_CARDS,
  SUMMARY_TO_LAB_CTA,
} from '../../data/rendering-summary.data';

@Component({
  imports: [RouterLink, TermTooltip, TreeShakingLab],
  selector: 'app-rendering-summary',
  templateUrl: './rendering-summary.html',
})
export class RenderingSummary {
  protected readonly conceptCards = DOM_CONCEPT_CARDS;
  protected readonly comparisonRows = DOM_COMPARISON_ROWS;
  protected readonly structureCards = IVY_STRUCTURE_CARDS;
  protected readonly anatomyMnemonic = IVY_ANATOMY_MNEMONIC;
  protected readonly activationSteps = IVY_ACTIVATION_CYCLE_STEPS;
  protected readonly labCta = SUMMARY_TO_LAB_CTA;
  protected readonly glossary = RENDERING_GLOSSARY;
  protected readonly accentBadgeClasses = ACCENT_BADGE_CLASSES;
  protected readonly accentStepClasses = ACCENT_STEP_CLASSES;
}
