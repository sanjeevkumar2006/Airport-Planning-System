import { describe, it, expect } from 'vitest';
import {
  checkPreconditions,
  applyAction,
  isGoalSatisfied,
  runStripsPlanner,
} from './strips';
import { StripsAction, StripsProblem } from '../../types';

describe('STRIPS Planning Engine', () => {
  const sampleAction: StripsAction = {
    name: 'MoveToGate',
    parameters: ['Flight101', 'GateA'],
    preconditions: [
      { name: 'AircraftAtTaxiway', args: ['Flight101'] },
      { name: 'GateAvailable', args: ['GateA'] },
    ],
    addEffects: [{ name: 'AircraftAtGate', args: ['Flight101', 'GateA'] }],
    deleteEffects: [
      { name: 'AircraftAtTaxiway', args: ['Flight101'] },
      { name: 'GateAvailable', args: ['GateA'] },
    ],
    cost: 5,
  };

  it('validates action preconditions correctly', () => {
    const validState = new Set([
      'AircraftAtTaxiway(Flight101)',
      'GateAvailable(GateA)',
    ]);
    expect(checkPreconditions(sampleAction, validState)).toBe(true);

    const invalidState = new Set(['AircraftAtTaxiway(Flight101)']);
    expect(checkPreconditions(sampleAction, invalidState)).toBe(false);
  });

  it('correctly applies add and delete effects', () => {
    const state = new Set([
      'AircraftAtTaxiway(Flight101)',
      'GateAvailable(GateA)',
      'WeatherClear',
    ]);
    const nextState = applyAction(sampleAction, state);

    expect(nextState.has('AircraftAtGate(Flight101, GateA)')).toBe(true);
    expect(nextState.has('AircraftAtTaxiway(Flight101)')).toBe(false);
    expect(nextState.has('GateAvailable(GateA)')).toBe(false);
    expect(nextState.has('WeatherClear')).toBe(true);
  });

  it('evaluates goal satisfaction', () => {
    const state = new Set(['AircraftDeparted(Flight101)', 'RunwayAvailable(Runway1)']);
    expect(isGoalSatisfied(['AircraftDeparted(Flight101)'], state)).toBe(true);
    expect(isGoalSatisfied(['AircraftAtGate(Flight101, GateA)'], state)).toBe(false);
  });

  it('produces valid plan for solvable problem', () => {
    const problem: StripsProblem = {
      name: 'Simple Taxi',
      predicates: ['AtTaxiway', 'AtGate'],
      initialState: ['AtTaxiway(F1)'],
      goalState: ['AtGate(F1)'],
      actions: [
        {
          name: 'TaxiToGate',
          parameters: ['F1'],
          preconditions: [{ name: 'AtTaxiway', args: ['F1'] }],
          addEffects: [{ name: 'AtGate', args: ['F1'] }],
          deleteEffects: [{ name: 'AtTaxiway', args: ['F1'] }],
          cost: 3,
        },
      ],
    };

    const result = runStripsPlanner(problem);
    expect(result.success).toBe(true);
    expect(result.plan.length).toBe(1);
    expect(result.plan[0].action.name).toBe('TaxiToGate');
    expect(result.totalCost).toBe(3);
  });

  it('returns failure for unreachable goal', () => {
    const problem: StripsProblem = {
      name: 'Unreachable Goal',
      predicates: ['AtTaxiway', 'InAir'],
      initialState: ['AtTaxiway(F1)'],
      goalState: ['InAir(F1)'],
      actions: [],
    };

    const result = runStripsPlanner(problem);
    expect(result.success).toBe(false);
    expect(result.plan.length).toBe(0);
  });
});
