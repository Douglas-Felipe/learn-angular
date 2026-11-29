import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TreeShakingLab } from '../../components/tree-shaking-lab/tree-shaking-lab';
import {
  DOM_COMPARISON_ROWS,
  DOM_CONCEPT_CARDS,
  IVY_ACTIVATION_CYCLE_STEPS,
  IVY_ANATOMY_MNEMONIC,
  IVY_STRUCTURE_CARDS,
  SUMMARY_TO_LAB_CTA,
} from '../../data/rendering-summary.data';

@Component({
  imports: [RouterLink, TreeShakingLab],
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
}
