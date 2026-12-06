import { Component, input } from '@angular/core';
import { DI_NODE_CARD_BASE_CLASS, DI_NODE_STATE_CLASSES } from '../../data/di-visual.config';
import { DiNodeId, DiNodeLookupState } from '../../interfaces/dependency-injection.interface';

@Component({
  selector: 'app-di-tree-node-card',
  templateUrl: './di-tree-node-card.html',
})
export class DiTreeNodeCard {
  readonly nodeId = input.required<DiNodeId>();
  readonly label = input.required<string>();
  readonly subtitle = input.required<string>();
  readonly state = input.required<DiNodeLookupState>();

  protected readonly baseClass = DI_NODE_CARD_BASE_CLASS;
  protected readonly stateClasses = DI_NODE_STATE_CLASSES;
}
