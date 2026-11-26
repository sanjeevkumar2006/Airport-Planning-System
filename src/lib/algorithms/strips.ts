// ============================================================
// STRIPS (Stanford Research Institute Problem Solver) Engine
// ============================================================
// A forward state-space planner that searches for a sequence of
// actions leading from an initial state to a goal state.

import {
  StripsAction,
  StripsProblem,
  PlanStep,
  PlanResult,
  State,
  stateToArray,
  Predicate,
} from '../../types';

export function formatPredKey(p: Predicate): string {
  if (!p.args || p.args.length === 0) {
    return p.name.endsWith('()') ? p.name : `${p.name}()`;
  }
  return `${p.name}(${p.args.join(', ')})`;
}

export function normalizeKey(s: string): string {
  if (!s.includes('(')) return `${s}()`;
  return s;
}

/** Check whether every precondition of an action is satisfied by the current state. */
export function checkPreconditions(action: StripsAction, state: State): boolean {
  return action.preconditions.every((p) => {
    const key = formatPredKey(p);
    return state.has(key) || (!p.args?.length && state.has(p.name));
  });
}

/** Apply the add and delete effects of an action to a state, returning the new state. */
export function applyAction(action: StripsAction, state: State): State {
  const next = new Set(state);
  // Delete effects first
  for (const d of action.deleteEffects) {
    const key = formatPredKey(d);
    next.delete(key);
    if (!d.args?.length) next.delete(d.name);
  }
  // Then add effects
  for (const a of action.addEffects) {
    next.add(formatPredKey(a));
    if (!a.args?.length) next.add(a.name);
  }
  return next;
}

/** Check whether every goal predicate is in the state. */
export function isGoalSatisfied(goal: string[], state: State): boolean {
  return goal.every((g) => state.has(g) || state.has(normalizeKey(g)) || (g.endsWith('()') && state.has(g.slice(0, -2))));
}

/** Serialise a state into a canonical string for cycle detection. */
function stateKey(state: State): string {
  return stateToArray(state).join('|');
}

/**
 * Find all actions whose preconditions are satisfied by the given state.
 */
export function getApplicableActions(
  actions: StripsAction[],
  state: State
): StripsAction[] {
  return actions.filter((a) => checkPreconditions(a, state));
}

// ---- Forward STRIPS Planner (BFS with visited-set) ----

interface SearchNode {
  state: State;
  plan: PlanStep[];
  cost: number;
}

/**
 * Run a forward STRIPS planner using breadth-first search.
 * Returns a PlanResult with the action sequence, cost, and stats.
 * Maximum explored states is capped to prevent browser hangs.
 */
export function runStripsPlanner(
  problem: StripsProblem,
  maxExplored = 50_000
): PlanResult {
  const t0 = performance.now();
  const initial: State = new Set(problem.initialState);

  // Quick check: is goal already satisfied?
  if (isGoalSatisfied(problem.goalState, initial)) {
    return {
      success: true,
      plan: [],
      totalCost: 0,
      exploredStates: 1,
      executionTimeMs: performance.now() - t0,
    };
  }

  const visited = new Set<string>();
  visited.add(stateKey(initial));

  const queue: SearchNode[] = [{ state: initial, plan: [], cost: 0 }];
  let explored = 0;

  while (queue.length > 0) {
    const node = queue.shift()!;
    explored++;

    if (explored > maxExplored) {
      return {
        success: false,
        plan: [],
        totalCost: 0,
        exploredStates: explored,
        executionTimeMs: performance.now() - t0,
        error: `Search limit reached (${maxExplored} states explored). The problem may be too large for forward BFS.`,
      };
    }

    const applicable = getApplicableActions(problem.actions, node.state);

    for (const action of applicable) {
      const newState = applyAction(action, node.state);
      const key = stateKey(newState);

      if (visited.has(key)) continue;
      visited.add(key);

      const step: PlanStep = {
        action,
        stateBefore: stateToArray(node.state),
        stateAfter: stateToArray(newState),
        stepIndex: node.plan.length,
      };

      const newPlan = [...node.plan, step];
      const newCost = node.cost + action.cost;

      if (isGoalSatisfied(problem.goalState, newState)) {
        return {
          success: true,
          plan: newPlan,
          totalCost: newCost,
          exploredStates: explored,
          executionTimeMs: performance.now() - t0,
        };
      }

      queue.push({ state: newState, plan: newPlan, cost: newCost });
    }
  }

  return {
    success: false,
    plan: [],
    totalCost: 0,
    exploredStates: explored,
    executionTimeMs: performance.now() - t0,
    error: 'No plan found. The goal may be unreachable from the initial state.',
  };
}
