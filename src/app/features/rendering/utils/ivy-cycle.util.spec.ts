import { MEMORY_STATUS_BADGES, STATIC_PROFILE_TITLE } from '../data/ivy-cycle.data';
import { buildIvyFlowSteps } from './ivy-cycle.util';

describe('ivy-cycle.util', () => {
  it('should keep all memory points unchanged and domUpdatedNow false when prevClicks === nextClicks', () => {
    const steps = buildIvyFlowSteps(0, 0);

    expect(steps).toHaveLength(4);
    expect(steps.map((s) => s.stepId)).toEqual(['trigger', 'template', 'memory', 'dom']);
    expect(steps.map((s) => s.stepNumber)).toEqual([1, 2, 3, 4]);

    for (const step of steps) {
      expect(step.triggerClicks).toBe(0);
      expect(step.domClicks).toBe(0);
      expect(step.domUpdatedNow).toBe(false);
      expect(step.detailedExplanation.length).toBeGreaterThan(20);
      expect(step.keyTakeaway).toContain('Por que isso importa:');
      expect(step.ivyFunction.length).toBeGreaterThan(5);
      expect(step.ivyFunctionNote.length).toBeGreaterThan(10);
      expect(step.memoryRows).toEqual([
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
          prevValue: '0',
          nextValue: '0',
          changed: false,
          statusBadge: MEMORY_STATUS_BADGES.unchanged,
        },
      ]);
    }
  });

  it('should progress layer and arrow states sequentially and update DOM only in step 4 when clicks change', () => {
    const steps = buildIvyFlowSteps(2, 3);

    expect(steps[0].layerStates).toEqual({
      trigger: 'active',
      template: 'idle',
      memory: 'idle',
      dom: 'idle',
    });
    expect(steps[0].arrowStates).toEqual(['idle', 'idle', 'idle']);
    expect(steps[0].triggerClicks).toBe(3);
    expect(steps[0].domClicks).toBe(2);
    expect(steps[0].domUpdatedNow).toBe(false);

    expect(steps[1].layerStates).toEqual({
      trigger: 'done',
      template: 'active',
      memory: 'idle',
      dom: 'idle',
    });
    expect(steps[1].arrowStates).toEqual(['active', 'idle', 'idle']);
    expect(steps[1].domClicks).toBe(2);
    expect(steps[1].domUpdatedNow).toBe(false);

    expect(steps[2].layerStates).toEqual({
      trigger: 'done',
      template: 'done',
      memory: 'active',
      dom: 'idle',
    });
    expect(steps[2].arrowStates).toEqual(['done', 'active', 'idle']);
    expect(steps[2].domClicks).toBe(2);
    expect(steps[2].domUpdatedNow).toBe(false);
    expect(steps[2].memoryRows[0].changed).toBe(false);
    expect(steps[2].memoryRows[0].statusBadge).toBe(MEMORY_STATUS_BADGES.unchanged);
    expect(steps[2].memoryRows[1]).toEqual({
      id: 'clicks',
      label: 'Ponto 2: {{ cliques }}',
      prevValue: '2',
      nextValue: '3',
      changed: true,
      statusBadge: MEMORY_STATUS_BADGES.changed,
    });

    expect(steps[3].layerStates).toEqual({
      trigger: 'done',
      template: 'done',
      memory: 'done',
      dom: 'active',
    });
    expect(steps[3].arrowStates).toEqual(['done', 'done', 'active']);
    expect(steps[3].domClicks).toBe(3);
    expect(steps[3].domUpdatedNow).toBe(true);
  });
});
