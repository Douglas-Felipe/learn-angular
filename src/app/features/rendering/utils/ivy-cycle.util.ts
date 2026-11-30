import { DebuggerCodeBlockView } from '../../../shared/components/code-debugger-shell/code-debugger-shell.interface';
import {
  IVY_DEBUGGER_BLOCK_TEMPLATES,
  IVY_FLOW_STEPS_COPY,
  IVY_FLOW_STEP_ORDER,
  LVIEW_NO_CHANGE_LABEL,
  MEMORY_STATUS_BADGES,
  STATIC_PROFILE_TITLE,
} from '../data/ivy-cycle.data';
import { IVY_DEBUGGER_THEME } from '../data/ivy-visual.config';
import {
  BrowserRenderHookState,
  IvyCycleMode,
  IvyFlowStep,
  IvyFlowStepId,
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

function buildLayerStates(stepIndex: number): Readonly<Record<IvyFlowStepId, LayerHighlightState>> {
  return Object.fromEntries(
    IVY_FLOW_STEP_ORDER.map((id, idx) => [id, resolveLayerState(idx, stepIndex)])
  ) as Readonly<Record<IvyFlowStepId, LayerHighlightState>>;
}

function buildMemoryRows(
  mode: IvyCycleMode,
  prevClicks: number,
  nextClicks: number
): readonly MemoryComparisonRow[] {
  if (mode === 'initial') {
    return [
      {
        id: 'title',
        slotIndex: 2,
        label: 'Slot 2: {{ titulo() }}',
        prevValue: LVIEW_NO_CHANGE_LABEL,
        nextValue: STATIC_PROFILE_TITLE,
        changed: true,
        statusBadge: MEMORY_STATUS_BADGES.initialCreate,
      },
      {
        id: 'clicks',
        slotIndex: 4,
        label: 'Slot 4: {{ cliques() }}',
        prevValue: LVIEW_NO_CHANGE_LABEL,
        nextValue: String(nextClicks),
        changed: true,
        statusBadge: MEMORY_STATUS_BADGES.initialCreate,
      },
    ];
  }

  const clicksChanged = prevClicks !== nextClicks;
  return [
    {
      id: 'title',
      slotIndex: 2,
      label: 'Slot 2: {{ titulo() }}',
      prevValue: STATIC_PROFILE_TITLE,
      nextValue: STATIC_PROFILE_TITLE,
      changed: false,
      statusBadge: MEMORY_STATUS_BADGES.unchanged,
    },
    {
      id: 'clicks',
      slotIndex: 4,
      label: 'Slot 4: {{ cliques() }}',
      prevValue: String(prevClicks),
      nextValue: String(nextClicks),
      changed: clicksChanged,
      statusBadge: clicksChanged ? MEMORY_STATUS_BADGES.changed : MEMORY_STATUS_BADGES.unchanged,
    },
  ];
}

function buildBrowserHooks(
  mode: IvyCycleMode,
  hasChange: boolean
): readonly BrowserRenderHookState[] {
  const everyExecuted = mode === 'initial' || hasChange;
  return [
    {
      id: 'afterNextRender',
      name: 'afterNextRender()',
      frequency: 'Executa 1x após a 1ª renderização',
      executed: mode === 'initial',
      statusBadge: mode === 'initial' ? 'Executado (1ª vez)' : 'Não roda novamente',
      description:
        'Ideal para medições iniciais ou libs de DOM/Canvas logo após a primeira montagem.',
    },
    {
      id: 'afterEveryRender',
      name: 'afterEveryRender()',
      frequency: 'Executa após todo ciclo com DOM renderizado',
      executed: everyExecuted,
      statusBadge: everyExecuted ? 'Executado' : 'Sem mudança',
      description:
        'Sincroniza foco, scroll ou layout sempre que o Angular conclui um ciclo de renderização.',
    },
  ];
}

/**
 * Generates the 5 sequential steps of the guided Angular Ivy & Browser rendering flow.
 */
export function buildIvyFlowSteps(
  mode: IvyCycleMode,
  prevClicks: number,
  nextClicks: number
): readonly IvyFlowStep[] {
  const hasChange = prevClicks !== nextClicks;
  const memoryRows = buildMemoryRows(mode, prevClicks, nextClicks);
  const browserHooks = buildBrowserHooks(mode, hasChange);
  const memoryStartIndex = IVY_FLOW_STEP_ORDER.indexOf('memory');
  const domStartIndex = IVY_FLOW_STEP_ORDER.indexOf('dom');
  const arrowIndices = IVY_FLOW_STEP_ORDER.slice(0, -1);

  return IVY_FLOW_STEP_ORDER.map((stepId, stepIndex) => {
    const copy = IVY_FLOW_STEPS_COPY[mode][stepId];
    const domReached = stepIndex >= domStartIndex;

    return {
      mode,
      stepId,
      stepNumber: stepIndex + 1,
      shortLabel: copy.shortLabel,
      title: copy.title,
      explanation: copy.explanation,
      detailedExplanation: copy.detailedExplanation,
      keyTakeaway: copy.keyTakeaway,
      ivyFunction: copy.ivyFunction,
      ivyFunctionNote: copy.ivyFunctionNote,
      layerStates: buildLayerStates(stepIndex),
      arrowStates: arrowIndices.map((_, arrowIndex) => resolveArrowState(arrowIndex, stepIndex)),
      triggerClicks: nextClicks,
      domClicks: domReached ? nextClicks : prevClicks,
      memoryRevealed: stepIndex >= memoryStartIndex,
      titleUpdatedNow: mode === 'initial' && stepId === 'dom',
      staticNodesCreatedNow: mode === 'initial' && stepId === 'dom',
      domUpdatedNow: stepId === 'dom' && (mode === 'initial' || hasChange),
      browserPaintActive: stepId === 'browser',
      memoryRows,
      browserHooks,
      activeDebuggerBlockId: stepId,
      debuggerDebugLine: `${copy.ivyFunction} | cliques: ${domReached ? nextClicks : prevClicks} → ${nextClicks}`,
    };
  });
}

/**
 * Maps static Ivy debugger block templates into view blocks synchronized with the active step.
 */
export function buildIvyDebuggerBlocks(step: IvyFlowStep): readonly DebuggerCodeBlockView[] {
  const theme = IVY_DEBUGGER_THEME[step.stepId];
  return IVY_DEBUGGER_BLOCK_TEMPLATES.map((tpl) => ({
    id: tpl.id,
    signature: tpl.signature[step.mode],
    descriptionComment: tpl.descriptionComment[step.mode],
    exampleLine: tpl.exampleLine[step.mode],
    closingBrace: tpl.closingBrace,
    isActive: tpl.id === step.activeDebuggerBlockId,
    activeClasses: theme.blockActiveClasses,
    activeTextClass: theme.blockTextClass,
    debugLine: tpl.id === step.activeDebuggerBlockId ? step.debuggerDebugLine : undefined,
  }));
}
