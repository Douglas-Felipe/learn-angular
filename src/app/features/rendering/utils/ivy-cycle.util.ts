import {
  IVY_FLOW_STEPS_COPY,
  IVY_FLOW_STEP_ORDER,
  MEMORY_STATUS_BADGES,
  STATIC_PROFILE_TITLE,
} from '../data/ivy-cycle.data';
import {
  IvyFlowStep,
  LayerHighlightState,
  MemoryComparisonRow,
} from '../interfaces/rendering.interface';

function resolveLayerState(layerIndex: number, stepIndex: number): LayerHighlightState {
  if (layerIndex === stepIndex) {
    return 'active';
  }
  return layerIndex < stepIndex ? 'done' : 'idle';
}

function resolveArrowState(arrowIndex: number, stepIndex: number): LayerHighlightState {
  const targetLayerIndex = arrowIndex + 1;
  if (stepIndex === targetLayerIndex) {
    return 'active';
  }
  return stepIndex > targetLayerIndex ? 'done' : 'idle';
}

function buildMemoryRows(prevClicks: number, nextClicks: number): readonly MemoryComparisonRow[] {
  const clicksChanged = prevClicks !== nextClicks;
  return [
    {
      id: 'title',
      label: 'Ponto 1: Título fixo',
      prevValue: STATIC_PROFILE_TITLE,
      nextValue: STATIC_PROFILE_TITLE,
      changed: false,
      statusBadge: MEMORY_STATUS_BADGES.unchanged,
    },
    {
      id: 'clicks',
      label: 'Ponto 2: {{ cliques }}',
      prevValue: String(prevClicks),
      nextValue: String(nextClicks),
      changed: clicksChanged,
      statusBadge: clicksChanged ? MEMORY_STATUS_BADGES.changed : MEMORY_STATUS_BADGES.unchanged,
    },
  ];
}

/**
 * Generates the 4 sequential steps of the guided Angular Ivy rendering flow.
 */
export function buildIvyFlowSteps(prevClicks: number, nextClicks: number): readonly IvyFlowStep[] {
  const hasChange = prevClicks !== nextClicks;
  const memoryRows = buildMemoryRows(prevClicks, nextClicks);

  return IVY_FLOW_STEP_ORDER.map((stepId, stepIndex) => {
    const copy = IVY_FLOW_STEPS_COPY[stepId];
    return {
      stepId,
      stepNumber: stepIndex + 1,
      shortLabel: copy.shortLabel,
      title: copy.title,
      explanation: copy.explanation,
      detailedExplanation: copy.detailedExplanation,
      keyTakeaway: copy.keyTakeaway,
      ivyFunction: copy.ivyFunction,
      ivyFunctionNote: copy.ivyFunctionNote,
      layerStates: {
        trigger: resolveLayerState(0, stepIndex),
        template: resolveLayerState(1, stepIndex),
        memory: resolveLayerState(2, stepIndex),
        dom: resolveLayerState(3, stepIndex),
      },
      arrowStates: [
        resolveArrowState(0, stepIndex),
        resolveArrowState(1, stepIndex),
        resolveArrowState(2, stepIndex),
      ],
      triggerClicks: nextClicks,
      domClicks: stepIndex === 3 ? nextClicks : prevClicks,
      domUpdatedNow: stepIndex === 3 && hasChange,
      memoryRows,
    };
  });
}
