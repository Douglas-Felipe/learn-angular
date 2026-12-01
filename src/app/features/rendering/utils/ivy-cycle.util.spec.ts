import {
  LVIEW_NO_CHANGE_LABEL,
  MEMORY_STATUS_BADGES,
  STATIC_PROFILE_TITLE,
} from '../data/ivy-cycle.data';
import { buildIvyDebuggerBlocks, buildIvyFlowSteps } from './ivy-cycle.util';

describe('ivy-cycle.util', () => {
  it('should build 5 initial-mount (rf & 1 + rf & 2) steps with NO_CHANGE slots and both render hooks running', () => {
    const steps = buildIvyFlowSteps('initial', 0, 0);

    expect(steps).toHaveLength(5);
    expect(steps.map((s) => s.stepId)).toEqual([
      'trigger',
      'template',
      'memory',
      'dom',
      'browser',
    ]);
    expect(steps.map((s) => s.stepNumber)).toEqual([1, 2, 3, 4, 5]);

    // Steps 1 and 2 hide memory comparison until step 3; non-dom steps do not create DOM
    expect(steps[0].memoryRevealed).toBe(false);
    expect(steps[0].titleUpdatedNow).toBe(false);
    expect(steps[0].staticNodesCreatedNow).toBe(false);
    expect(steps[1].memoryRevealed).toBe(false);
    expect(steps[1].titleUpdatedNow).toBe(false);
    expect(steps[1].staticNodesCreatedNow).toBe(false);
    expect(steps[2].memoryRevealed).toBe(true);
    expect(steps[2].titleUpdatedNow).toBe(false);
    expect(steps[2].staticNodesCreatedNow).toBe(false);
    expect(steps[3].memoryRevealed).toBe(true);
    expect(steps[4].memoryRevealed).toBe(true);
    expect(steps[4].titleUpdatedNow).toBe(false);
    expect(steps[4].staticNodesCreatedNow).toBe(false);

    // Step 4 creates static and dynamic DOM nodes in initial mode
    expect(steps[3].domUpdatedNow).toBe(true);
    expect(steps[3].titleUpdatedNow).toBe(true);
    expect(steps[3].staticNodesCreatedNow).toBe(true);
    expect(steps[3].browserPaintActive).toBe(false);

    // Step 5 activates browser paint and runs both afterNextRender and afterEveryRender
    expect(steps[4].browserPaintActive).toBe(true);
    expect(steps[4].domUpdatedNow).toBe(false);
    expect(steps[4].browserHooks).toEqual([
      {
        id: 'afterNextRender',
        name: 'afterNextRender()',
        frequency: 'Executa 1x após a 1ª renderização',
        executed: true,
        statusBadge: 'Executado (1ª vez)',
        description:
          'Ideal para medições iniciais ou libs de DOM/Canvas logo após a primeira montagem.',
      },
      {
        id: 'afterEveryRender',
        name: 'afterEveryRender()',
        frequency: 'Executa após todo ciclo com DOM renderizado',
        executed: true,
        statusBadge: 'Executado',
        description:
          'Sincroniza foco, scroll ou layout sempre que o Angular conclui um ciclo de renderização.',
      },
    ]);

    expect(steps[2].memoryRows).toEqual([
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
        nextValue: '0',
        changed: true,
        statusBadge: MEMORY_STATUS_BADGES.initialCreate,
      },
    ]);
  });

  it('should progress 5 layers and 4 arrows in update mode, skipping unchanged title and afterNextRender', () => {
    const steps = buildIvyFlowSteps('update', 2, 3);

    expect(steps[0].layerStates).toEqual({
      trigger: 'active',
      template: 'idle',
      memory: 'idle',
      dom: 'idle',
      browser: 'idle',
    });
    expect(steps[0].arrowStates).toEqual(['idle', 'idle', 'idle', 'idle']);
    expect(steps[0].triggerClicks).toBe(3);
    expect(steps[0].domClicks).toBe(2);
    expect(steps[0].domUpdatedNow).toBe(false);

    expect(steps[1].layerStates.template).toBe('active');
    expect(steps[1].arrowStates).toEqual(['active', 'idle', 'idle', 'idle']);
    expect(steps[1].domClicks).toBe(2);

    expect(steps[2].layerStates.memory).toBe('active');
    expect(steps[2].arrowStates).toEqual(['done', 'active', 'idle', 'idle']);
    expect(steps[2].memoryRevealed).toBe(true);
    expect(steps[2].memoryRows).toEqual([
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
        prevValue: '2',
        nextValue: '3',
        changed: true,
        statusBadge: MEMORY_STATUS_BADGES.changed,
      },
    ]);

    expect(steps[3].layerStates.dom).toBe('active');
    expect(steps[3].arrowStates).toEqual(['done', 'done', 'active', 'idle']);
    expect(steps[3].domClicks).toBe(3);
    expect(steps[3].domUpdatedNow).toBe(true);
    expect(steps[3].titleUpdatedNow).toBe(false);
    expect(steps[3].staticNodesCreatedNow).toBe(false);

    expect(steps[4].layerStates).toEqual({
      trigger: 'done',
      template: 'done',
      memory: 'done',
      dom: 'done',
      browser: 'active',
    });
    expect(steps[4].arrowStates).toEqual(['done', 'done', 'done', 'active']);
    expect(steps[4].domClicks).toBe(3);
    expect(steps[4].browserPaintActive).toBe(true);
    expect(steps[4].browserHooks.map((h) => ({ id: h.id, executed: h.executed }))).toEqual([
      { id: 'afterNextRender', executed: false },
      { id: 'afterEveryRender', executed: true },
    ]);
  });

  it('should mark domUpdatedNow and afterEveryRender as false in update mode when prev === next', () => {
    const steps = buildIvyFlowSteps('update', 1, 1);
    expect(steps[3].domUpdatedNow).toBe(false);
    expect(steps[2].memoryRows[1].changed).toBe(false);
    expect(steps[2].memoryRows[1].statusBadge).toBe(MEMORY_STATUS_BADGES.unchanged);
    expect(steps[4].browserHooks).toEqual([
      expect.objectContaining({ id: 'afterNextRender', executed: false }),
      expect.objectContaining({
        id: 'afterEveryRender',
        executed: false,
        statusBadge: 'Sem mudança',
      }),
    ]);
  });

  it('should build debugger blocks highlighting only the active step block', () => {
    const initialSteps = buildIvyFlowSteps('initial', 0, 0);
    const blocks = buildIvyDebuggerBlocks(initialSteps[1]);

    expect(blocks).toHaveLength(5);
    expect(blocks.filter((b) => b.isActive).map((b) => b.id)).toEqual(['template']);
    expect(blocks[1].debugLine).toContain('rf & 1');
    expect(blocks[0].debugLine).toBeUndefined();
    expect(blocks[1].signature).toContain('ProfileCard_Template');

    const updateSteps = buildIvyFlowSteps('update', 0, 1);
    const updateBlocks = buildIvyDebuggerBlocks(updateSteps[2]);
    expect(updateBlocks.filter((b) => b.isActive).map((b) => b.id)).toEqual(['memory']);
    expect(updateBlocks[2].signature).toContain('bindingUpdated');
    expect(updateBlocks[2].debugLine).toContain('0 → 1');
  });
});
