import React, { useState } from 'react';
import { BookOpen, Cpu, Layers, Search, Code, Check } from 'lucide-react';

export default function LearningPage() {
  const [activeTab, setActiveTab] = useState<'strips' | 'goal-stack' | 'ucs'>('strips');

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-2.5">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">AI Planning Learning Center</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Theoretical foundations, algorithm mechanics, and pseudocode</p>
          </div>
        </div>
      </div>

      {/* Algorithm Tabs */}
      <div className="flex gap-2 border-b dark:border-slate-700">
        {[
          { id: 'strips', name: '1. STRIPS Planning', icon: Cpu },
          { id: 'goal-stack', name: '2. Goal-Stack Planning', icon: Layers },
          { id: 'ucs', name: '3. Uniform Cost Search', icon: Search },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id as any)}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-bold border-b-2 transition ${
              activeTab === t.id
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'
            }`}
          >
            <t.icon className="w-4 h-4" />
            {t.name}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 space-y-6">
        {activeTab === 'strips' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">STRIPS Representation</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              <strong>STRIPS</strong> (Stanford Research Institute Problem Solver) was introduced in 1971 by Richard Fikes and Nils Nilsson. It models world states as conjunctions of positive function-free ground literals (predicates).
            </p>

            <div className="grid md:grid-cols-3 gap-4 py-2">
              <div className="p-4 rounded-xl bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800/40">
                <h4 className="font-bold text-xs uppercase text-yellow-800 dark:text-yellow-300 mb-1">Preconditions</h4>
                <p className="text-xs text-yellow-900 dark:text-yellow-200">Conditions that must hold in the current state for an action to be executed.</p>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/40">
                <h4 className="font-bold text-xs uppercase text-emerald-800 dark:text-emerald-300 mb-1">Add Effects</h4>
                <p className="text-xs text-emerald-900 dark:text-emerald-200">New facts that become true after applying the action.</p>
              </div>
              <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800/40">
                <h4 className="font-bold text-xs uppercase text-rose-800 dark:text-rose-300 mb-1">Delete Effects</h4>
                <p className="text-xs text-rose-900 dark:text-rose-200">Existing facts that are retracted (no longer true) after the action.</p>
              </div>
            </div>

            <div className="bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-xs overflow-x-auto">
              <div className="text-slate-400 mb-2">// STRIPS Forward State-Space Search Pseudocode</div>
              <div>function STRIPS_BFS(initialState, goalState, actions):</div>
              <div className="pl-4">frontier = Queue([ (initialState, []) ])</div>
              <div className="pl-4">visited = Set([ initialState ])</div>
              <div className="pl-4">while frontier is not empty:</div>
              <div className="pl-8">current, plan = frontier.pop()</div>
              <div className="pl-8">if goalState is subset of current: return plan</div>
              <div className="pl-8">for action in actions:</div>
              <div className="pl-12">if action.preconditions are satisfied in current:</div>
              <div className="pl-16">nextState = (current - action.deleteEffects) + action.addEffects</div>
              <div className="pl-16">if nextState not in visited:</div>
              <div className="pl-20">visited.add(nextState)</div>
              <div className="pl-20">frontier.push( (nextState, plan + [action]) )</div>
            </div>
          </div>
        )}

        {activeTab === 'goal-stack' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Goal-Stack Planning Mechanics</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Goal-Stack planning is a backward-chaining (regression) strategy using a LIFO stack. The planner pushes the top-level goal conjunction onto the stack, decomposes it into subgoals, finds operators that achieve them, and recursively satisfies preconditions.
            </p>

            <div className="bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-xs overflow-x-auto">
              <div className="text-slate-400 mb-2">// Goal-Stack Algorithm Loop</div>
              <div>push goal onto stack</div>
              <div>while stack is not empty:</div>
              <div className="pl-4">top = stack.peek()</div>
              <div className="pl-4">if top is satisfied in current world:</div>
              <div className="pl-8">stack.pop()</div>
              <div className="pl-4">else if top is an unsatisfied subgoal:</div>
              <div className="pl-8">action = find_action_achieving(top)</div>
              <div className="pl-8">stack.pop()</div>
              <div className="pl-8">stack.push(action)</div>
              <div className="pl-8">stack.push(action.preconditions)</div>
              <div className="pl-4">else if top is an action:</div>
              <div className="pl-8">stack.pop()</div>
              <div className="pl-8">apply_effects(action, current_state)</div>
              <div className="pl-8">plan.append(action)</div>
            </div>
          </div>
        )}

        {activeTab === 'ucs' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Uniform Cost Search (Dijkstra's Search)</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Uniform Cost Search always expands the frontier node with the lowest cumulative path cost <code>g(n)</code>. When all action costs are strictly positive, UCS is mathematically complete and optimal.
            </p>

            <div className="bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-xs overflow-x-auto">
              <div className="text-slate-400 mb-2">// UCS Min-Heap Priority Queue Search</div>
              <div>pq = MinPriorityQueue()</div>
              <div>pq.insert(initial_state, cost=0)</div>
              <div>explored = Set()</div>
              <div>while not pq.isEmpty():</div>
              <div className="pl-4">node, cost = pq.pop_min()</div>
              <div className="pl-4">if goal satisfied by node: return node.path</div>
              <div className="pl-4">explored.add(node)</div>
              <div className="pl-4">for action in applicable_actions(node):</div>
              <div className="pl-8">child = apply(action, node)</div>
              <div className="pl-8">if child not in explored:</div>
              <div className="pl-12">pq.insert_or_decrease_key(child, cost + action.cost)</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
