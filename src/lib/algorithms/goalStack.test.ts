import { describe, it, expect } from 'vitest';
import { runGoalStackPlanner } from './goalStack';
import { StripsProblem } from '../../types';

describe('Goal-Stack Planning Engine', () => {
  it('decomposes goals and executes backward-chained plan', () => {
    const problem: StripsProblem = {
      name: 'Aircraft Readiness',
      predicates: ['AtGate', 'Fueled', 'Boarded', 'Ready'],
      initialState: ['AtGate(F1)'],
      goalState: ['Ready(F1)'],
      actions: [
        {
          name: 'Refuel',
          parameters: ['F1'],
          preconditions: [{ name: 'AtGate', args: ['F1'] }],
          addEffects: [{ name: 'Fueled', args: ['F1'] }],
          deleteEffects: [],
          cost: 5,
        },
        {
          name: 'Board',
          parameters: ['F1'],
          preconditions: [{ name: 'Fueled', args: ['F1'] }],
          addEffects: [{ name: 'Boarded', args: ['F1'] }],
          deleteEffects: [],
          cost: 5,
        },
        {
          name: 'MarkReady',
          parameters: ['F1'],
          preconditions: [{ name: 'Boarded', args: ['F1'] }],
          addEffects: [{ name: 'Ready', args: ['F1'] }],
          deleteEffects: [],
          cost: 2,
        },
      ],
    };

    const result = runGoalStackPlanner(problem);
    expect(result.success).toBe(true);
    expect(result.plan.length).toBe(3);
    expect(result.plan.map((p) => p.action.name)).toEqual(['Refuel', 'Board', 'MarkReady']);
    expect(result.snapshots.length).toBeGreaterThan(0);
  });

  it('handles already satisfied goals gracefully', () => {
    const problem: StripsProblem = {
      name: 'Already Satisfied',
      predicates: ['AtGate'],
      initialState: ['AtGate(F1)'],
      goalState: ['AtGate(F1)'],
      actions: [],
    };

    const result = runGoalStackPlanner(problem);
    expect(result.success).toBe(true);
    expect(result.plan.length).toBe(0);
  });

  it('fails gracefully when no action achieves an unsatisfied goal', () => {
    const problem: StripsProblem = {
      name: 'Missing Action',
      predicates: ['AtGate', 'Flown'],
      initialState: ['AtGate(F1)'],
      goalState: ['Flown(F1)'],
      actions: [],
    };

    const result = runGoalStackPlanner(problem);
    expect(result.success).toBe(false);
  });
});
