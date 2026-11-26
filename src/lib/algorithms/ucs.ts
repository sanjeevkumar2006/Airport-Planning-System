// ============================================================
// Uniform Cost Search (UCS)
// ============================================================
// Finds the lowest-total-cost action sequence from an initial
// state to a goal state using a priority queue ordered by
// cumulative path cost g(n).

import {
  StripsAction,
  StripsProblem,
  PlanStep,
  UCSResult,
  UCSNode,
  UCSSearchStep,
  State,
  stateToArray,
} from '../../types';
import { checkPreconditions, applyAction, isGoalSatisfied, getApplicableActions } from './strips';
import { MinPriorityQueue } from './priorityQueue';

/** Canonical key for a state (sorted predicates joined). */
function stateKey(state: State | string[]): string {
  const arr = Array.isArray(state) ? state : stateToArray(state);
  return [...arr].sort().join('|');
}

/**
 * Run Uniform Cost Search on a STRIPS problem.
 *
 * Algorithm:
 * 1. Insert initial state with cost 0 into the priority queue.
 * 2. Pop the lowest-cost node.
 * 3. If it satisfies the goal → return the path.
 * 4. Mark the state as explored.
 * 5. For each applicable action, generate a successor state.
 * 6. If not explored and cheaper than any frontier entry, add/update.
 * 7. Repeat until goal found or frontier empty.
 */
export function runUCS(
  problem: StripsProblem,
  maxExplored = 50_000
): UCSResult {
  const t0 = performance.now();
  const searchSteps: UCSSearchStep[] = [];
  let frontierMaxSize = 0;

  const initialState: State = new Set(problem.initialState);
  const initialKey = stateKey(initialState);

  const startNode: UCSNode = {
    state: stateToArray(initialState),
    cost: 0,
    path: [],
    id: initialKey,
  };

  // Quick check
  if (isGoalSatisfied(problem.goalState, initialState)) {
    searchSteps.push({
      stepNumber: 0,
      currentNode: startNode,
      frontier: [],
      explored: [],
      description: 'Initial state satisfies the goal.',
    });
    return {
      success: true,
      plan: [],
      totalCost: 0,
      exploredStates: 1,
      frontierMaxSize: 1,
      searchSteps,
      executionTimeMs: performance.now() - t0,
    };
  }

  const pq = new MinPriorityQueue<UCSNode>();
  pq.enqueue(startNode, 0);

  const explored = new Set<string>();
  // bestCost tracks the cheapest known cost to reach each state
  const bestCost = new Map<string, number>();
  bestCost.set(initialKey, 0);

  let stepNumber = 0;

  while (!pq.isEmpty()) {
    const current = pq.dequeue()!;
    const currentKey = stateKey(current.state);

    // Skip if already explored (a cheaper path was already expanded)
    if (explored.has(currentKey)) continue;

    explored.add(currentKey);
    stepNumber++;

    if (stepNumber > maxExplored) {
      return {
        success: false,
        plan: [],
        totalCost: 0,
        exploredStates: stepNumber,
        frontierMaxSize,
        searchSteps,
        executionTimeMs: performance.now() - t0,
        error: `Search limit reached (${maxExplored} states). Problem may be too large.`,
      };
    }

    const currentState: State = new Set(current.state);

    // Record search step (limit to avoid memory blow-up)
    if (searchSteps.length < 500) {
      searchSteps.push({
        stepNumber,
        currentNode: { ...current },
        frontier: pq.toArray().slice(0, 20),
        explored: Array.from(explored),
        description: `Expanding state with cost ${current.cost}. ${explored.size} explored, ${pq.size()} in frontier.`,
      });
    }

    // Check goal
    if (isGoalSatisfied(problem.goalState, currentState)) {
      searchSteps.push({
        stepNumber,
        currentNode: current,
        frontier: [],
        explored: Array.from(explored),
        description: `🎯 Goal reached with total cost ${current.cost}!`,
      });
      return {
        success: true,
        plan: current.path,
        totalCost: current.cost,
        exploredStates: explored.size,
        frontierMaxSize,
        searchSteps,
        executionTimeMs: performance.now() - t0,
      };
    }

    // Expand successors
    const applicable = getApplicableActions(problem.actions, currentState);

    for (const action of applicable) {
      const newState = applyAction(action, currentState);
      const newKey = stateKey(newState);

      if (explored.has(newKey)) continue;

      const newCost = current.cost + action.cost;

      // Only enqueue if this path is cheaper
      const prevCost = bestCost.get(newKey);
      if (prevCost !== undefined && newCost >= prevCost) continue;

      bestCost.set(newKey, newCost);

      const step: PlanStep = {
        action,
        stateBefore: current.state,
        stateAfter: stateToArray(newState),
        stepIndex: current.path.length,
      };

      const newNode: UCSNode = {
        state: stateToArray(newState),
        cost: newCost,
        path: [...current.path, step],
        id: newKey,
      };

      pq.enqueue(newNode, newCost);
    }

    frontierMaxSize = Math.max(frontierMaxSize, pq.size());
  }

  return {
    success: false,
    plan: [],
    totalCost: 0,
    exploredStates: explored.size,
    frontierMaxSize,
    searchSteps,
    executionTimeMs: performance.now() - t0,
    error: 'No plan found. The goal is unreachable from the initial state.',
  };
}
