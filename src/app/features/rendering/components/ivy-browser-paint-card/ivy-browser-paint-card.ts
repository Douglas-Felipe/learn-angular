import { Component, computed, input } from '@angular/core';
import { BROWSER_PIPELINE_STAGES, IVY_FLOW_STEPS_COPY } from '../../data/ivy-cycle.data';
import { IvyFlowStep } from '../../interfaces/rendering.interface';

@Component({
  selector: 'app-ivy-browser-paint-card',
  templateUrl: './ivy-browser-paint-card.html',
  host: {
    class: 'block',
  },
})
export class IvyBrowserPaintCard {
  readonly step = input.required<IvyFlowStep>();
  readonly cardClass = input.required<string>();

  protected readonly pipelineStages = BROWSER_PIPELINE_STAGES;
  protected readonly layerCopy = computed(() => IVY_FLOW_STEPS_COPY[this.step().mode].browser);
}
