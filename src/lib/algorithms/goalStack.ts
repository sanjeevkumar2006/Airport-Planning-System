// ============================================================
// Goal-Stack Planning Algorithm
// ============================================================
// A backward-chaining planner that uses a stack to decompose
// goals into subgoals and select actions to satisfy them.

import {
  StripsAction,
  StripsProblem,
  PlanStep,
  GoalStackResult,
  GoalStackSnapshot,
  StackItem,
  State,
  stateToArray,
} from '../../types';
import { checkPreconditions, applyAction, isGoalSatisfied } from './strips';

/**
 * Find the first action whose add effects include the given predicate string
 * and whose preconditions can eventually be achieved.
 */
function findActionForGoal(
  goalPred: string,
  actions: StripsAction[]
): StripsAction | null {
  for (const action of actions) {
    const achieves = action.addEffects.some(
      (e) => `${e.name}(${e.args.join(', ')})` === goalPred
    );
    if (achieves) return action;
  }
  return null;
}

function snapshot(
  stack: StackItem[],
  state: State,
  plan: string[],
  description: string
): GoalStackSnapshot {
  return {
    stack: stack.map((s) => ({ ...s })),
    currentState: stateToArray(state),
    planSoFar: [...plan],
    description,
  };
}

/**
 * Run the Goal-Stack planning algorithm.
 *
 * The algorithm:
 * 1. Push the goal conjunction onto the stack.
 * 2. While the stack is not empty:
 *    a. Pop the top item.
 *    b. If it's a conjunction, push each individual goal.
 *    c. If it's a single goal already satisfied, skip.
 *    d. If it's a single unsatisfied goal, find an action that achieves it,
 *       push the action and then push the action's preconditions.
 *    e. If it's an action, check preconditions; if met, execute it.
 * 3. When the stack is empty check if the goal is satisfied.
 */
export function runGoalStackPlanner(
  problem: StripsProblem,
  maxSteps = 1000
): GoalStackResult {
  const t0 = performance.now();
  const currentState: State = new Set(problem.initialState);
  const snapshots: GoalStackSnapshot[] = [];
  const planNames: string[] = [];
  const planSteps: PlanStep[] = [];

  // Quick check
  if (isGoalSatisfied(problem.goalState, currentState)) {
    snapshots.push(snapshot([], currentState, [], 'Goal already satisfied in initial state.'));
    return {
      success: true,
      plan: [],
      totalCost: 0,
      snapshots,
      executionTimeMs: performance.now() - t0,
    };
  }

  // Initialise the stack with the goal conjunction
  const stack: StackItem[] = [];
  stack.push({ kind: 'conjunction', predicates: [...problem.goalState] });
  snapshots.push(
    snapshot(stack, currentState, planNames, 'Push goal conjunction onto stack.')
  );

  let steps = 0;
  let totalCost = 0;

  while (stack.length > 0) {
    steps++;
    if (steps > maxSteps) {
      return {
        success: false,
        plan: planSteps,
        totalCost,
        snapshots,
        executionTimeMs: performance.now() - t0,
        error: `Planning exceeded ${maxSteps} steps — possible infinite loop or unsolvable problem.`,
      };
    }

    const top = stack[stack.length - 1];

    if (top.kind === 'conjunction') {
      stack.pop();
      const unsatisfied = top.predicates.filter((p) => !currentState.has(p));
      if (unsatisfied.length === 0) {
        snapshots.push(
          snapshot(stack, currentState, planNames, 'All goals in conjunction already satisfied — popped.')
        );
        continue;
      }
      // Push individual goals (reverse so first goal is on top)
      for (let i = unsatisfied.length - 1; i >= 0; i--) {
        stack.push({ kind: 'goal', predicate: unsatisfied[i] });
      }
      snapshots.push(
        snapshot(
          stack,
          currentState,
          planNames,
          `Decomposed conjunction into ${unsatisfied.length} subgoal(s): ${unsatisfied.join(', ')}`
        )
      );
    } else if (top.kind === 'goal') {
      if (currentState.has(top.predicate)) {
        stack.pop();
        snapshots.push(
          snapshot(stack, currentState, planNames, `Goal "${top.predicate}" already satisfied — popped.`)
        );
        continue;
      }

      // Find an action that achieves this goal
      const action = findActionForGoal(top.predicate, problem.actions);
      if (!action) {
        return {
          success: false,
          plan: planSteps,
          totalCost,
          snapshots,
          executionTimeMs: performance.now() - t0,
          error: `No action achieves the goal "${top.predicate}".`,
        };
      }

      // Don't pop the goal yet — pop it only after the action executes
      // Replace the goal with the action
      stack.pop();
      stack.push({ kind: 'action', action });

      // Push unsatisfied preconditions
      const precondStrings = action.preconditions.map(
        (p) => `${p.name}(${p.args.join(', ')})`
      );
      const unsatisfiedPrec = precondStrings.filter(
        (p) => !currentState.has(p)
      );

      if (unsatisfiedPrec.length > 0) {
        for (let i = unsatisfiedPrec.length - 1; i >= 0; i--) {
          stack.push({ kind: 'goal', predicate: unsatisfiedPrec[i] });
        }
      }

      snapshots.push(
        snapshot(
          stack,
          currentState,
          planNames,
          `To achieve "${top.predicate}", selected action "${action.name}". ` +
          (unsatisfiedPrec.length > 0
            ? `Pushed ${unsatisfiedPrec.length} unsatisfied precondition(s).`
            : `All preconditions already satisfied.`)
        )
      );
    } else if (top.kind === 'action') {
      const { action } = top;

      if (!checkPreconditions(action, currentState)) {
        // Preconditions not met yet — push them again
        const precondStrings = action.preconditions.map(
          (p) => `${p.name}(${p.args.join(', ')})`
        );
        const unsatisfied = precondStrings.filter((p) => !currentState.has(p));
        if (unsatisfied.length > 0) {
          for (let i = unsatisfied.length - 1; i >= 0; i--) {
            stack.push({ kind: 'goal', predicate: unsatisfied[i] });
          }
          snapshots.push(
            snapshot(
              stack,
              currentState,
              planNames,
              `Action "${action.name}" preconditions not met — re-pushed ${unsatisfied.length} subgoal(s).`
            )
          );
        }
        continue;
      }

      stack.pop();
      const stateBefore = stateToArray(currentState);
      const newState = applyAction(action, currentState);

      // Update current state in-place
      currentState.clear();
      for (const s of newState) currentState.add(s);

      totalCost += action.cost;

      const step: PlanStep = {
        action,
        stateBefore,
        stateAfter: stateToArray(currentState),
        stepIndex: planSteps.length,
      };
      planSteps.push(step);
      planNames.push(action.name);

      snapshots.push(
        snapshot(
          stack,
          currentState,
          planNames,
          `Executed action "${action.name}" (cost ${action.cost}). State updated.`
        )
      );
    }
  }

  const success = isGoalSatisfied(problem.goalState, currentState);
  if (!success) {
    snapshots.push(
      snapshot(
        stack,
        currentState,
        planNames,
        'Stack empty but goal not fully satisfied.'
      )
    );
  } else {
    snapshots.push(
      snapshot(stack, currentState, planNames, '✅ All goals satisfied! Planning complete.')
    );
  }

  return {
    success,
    plan: planSteps,
    totalCost,
    snapshots,
    executionTimeMs: performance.now() - t0,
    error: success ? undefined : 'Stack exhausted without fully satisfying the goal.',
  };
}
