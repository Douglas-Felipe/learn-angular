import { Component, computed, input } from '@angular/core';
import {
  REACTIVITY_NODES,
  REACTIVITY_STATUS_LABELS,
  REACTIVITY_STEP_COPY,
} from '../../data/reactivity-graph.data';
import {
  EDGE_FLOW_CLASSES,
  GRAPH_NODE_HEIGHT,
  GRAPH_NODE_POSITIONS,
  GRAPH_NODE_WIDTH,
  NODE_STATUS_CLASSES,
} from '../../data/reactivity-visual.config';
import { ReactivityStep } from '../../interfaces/reactivity.interface';
import { REACTIVITY_EDGES } from '../../utils/reactivity-simulation.util';

const EDGE_GEOMETRY = REACTIVITY_EDGES.map(({ id, from, to, isLive }) => {
  const start = GRAPH_NODE_POSITIONS[from];
  const end = GRAPH_NODE_POSITIONS[to];
  return {
    id,
    x1: start.x + GRAPH_NODE_WIDTH + 4,
    y1: start.y + GRAPH_NODE_HEIGHT / 2,
    x2: end.x - 4,
    y2: end.y + GRAPH_NODE_HEIGHT / 2,
    isDashed: !isLive,
  };
});

@Component({
  selector: 'app-reactivity-graph',
  templateUrl: './reactivity-graph.html',
  host: { class: 'block' },
})
export class ReactivityGraph {
  readonly step = input.required<ReactivityStep>();

  protected readonly nodeWidth = GRAPH_NODE_WIDTH;
  protected readonly nodeHeight = GRAPH_NODE_HEIGHT;

  protected readonly nodes = computed(() =>
    REACTIVITY_NODES.map(({ id, kind, isLive }) => {
      const node = this.step().nodes[id];
      return {
        ...node,
        id,
        kind,
        isLive,
        position: GRAPH_NODE_POSITIONS[id],
        statusLabel: REACTIVITY_STATUS_LABELS[node.status],
        classes: NODE_STATUS_CLASSES[node.status],
      };
    }),
  );

  protected readonly edges = computed(() => {
    const { kind, activeEdges } = this.step();
    const { flow } = REACTIVITY_STEP_COPY[kind];
    return EDGE_GEOMETRY.map((edge) => {
      const edgeFlow = activeEdges.includes(edge.id) ? flow : 'none';
      return { ...edge, flow: edgeFlow, class: EDGE_FLOW_CLASSES[edgeFlow] };
    });
  });

  /** O conteúdo de um SVG com role="img" não é lido, então o estado vai no rótulo. */
  protected readonly ariaLabel = computed(
    () =>
      'Grafo de reatividade. ' +
      this.nodes()
        .map((node) => `${node.id}: ${node.value}, ${node.statusLabel}`)
        .join('; '),
  );
}
