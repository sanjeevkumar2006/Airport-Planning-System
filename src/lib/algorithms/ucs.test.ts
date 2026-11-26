import { describe, it, expect } from 'vitest';
import { MinPriorityQueue } from './priorityQueue';
import { runUCS } from './ucs';
import { StripsProblem } from '../../types';

describe('MinPriorityQueue', () => {
  it('dequeues in ascending priority order', () => {
    const pq = new MinPriorityQueue<string>();
    pq.enqueue('NodeA', 15);
    pq.enqueue('NodeB', 5);
    pq.enqueue('NodeC', 20);
    pq.enqueue('NodeD', 2);

    expect(pq.dequeue()).toBe('NodeD');
    expect(pq.dequeue()).toBe('NodeB');
    expect(pq.dequeue()).toBe('NodeA');
    expect(pq.dequeue()).toBe('NodeC');
    expect(pq.dequeue()).toBeUndefined();
  });
});

describe('Uniform Cost Search (UCS)', () => {
  it('finds the strictly lowest-cost plan among alternative paths', () => {
    const problem: StripsProblem = {
      name: 'Cheapest Route',
      predicates: ['AtRunway1', 'AtRunway2', 'Departed'],
      initialState: ['AtRunway1(F1)', 'AtRunway2(F1)'],
      goalState: ['Departed(F1)'],
      actions: [
        {
          name: 'ExpensiveDeparture',
          parameters: ['F1'],
          preconditions: [{ name: 'AtRunway1', args: ['F1'] }],
          addEffects: [{ name: 'Departed', args: ['F1'] }],
          deleteEffects: [{ name: 'AtRunway1', args: ['F1'] }],
          cost: 50,
        },
        {
          name: 'CheapDeparture',
          parameters: ['F1'],
          preconditions: [{ name: 'AtRunway2', args: ['F1'] }],
          addEffects: [{ name: 'Departed', args: ['F1'] }],
          deleteEffects: [{ name: 'AtRunway2', args: ['F1'] }],
          cost: 10,
        },
      ],
    };

    const result = runUCS(problem);
    expect(result.success).toBe(true);
    expect(result.totalCost).toBe(10);
    expect(result.plan[0].action.name).toBe('CheapDeparture');
  });

  it('accumulates cumulative path cost correctly', () => {
    const problem: StripsProblem = {
      name: 'Multi-Step Flight Path',
      predicates: ['State0', 'State1', 'State2', 'State3'],
      initialState: ['State0'],
      goalState: ['State3'],
      actions: [
        {
          name: 'StepA',
          parameters: [],
          preconditions: [{ name: 'State0', args: [] }],
          addEffects: [{ name: 'State1', args: [] }],
          deleteEffects: [{ name: 'State0', args: [] }],
          cost: 7,
        },
        {
          name: 'StepB',
          parameters: [],
          preconditions: [{ name: 'State1', args: [] }],
          addEffects: [{ name: 'State2', args: [] }],
          deleteEffects: [{ name: 'State1', args: [] }],
          cost: 13,
        },
        {
          name: 'StepC',
          parameters: [],
          preconditions: [{ name: 'State2', args: [] }],
          addEffects: [{ name: 'State3', args: [] }],
          deleteEffects: [{ name: 'State2', args: [] }],
          cost: 5,
        },
      ],
    };

    const result = runUCS(problem);
    expect(result.success).toBe(true);
    expect(result.totalCost).toBe(25); // 7 + 13 + 5
    expect(result.plan.length).toBe(3);
  });

  it('fails cleanly when no path exists', () => {
    const problem: StripsProblem = {
      name: 'Blocked Path',
      predicates: ['Ground', 'Air'],
      initialState: ['Ground'],
      goalState: ['Air'],
      actions: [],
    };

    const result = runUCS(problem);
    expect(result.success).toBe(false);
    expect(result.plan.length).toBe(0);
  });
});
